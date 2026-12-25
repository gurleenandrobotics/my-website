export const minute = 60000,
    day = 1440 * minute;
export function check(ok, status = 400) {
    if (!ok) throw Object.assign(new Error('Unavailable'), { status });
}
export function policy(e = {}) {
    const p = {
        zone: e.HOST_ZONE || 'America/Indiana/Indianapolis',
        hours: JSON.parse(e.WEEKLY_HOURS || '{"1":[540,1020],"2":[540,1020],"3":[540,1020],"4":[540,1020],"5":[540,1020]}'),
        durations: (e.MEETING_DURATIONS || '15,30,45').split(',').map(Number),
        buffer: Number(e.BUFFER_MINUTES || 10),
        notice: Number(e.NOTICE_MINUTES || 720),
        window: Number(e.WINDOW_DAYS || 30)
    };
    check(
        p.durations.every((n) => [15, 30, 45].includes(n)) &&
            [p.buffer, p.notice, p.window].every((n) => Number.isInteger(n) && n >= 0) &&
            p.buffer <= 1440 &&
            p.window >= 1 &&
            p.window <= 90,
        503
    );
    for (const [key, r] of Object.entries(p.hours))
        check(/^[0-6]$/.test(key) && Array.isArray(r) && r.length === 2 && r.every(Number.isInteger) && r[0] >= 0 && r[1] <= 1440 && r[0] < r[1], 503);
    clock(p.zone);
    return p;
}
function clock(timeZone) {
    const fmt = new Intl.DateTimeFormat('en-CA', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
    });
    return (t) => {
        const b = Object.fromEntries(fmt.formatToParts(t).map((v) => [v.type, v.value]));
        const date = b.year + '-' + b.month + '-' + b.day;
        return { date, weekday: new Date(date + 'T00:00Z').getUTCDay(), mins: +b.hour * 60 + +b.minute };
    };
}
// Step through instants, including both occurrences of a repeated local hour.
export function candidates(p, { date, zone, duration }, now) {
    check(typeof date === 'string' && /^\d{4}-\d\d-\d\d$/.test(date) && typeof zone === 'string' && zone.length < 80 && p.durations.includes(duration));
    const midnight = Date.parse(date + 'T00:00:00Z');
    check(Number.isFinite(midnight) && new Date(midnight).toISOString().startsWith(date));
    let visitor;
    try {
        visitor = clock(zone);
    } catch {
        check(false);
    }
    const host = clock(p.zone),
        slots = [];
    for (let t = midnight - day; t < midnight + 2 * day; t += 15 * minute) {
        const end = t + duration * minute;
        if (t < now + p.notice * minute || end > now + p.window * day || visitor(t).date !== date) continue;
        const local = host(t),
            range = p.hours[local.weekday];
        if (!range || local.mins < range[0] || local.mins + duration > range[1]) continue;
        const last = host(end - minute);
        if (last.date === local.date && last.mins === local.mins + duration - 1) slots.push(t);
    }
    return slots;
}
export function available(slots, busy, duration, buffer) {
    return slots.filter((t) => !busy.some(([a, b]) => t < b + buffer * minute && t + (duration + buffer) * minute > a));
}
