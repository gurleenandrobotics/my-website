import { email } from '../data/archive';
import config from '../data/site-config';
export function GET() {
    const fields = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:Batra;Gurleen;;;',
        'FN:Gurleen Batra',
        'EMAIL;TYPE=INTERNET:' + email,
        'URL:' + config.website,
        'END:VCARD',
        ''
    ];
    return new Response(fields.join('\r\n'), { headers: { 'Content-Type': 'text/vcard; charset=utf-8' } });
}
