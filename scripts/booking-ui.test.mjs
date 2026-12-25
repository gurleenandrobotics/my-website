// Exercises the compiled client against the in-memory handler. No HTTP or calendar access.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { randomUUID } from 'node:crypto';
import { mock } from './mock-calendar.mjs';
import { handle } from '../server/booking.mjs';
const html = readFileSync('dist/meet/index.html', 'utf8');
const script = readFileSync('dist' + html.match(/src="(\/_astro\/meet[^"]+\.js)"/)[1], 'utf8');
async function client(service, hash = '') {
    const elements = {};
    function el(key) {
        return (elements[key] ??= {
            hidden: true,
            isConnected: true,
            children: [],
            validity: { valid: true },
            querySelector: el,
            focus() {},
            setAttribute() {},
            append(item) {
                this.children.push(item);
            },
            replaceChildren() {
                this.children = [];
            },
            add(option) {
                this.value ??= option.value;
            }
        });
    }
    let init;
    const document = {
        getElementById: el,
        querySelector: el,
        createElement: () => ({ setAttribute() {} }),
        addEventListener(k, fn) {
            if (k === 'astro:page-load') init = fn;
        }
    };
    const fetch = async (_, options) => {
        try {
            return { ok: true, json: async () => ({ ...(await service(JSON.parse(options.body))), mock: true }) };
        } catch (e) {
            return { ok: false, status: e.status ?? 503 };
        }
    };
    runInNewContext(script, {
        location: { hash },
        URLSearchParams,
        crypto: { randomUUID },
        document,
        fetch,
        Option: class {
            constructor(_, value) {
                this.value = value;
            }
        },
        FormData: class {
            *[Symbol.iterator]() {
                yield ['name', 'Demo'];
                yield ['email', 'demo@example.invalid'];
            }
        },
        confirm: () => true
    });
    init();
    await new Promise((resolve) => setImmediate(resolve));
    return el;
}
test('mock UI selects, confirms, manages, cancels and fails closed', async () => {
    const ctx = mock();
    ctx.p.hours = Object.fromEntries(Array.from({ length: 7 }, (_, i) => [i, [0, 1440]]));
    ctx.p.notice = 0;
    const service = (data) => handle(data, ctx);
    const ui = await client(service);
    assert.equal(ui('demo').hidden, false);
    assert(ui('times').children.length > 0);
    ui('times').children[0].onclick();
    assert(!ui('details').hidden);
    ui('#meeting').onsubmit({ preventDefault() {} });
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(ctx.events.size, 1);
    assert.match(ui('feedback-message').textContent, /confirmed/);
    const hash = new URL(ui('private-link').href).hash;
    const manage = await client(service, hash);
    assert(!manage('manage').hidden);
    manage('cancel').onclick();
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(ctx.events.size, 0);
    assert.match(manage('feedback-message').textContent, /cancelled/);
    const offline = await client(() => {
        throw Error();
    });
    assert(offline('#meeting').hidden);
    assert.match(offline('feedback-message').textContent, /unavailable/);
});
