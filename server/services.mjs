import { randomUUID } from 'node:crypto';
import { check } from './schedule.mjs';
export function sharedStore(env, request = fetch) {
    const endpoint = env.UPSTASH_REDIS_REST_URL;
    check(/^https:\/\/[\w.-]+\.upstash\.io\/?$/.test(endpoint) && env.UPSTASH_REDIS_REST_TOKEN, 503);
    async function redis(...command) {
        const res = await request(endpoint, {
            method: 'POST',
            headers: { Authorization: 'Bearer ' + env.UPSTASH_REDIS_REST_TOKEN, 'Content-Type': 'application/json' },
            body: JSON.stringify(command),
            signal: AbortSignal.timeout(3000)
        });
        check(res.ok, 503);
        const data = await res.json();
        check(!data.error && Object.hasOwn(data, 'result'), 503);
        return data.result;
    }
    return {
        async limit(name, max, ttl) {
            const count = await redis(
                'EVAL',
                "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n",
                1,
                'gb:' + name,
                ttl
            );
            check(Number.isInteger(count) && count <= max, 429);
        },
        async exclusive(run) {
            const value = randomUUID();
            check((await redis('SET', 'gb:lock', value, 'NX', 'EX', 90)) === 'OK', 409);
            try {
                return await run();
            } finally {
                await redis('EVAL', "if redis.call('GET',KEYS[1])==ARGV[1] then return redis.call('DEL',KEYS[1]) end; return 0", 1, 'gb:lock', value).catch(
                    () => {}
                );
            }
        },
        async holds() {
            return (await redis('ZRANGEBYSCORE', 'gb:holds', Date.now(), '+inf')).map((x) => JSON.parse(x));
        },
        async hold(start, end) {
            const now = Date.now();
            await redis('ZREMRANGEBYSCORE', 'gb:holds', '-inf', now);
            await redis('ZADD', 'gb:holds', now + 120000, JSON.stringify([start, end]));
        }
    };
}
export function google(env, request = fetch) {
    const dest = env.BOOKING_CALENDAR;
    const ids = [
        ...new Set([
            dest,
            ...(env.CONFLICT_CALENDARS || '')
                .split(',')
                .map((v) => v.trim())
                .filter(Boolean)
        ])
    ];
    check(dest && ids.length <= 50 && env.GOOGLE_REFRESH_TOKEN && env.GOOGLE_CLIENT_SECRET && env.GOOGLE_CLIENT_ID, 503);
    const path = '/calendars/' + encodeURIComponent(dest) + '/events';
    let access;
    async function call(url, method, body, etag) {
        if (!access) {
            const response = await request('https://oauth2.googleapis.com/token', {
                method: 'POST',
                body: new URLSearchParams({
                    client_id: env.GOOGLE_CLIENT_ID,
                    client_secret: env.GOOGLE_CLIENT_SECRET,
                    grant_type: 'refresh_token',
                    refresh_token: env.GOOGLE_REFRESH_TOKEN
                }),
                signal: AbortSignal.timeout(5000)
            });
            check(response.ok, 503);
            access = (await response.json()).access_token;
            check(access, 503);
        }
        const result = await request('https://www.googleapis.com/calendar/v3' + url, {
            method,
            headers: { Authorization: 'Bearer ' + access, 'Content-Type': 'application/json', ...(etag ? { 'If-Match': etag } : {}) },
            body: body ? JSON.stringify(body) : undefined,
            signal: AbortSignal.timeout(7000)
        });
        if (!result.ok) check(false, [409, 412].includes(result.status) ? 409 : [404, 410].includes(result.status) && method === 'GET' ? 410 : 503);
        return result.status === 204 ? {} : result.json();
    }
    return {
        async busy(low, high) {
            const data = await call('/freeBusy', 'POST', {
                timeMin: new Date(low).toISOString(),
                timeMax: new Date(high).toISOString(),
                items: ids.map((id) => ({ id }))
            });
            return ids.flatMap((id) => {
                const list = data.calendars?.[id];
                check(list && !list.errors?.length && Array.isArray(list.busy), 503);
                return list.busy.map(({ start, end }) => {
                    const a = Date.parse(start),
                        b = Date.parse(end);
                    check(a < b, 503);
                    return [a, b];
                });
            });
        },
        read: (id) => call(path + '/' + id + '?fields=etag,start,end,status,extendedProperties', 'GET'),
        remove: (id, etag) => call(path + '/' + id + '?sendUpdates=all', 'DELETE', null, etag),
        move: (id, times, etag) => call(path + '/' + id + '?sendUpdates=all&conferenceDataVersion=1', 'PATCH', times, etag),
        create: (event) => {
            if (env.GOOGLE_MEET === 'true')
                event.conferenceData = { createRequest: { requestId: randomUUID(), conferenceSolutionKey: { type: 'hangoutsMeet' } } };
            return call(path + '?sendUpdates=all&conferenceDataVersion=1', 'POST', event);
        }
    };
}
