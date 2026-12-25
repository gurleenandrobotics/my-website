import { check, policy } from '../server/schedule.mjs';
export function mock(origin = 'http://127.0.0.1:4317') {
    const events = new Map();
    let locked = false;
    return {
        p: policy(),
        key: 'local-fixture-only',
        origin,
        events,
        calendar: {
            busy: () => [...events.values()].map((event) => [Date.parse(event.start.dateTime), Date.parse(event.end.dateTime)]),
            create(event) {
                check(!events.has(event.id), 409);
                event.etag = '1';
                events.set(event.id, event);
                return event;
            },
            read: (id) => events.get(id),
            move(id, times) {
                return Object.assign(events.get(id), times);
            },
            remove: (id) => events.delete(id)
        },
        store: {
            holds: () => [],
            hold() {},
            limit() {},
            async exclusive(fn) {
                check(!locked, 409);
                locked = true;
                try {
                    return await fn();
                } finally {
                    locked = false;
                }
            }
        }
    };
}
