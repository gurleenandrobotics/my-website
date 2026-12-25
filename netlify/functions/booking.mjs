import { handle, sign } from '../../server/booking.mjs';
import { policy, check } from '../../server/schedule.mjs';
import { sharedStore, google } from '../../server/services.mjs';
export default async function booking(request, context) {
    const reply = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
    try {
        const env = process.env,
            origin = env.SITE_ORIGIN,
            key = env.BOOKING_SECRET;
        check(origin?.startsWith('https://') && key?.length >= 32, 503);
        check(
            request.method === 'POST' && request.headers.get('origin') === origin && request.headers.get('content-type')?.split(';')[0] === 'application/json',
            403
        );
        const body = await request.text();
        check(body.length <= 5000);
        const data = JSON.parse(body),
            store = sharedStore(env);
        const ip = sign(key, String(context.ip || 'unknown'));
        await store.limit('ip:' + ip, 70, 600);
        if (!['config', 'slots'].includes(data.action)) await store.limit('write:' + ip, 12, 600);
        return reply(await handle(data, { key, origin, p: policy(env), store, calendar: google(env) }));
    } catch (error) {
        const status = [400, 403, 409, 410, 429].includes(error.status) ? error.status : 503;
        return reply({ error: status }, status);
    }
}
