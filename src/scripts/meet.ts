const errors: Record<number, string> = {
    400: 'Check your details and remove any links.',
    403: 'This request could not be verified. Use the original invitation link.',
    409: 'That time or booking has changed. Refresh to check availability.',
    410: 'This meeting is no longer available.',
    429: 'Too many requests. Please wait before trying again.'
};
document.addEventListener('astro:page-load', () => {
    const form = document.querySelector<HTMLFormElement>('#meeting');
    if (!form) return;
    const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    const token = new URLSearchParams(location.hash.slice(1)).get('manage');
    const status = el('feedback-message'),
        retry = el('retry'),
        details = el('details'),
        manage = el('manage');
    const date = form.querySelector('input[type=date]') as HTMLInputElement;
    const duration = form.querySelector('select')!;
    const earlier = el<HTMLButtonElement>('earlier'),
        later = el<HTMLButtonElement>('later'),
        cancel = el<HTMLButtonElement>('cancel');
    const submit = form.querySelector<HTMLButtonElement>('[type=submit]')!;
    const requestId = crypto.randomUUID();
    const clock = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit', timeZoneName: 'short', timeZone: zone });
    const display = (time: number) => new Date(time).toLocaleDateString(undefined, { dateStyle: 'full', timeZone: zone }) + ' · ' + clock.format(time);
    const local = (time: number) => new Intl.DateTimeFormat('sv-SE', { timeZone: zone }).format(time);
    let original = 0,
        start = 0,
        sequence = 0,
        writing = false,
        mock = false;
    el('timezone').textContent = 'Times shown in ' + zone.replaceAll('_', ' ');
    const api = async (action: string, body: object = {}) => {
        const res = await fetch('/.netlify/functions/booking', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action, ...body }),
            cache: 'no-store'
        });
        if (!res.ok) throw res.status;
        const answer = await res.json();
        if (!form.isConnected) throw 503;
        mock = answer.mock === true;
        el('demo').hidden = !mock;
        return answer;
    };
    const fail = (code: unknown) => {
        if (!form.isConnected) return;
        status.textContent =
            errors[Number(code)] ||
            (writing
                ? 'Unable to verify the change. Check your invitation or email me before retrying.'
                : 'Online scheduling is unavailable. Please contact me by email.');
        retry.hidden = false;
        status.focus();
    };
    retry.onclick = () => location.reload();
    const params = () => ({ date: date.value, zone, duration: Number(duration.value) });
    async function refresh() {
        const seq = ++sequence;
        details.hidden = true;
        start = 0;
        retry.hidden = true;
        const times = el('times');
        times.replaceChildren();
        earlier.disabled = !date.value || date.value <= date.min;
        later.disabled = !date.value || date.value >= date.max;
        if (!date.validity.valid) {
            status.textContent = 'Choose a date in the available range.';
            return;
        }
        status.textContent = 'Checking availability…';
        try {
            const { slots } = await api('slots', params());
            if (seq !== sequence) return;
            status.textContent = slots.length ? 'Choose a time.' : 'No openings on this date. Try another day.';
            for (const time of slots) {
                const button = document.createElement('button');
                button.type = 'button';
                button.textContent = clock.format(time);
                button.setAttribute('aria-pressed', 'false');
                button.onclick = () => {
                    for (const item of times.children) item.setAttribute('aria-pressed', String(item === button));
                    start = time;
                    details.hidden = false;
                    el('selection').textContent = display(time) + ' · ' + duration.value + ' minutes';
                };
                times.append(button);
            }
        } catch (e) {
            if (seq === sequence) fail(e);
        }
    }
    earlier.onclick = () => {
        date.stepDown();
        refresh();
    };
    later.onclick = () => {
        date.stepUp();
        refresh();
    };
    duration.onchange = date.onchange = refresh;
    const save = async (action: string) => {
        if (writing) return;
        writing = true;
        sequence++;
        const fields = Object.fromEntries(new FormData(form));
        form.querySelector('fieldset')!.disabled = true;
        cancel.disabled = true;
        retry.hidden = true;
        status.textContent = 'Checking your request…';
        try {
            const result = await api(action, { ...fields, ...params(), start, requestId, token, original });
            form.hidden = true;
            manage.hidden = true;
            status.textContent =
                (mock ? 'Simulation · ' : '') + (result.cancelled ? 'Meeting cancelled.' : token ? 'Meeting rescheduled.' : 'Meeting confirmed.');
            if (!result.cancelled) {
                el('confirmation').hidden = false;
                el('confirmed').textContent =
                    display(result.start) + ' · ' + result.duration + ' minutes.' + (mock ? '' : ' Check your calendar invitation for details.');
                const privateLink = el<HTMLAnchorElement>('private-link');
                privateLink.href = result.link;
                privateLink.hidden = false;
                privateLink.onclick = (e) => {
                    e.preventDefault();
                    location.hash = new URL(result.link).hash;
                    location.reload();
                };
                if (result.meet) {
                    const video = el<HTMLAnchorElement>('video');
                    video.href = result.meet;
                    video.hidden = false;
                }
            }
            status.focus();
        } catch (e) {
            fail(e);
            form.querySelector('fieldset')!.disabled = false;
            cancel.disabled = false;
            writing = false;
        }
    };
    form.onsubmit = (e) => {
        e.preventDefault();
        if (start) save(token ? 'move' : 'book');
    };
    cancel.onclick = () => {
        if (confirm('Cancel this meeting and notify the participants?')) save('cancel');
    };
    async function init() {
        const config = await api('config');
        for (const n of config.durations) duration.add(new Option(n + ' minutes', String(n)));
        date.min = local(Date.now());
        date.max = local(Date.now() + config.window * 86400000);
        date.value = local(Date.now() + 86400000);
        if (token) {
            const current = await api('view', { token });
            original = current.start;
            manage.hidden = false;
            el('existing').textContent = display(original) + ' · ' + current.duration + ' minutes';
            el<HTMLFieldSetElement>('person').disabled = true;
            el('person').hidden = true;
            submit.textContent = 'Confirm new time';
            if (config.durations.includes(current.duration)) duration.value = String(current.duration);
        }
        form!.hidden = false;
        await refresh();
    }
    init().catch(fail);
});
