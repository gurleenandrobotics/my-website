import { divider, finger, frame, response, servoPulse, tree } from './models.mjs';
document.addEventListener('astro:page-load', () => {
    for (const section of document.querySelectorAll<HTMLElement>('[data-demo]')) {
        const svg = section.querySelector('svg')!,
            form = section.querySelector('form')!,
            out = section.querySelector<HTMLElement>('[data-result]')!;
        const id = section.id;
        function add(tag: string, attrs: Record<string, number | string>, title?: string) {
            const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
            for (const [key, v] of Object.entries(attrs)) el.setAttribute(key, String(v));
            if (title) el.textContent = title;
            svg.append(el);
        }
        const path = (d: string, w = 1.7) => add('path', { d, 'stroke-width': w });
        const text = (x: number, y: number, t: string) => add('text', { x, y, stroke: 'none', fill: 'currentColor', 'font-size': 14 }, t);
        const dot = (cx: number, cy: number, r = 4) => add('circle', { cx, cy, r, fill: 'var(--bg-main)' });
        function draw() {
            svg.replaceChildren();
            const [a, b, c] = Array.from(form.querySelectorAll('input'), (input) => {
                input.parentElement!.querySelector('span')!.textContent = input.value;
                return input.valueAsNumber;
            });
            if (id === 'servo') {
                const us = servoPulse(a);
                for (const [y, span] of [
                    [75, 20000],
                    [175, 2500]
                ]) {
                    const end = 28 + (380 * us) / span;
                    path('M10 ' + y + 'H28v-40H' + end + 'v40H408');
                    text(28, y + 20, '0');
                    text(355, y + 20, span / 1000 + ' ms');
                }
                out.textContent = us.toFixed(1) + ' µs high · ' + (us / 200).toFixed(2) + '% duty cycle';
            } else if (id === 'pid') {
                const values = response(a, b, c),
                    max = Math.max(1, ...values),
                    low = Math.min(0, ...values);
                const y = (v: number) => 198 - ((v - low) * 165) / (max - low);
                path('M30 18V200H422');
                add('path', { d: 'M30 ' + y(1) + 'H422', 'stroke-dasharray': '4 5' });
                text(10, y(1) + 4, '1');
                text(29, 221, '0');
                text(390, 221, '8 s');
                add('polyline', { points: values.map((v: number, i: number) => 30 + (390 * i) / 800 + ',' + y(v)).join(' ') });
                out.textContent = 'Output at 8 s: ' + values[800].toFixed(3) + ' · Overshoot: ' + ((max - 1) * 100).toFixed(1) + '%';
            } else if (id === 'flex') {
                const [r, v] = divider(a);
                path('M160 25V45l-9 7 18 9 -18 9 18 9 -9 7V138l-9 7 18 9 -18 9 18 9 -9 7V199M140 199h40m-33 6h26m-19 6h12M160 112H269');
                dot(160, 112);
                text(136, 18, '3.3 V');
                text(193, 70, r.toFixed(1) + ' kΩ');
                text(193, 164, '10 kΩ');
                text(277, 117, v.toFixed(2) + ' V');
                out.textContent = 'Vout = 3.3 × 10 / (10 + ' + r.toFixed(1) + ') = ' + v.toFixed(3) + ' V';
            } else if (id === 'finger') {
                const points = finger([a, b, c]);
                svg.setAttribute('viewBox', '0 -28 440 320');
                path('M10 184L40 185V132', 24);
                add('polyline', { points: points.map((p: number[]) => p.join(',')).join(' '), 'stroke-width': 16, 'stroke-linejoin': 'round' });
                points.forEach(([x, y]: number[]) => dot(x, y, 6));
                const [x, y] = points[3];
                path('M255 180H413M255 180V28');
                dot(255 + (x - 40) * 0.85, 180 + (y - 132) * 0.85, 4);
                text(260, 215, 'Fingertip position');
                out.textContent = 'Tip relative to base · x ' + (x - 40).toFixed(1) + ' · y ' + (132 - y).toFixed(1) + ' model units';
            } else if (id === 'clock') {
                const n = 2 ** a,
                    { lines, leaves } = tree(n);
                for (const [x1, y1, x2, y2] of lines) add('line', { x1, y1, x2, y2 });
                for (const [x, y] of leaves) dot(x, y, 3);
                text(250, 92, n + ' × ' + n + ' taps');
                text(250, 118, leaves.length + ' drivers');
                out.textContent = 'Balanced paths in the ideal model · ' + n * n + ' endpoints';
            } else {
                const bits = frame(id, id === 'i2c' ? b : a, a),
                    step = 338 / bits.length;
                const left = 70,
                    right = 408;
                const wave = (y: number, idle: number) => {
                    let d = 'M48 ' + (y - 30 * idle) + 'H' + left;
                    for (let i = 0; i < bits.length; i++) d += 'V' + (y - 30 * bits[i]) + 'H' + (left + (i + 1) * step);
                    return d + 'V' + (y - 30 * idle) + 'H430';
                };
                if (id === 'uart') {
                    text(4, 120, 'TX');
                    path(wave(125, 1));
                    text(68, 174, 'Start');
                    text(371, 174, 'Stop');
                    out.textContent = 'Frame time ' + (10000000 / b).toFixed(2) + ' µs · ' + bits.join(' ');
                } else {
                    const i2c = id === 'i2c';
                    text(3, 85, i2c ? 'SCL' : 'SCLK');
                    text(3, 160, i2c ? 'SDA' : 'MOSI');
                    let clock = 'M44 ' + (i2c ? 60 : 90) + 'H66V90H70';
                    for (let i = 0; i < bits.length; i++) clock += 'h' + step / 4 + 'v-30h' + step / 2 + 'v30h' + step / 4;
                    path(clock + (i2c ? 'H412V60H435' : 'H435'));
                    if (i2c) {
                        let s = 'M44 135H55V165H70';
                        bits.forEach((bit: number, i: number) => (s += 'V' + (165 - 30 * bit) + 'H' + (left + (i + 1) * step)));
                        path(s + 'V165H422V135H435');
                        text(40, 30, 'Start');
                        text(386, 30, 'Stop');
                        text(210, 214, 'ACK');
                        text(383, 214, 'ACK');
                    } else {
                        path(wave(165, 0));
                        text(3, 30, 'CS');
                        path('M44 10H56V36H422V10H435');
                    }
                    out.textContent = (i2c ? 'Address + write, ACK, data, ACK' : 'MOSI') + ' · ' + bits.join(' ');
                }
                bits.forEach((bit: number, i: number) => text(left + step * (i + 0.5) - 4, id === 'uart' ? 80 : 188, String(bit)));
            }
        }
        form.oninput = draw;
        form.onreset = () => queueMicrotask(draw);
        draw();
    }
});
