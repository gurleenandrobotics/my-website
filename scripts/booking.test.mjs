import test from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../server/booking.mjs';
import { available, candidates, policy, minute } from '../server/schedule.mjs';
import { google, sharedStore } from '../server/services.mjs';
import { mock } from './mock-calendar.mjs';
import booking from '../netlify/functions/booking.mjs';
const now = () => Date.parse('2026-03-06T00:00:00Z');
const base = { date: '2026-03-09', zone: 'America/New_York', duration: 30 };
const data = {
    ...base,
    name: 'Test',
    email: 'example@example.invalid',
    requestId: '12345678-1234-1234-1234-123456789012',
    action: 'book',
    start: Date.parse('2026-03-09T13:00Z')
};
const env = () => ({ ...mock(), now });
test('duration, local date, zones, notice, bounds and buffers', () => {
    const p = policy();
    const list = candidates(p, base, now());
    assert.equal(list[0], data.start);
    assert.equal(list.length, 31);
    for (const duration of p.durations) assert(candidates(p, { ...base, duration }, now()).length);
    assert(!candidates(p, { ...base, zone: 'Pacific/Auckland' }, now()).includes(data.start));
    assert(!candidates(p, base, data.start).includes(data.start));
    assert(!candidates(p, { ...base, date: '2026-09-01' }, now()).length);
    assert.deepEqual(
        available(
            [0, 30, 45, 60].map((x) => x * minute),
            [[0, 30 * minute]],
            15,
            10
        ),
        [45 * minute, 60 * minute]
    );
});
test('spring gap, repeated autumn hour and a non-whole-hour timezone', () => {
    const p = policy({ HOST_ZONE: 'America/New_York', WEEKLY_HOURS: '{"0":[60,240]}' });
    const slots = (date) => candidates(p, { ...base, date, duration: 15 }, Date.parse(date) - 86400000);
    assert.equal(slots('2026-03-08').length, 8);
    assert.equal(slots('2026-11-01').length, 16);
    assert(candidates(policy(), { ...base, zone: 'Asia/Kolkata' }, now()).includes(data.start));
});
test('booking, private token, conditional reschedule and cancellation', async () => {
    const ctx = env(),
        first = await handle(data, ctx),
        token = first.link.split('=')[1];
    assert.equal(ctx.events.size, 1);
    assert(!JSON.stringify(first).includes(data.email));
    assert.equal((await handle({ action: 'view', token }, ctx)).start, data.start);
    await assert.rejects(handle({ action: 'cancel', token: token.slice(0, -2) + 'zz' }, ctx), { status: 403 });
    const move = { ...base, action: 'move', token, original: data.start, start: data.start + 60 * minute };
    await handle(move, ctx);
    await assert.rejects(handle(move, ctx), { status: 409 });
    await handle({ action: 'cancel', token, original: move.start }, ctx);
    assert.equal(ctx.events.size, 0);
    await assert.rejects(handle({ action: 'view', token }, ctx), { status: 410 });
});
test('concurrent writes, stale slots, overlapping holds and idempotent event ID', async () => {
    const ctx = env();
    assert((await handle({ ...base, action: 'slots' }, ctx)).slots.includes(data.start));
    const results = await Promise.allSettled([handle(data, ctx), handle({ ...data, requestId: 'a'.repeat(36) }, ctx)]);
    assert.equal(results.filter((x) => x.status === 'fulfilled').length, 1);
    await assert.rejects(handle(data, ctx), { status: 409 });
    await assert.rejects(handle({ ...data, start: data.start + 60 * minute }, ctx), { status: 409 });
    ctx.store.holds = () => [[data.start + 60 * minute, data.start + 90 * minute]];
    await assert.rejects(handle({ ...data, requestId: 'b'.repeat(36), start: data.start + 60 * minute }, ctx), { status: 409 });
    assert.equal(ctx.events.size, 1);
});
test('malformed, spam, invalid time and unconfigured requests fail closed', async () => {
    for (const change of [
        { duration: 20 },
        { zone: 'bad' },
        { date: '2026-02-31' },
        { start: data.start + 1 },
        { email: 'a' },
        { company: 'bot' },
        { notes: '<script>' },
        { name: '  ' }
    ])
        await assert.rejects(handle({ ...data, ...change }, env()));
    const r = await booking(new Request('https://example.invalid'), {});
    assert([403, 503].includes(r.status));
});
test('Google transport checks all calendars, fails closed on errors and requests invitations/Meet', async () => {
    const calls = [];
    let missing = false;
    const calendar = google(
        {
            BOOKING_CALENDAR: 'primary',
            CONFLICT_CALENDARS: 'other',
            GOOGLE_REFRESH_TOKEN: 'test',
            GOOGLE_CLIENT_SECRET: 'test',
            GOOGLE_CLIENT_ID: 'test',
            GOOGLE_MEET: 'true'
        },
        async (url, options) => {
            calls.push([url, options]);
            return Response.json(
                url.includes('oauth2')
                    ? { access_token: 'mock' }
                    : {
                          calendars: {
                              primary: { busy: [] },
                              other: missing ? { errors: [{}] } : { busy: [{ start: '2026-03-08T01:00Z', end: '2026-03-08T02:00Z' }] }
                          }
                      }
            );
        }
    );
    assert.equal((await calendar.busy(0, 100)).length, 1);
    missing = true;
    await assert.rejects(calendar.busy(0, 100), { status: 503 });
    await calendar.create({ id: 'abc' });
    assert.match(calls.at(-1)[0], /sendUpdates=all/);
    assert(JSON.parse(calls.at(-1)[1].body).conferenceData);
    await calendar.move('abc', {}, 'version');
    assert.equal(calls.at(-1)[1].headers['If-Match'], 'version');
});
test('shared limiter and lock reject before writing', async () => {
    const store = sharedStore({ UPSTASH_REDIS_REST_URL: 'https://example.upstash.io', UPSTASH_REDIS_REST_TOKEN: 'mock' }, async (_, opts) =>
        Response.json({ result: JSON.parse(opts.body)[0] === 'SET' ? null : 71 })
    );
    await assert.rejects(store.limit('ip', 70, 600), { status: 429 });
    await assert.rejects(
        store.exclusive(() => assert.fail()),
        { status: 409 }
    );
});
