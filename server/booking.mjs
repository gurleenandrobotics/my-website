import { createHmac, timingSafeEqual } from 'node:crypto';
import { check, minute, candidates, available } from './schedule.mjs';
export function sign(key, value) {
    return createHmac('sha256', key).update(value).digest('hex');
}
function visitor(d) {
    for (const [key, max] of Object.entries({ name: 80, email: 254, topic: 120, notes: 800 })) {
        const value = d[key] ?? '';
        check(typeof value === 'string' && value.length <= max && !/[<>\u0000-\u0008\u000b-\u001f\u007f]/.test(value));
    }
    check(d.name?.trim() && /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(d.email) && !d.company);
    check(!/https?:|www\./i.test([d.name, d.topic, d.notes].join(' ')));
}
export async function handle(data, { p, key, calendar, store, origin, now = Date.now }) {
    check(data && typeof data === 'object' && !Array.isArray(data));
    const { action, duration, start, token } = data;
    check(['config', 'slots', 'book', 'cancel', 'move', 'view'].includes(action));
    if (action === 'config') return { window: p.window, durations: p.durations };
    const manage = ['cancel', 'move', 'view'].includes(action);
    let id;
    if (manage) {
        check(typeof token === 'string' && /^[a-f0-9]{64}\.[a-f0-9]{64}$/.test(token), 403);
        id = token.slice(0, 64);
        check(timingSafeEqual(Buffer.from(token.slice(65)), Buffer.from(sign(key, 'manage:' + id))), 403);
    }
    if (action === 'book') {
        visitor(data);
        check(typeof data.requestId === 'string' && /^[a-f0-9-]{36}$/i.test(data.requestId));
        id = sign(key, 'event:' + data.requestId);
    }
    const getSlots = async () => {
        const slots = candidates(p, data, now());
        if (!slots.length) return [];
        const held = await store.holds();
        const busy = await calendar.busy(slots[0] - p.buffer * minute, slots.at(-1) + (duration + p.buffer) * minute);
        return available(slots, [...held, ...busy], duration, p.buffer);
    };
    if (action === 'slots') return { slots: await getSlots() };
    const run = async () => {
        let old;
        if (manage) {
            old = await calendar.read(id);
            check(
                old?.extendedProperties?.private?.source === 'gb-site' && old.status !== 'cancelled' && old.etag && Date.parse(old.start?.dateTime) > now(),
                410
            );
            const original = Date.parse(old.start.dateTime);
            if (action === 'view') return { start: original, duration: (Date.parse(old.end.dateTime) - original) / minute };
            check(data.original === original, 409);
            if (action === 'cancel') {
                await calendar.remove(id, old.etag);
                return { cancelled: true };
            }
        }
        check(Number.isSafeInteger(start) && p.durations.includes(duration));
        if (action === 'book') await store.limit('email:' + sign(key, data.email.trim().toLowerCase()), 4, 86400);
        check((await getSlots()).includes(start) && start >= now() + p.notice * minute, 409);
        const end = start + duration * minute;
        const times = { start: { dateTime: new Date(start).toISOString() }, end: { dateTime: new Date(end).toISOString() } };
        const link = origin + '/meet/#manage=' + id + '.' + sign(key, 'manage:' + id);
        await store.hold(start, end);
        let event;
        if (action === 'move') event = await calendar.move(id, times, old.etag);
        else {
            const payload = {
                id,
                ...times,
                summary: 'Meeting with Gurleen Batra',
                description: [data.topic, data.notes, 'Manage this meeting privately: ' + link].filter(Boolean).join('\n\n'),
                attendees: [{ email: data.email, displayName: data.name.trim() }],
                visibility: 'private',
                guestsCanInviteOthers: false,
                guestsCanModify: false,
                extendedProperties: { private: { source: 'gb-site' } }
            };
            event = await calendar.create(payload);
        }
        check(event?.id === id && event.status !== 'cancelled', 503);
        return { start, duration, link, meet: /^https:\/\/meet\.google\.com\/[a-z-]+$/.test(event.hangoutLink) ? event.hangoutLink : undefined };
    };
    return action === 'view' ? run() : store.exclusive(run);
}
