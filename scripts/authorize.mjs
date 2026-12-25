import { createServer } from 'node:http';
import { randomBytes, createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';
const client_id = process.env.GOOGLE_CLIENT_ID,
    client_secret = process.env.GOOGLE_CLIENT_SECRET;
if (!client_id || !client_secret) throw Error('Set the OAuth client credentials in the local environment.');
const random = () => randomBytes(48).toString('base64url');
const state = random(),
    code_verifier = random(),
    redirect_uri = 'http://127.0.0.1:8374/callback';
const scope = ['calendar.events.owned', 'calendar.events.freebusy'].map((s) => 'https://www.googleapis.com/auth/' + s).join(' ');
const params = new URLSearchParams({
    client_id,
    redirect_uri,
    state,
    response_type: 'code',
    scope,
    access_type: 'offline',
    prompt: 'consent',
    code_challenge_method: 'S256',
    code_challenge: createHash('sha256').update(code_verifier).digest('base64url')
});
const server = createServer(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Referrer-Policy', 'no-referrer');
    const url = new URL(req.url, redirect_uri);
    const code = url.searchParams.get('code');
    if (req.headers.host !== '127.0.0.1:8374' || url.pathname !== '/callback' || !code || url.searchParams.get('state') !== state) {
        res.writeHead(400).end('Invalid authorization.');
        return;
    }
    server.close();
    try {
        const r = await fetch('https://oauth2.googleapis.com/token', {
            method: 'POST',
            body: new URLSearchParams({ client_id, client_secret, code, code_verifier, redirect_uri, grant_type: 'authorization_code' })
        });
        const data = await r.json();
        if (!r.ok || !data.refresh_token || !scope.split(' ').every((s) => data.scope?.split(' ').includes(s))) throw Error();
        writeFileSync('.env.calendar', 'GOOGLE_REFRESH_TOKEN=' + data.refresh_token + '\nBOOKING_SECRET=' + random() + '\n', { flag: 'wx', mode: 0o600 });
        res.end('Authorization saved locally. Close this tab.');
    } catch {
        res.writeHead(500).end('Could not save authorization. Check consent and existing output file.');
    }
});
server.listen(8374, '127.0.0.1', () => console.log('Open locally: https://accounts.google.com/o/oauth2/v2/auth?' + params));
setTimeout(() => server.close(), 300000).unref();
