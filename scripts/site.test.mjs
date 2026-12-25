import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = (path) => readFileSync(path, 'utf8');
const home = read('dist/index.html'),
    contact = read('dist/contact/index.html');
const entries = JSON.parse(read('dist/search-index.json'));
function mount(html, marker, document, extra = {}) {
    const js = Array.from(html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g), ([, attrs, body]) => {
        const file = attrs.match(/src="(\/[^"]+)"/)?.[1];
        return file ? read('dist' + file) : body;
    }).find((source) => source.includes(marker));
    assert(js, 'No compiled script for ' + marker);
    const events = {};
    document.addEventListener = (name, fn) => (events[name] = fn);
    runInNewContext(js, { document, URLSearchParams, AbortSignal, ...extra });
    events['astro:page-load']();
    return events;
}
test('Site map, two project collections, contact and redirect', () => {
    const nav = home.match(/<nav [^>]*aria-label="Primary navigation"[\s\S]*?<\/nav>/)[0];
    const links = Array.from(nav.matchAll(/href="([^"]+)"/g), (m) => m[1].replace(/\/$/, ''));
    assert.deepEqual(links, ['', '/projects', '/women-in-stem', '/blog', '/recommends', '/contact', '/search']);
    assert.match(nav, /aria-label="Search"/);
    assert(!/Book a Meeting|\/meet\/|Gurleen Recommends|Technical skills/.test(home));
    const archive = read('dist/projects/index.html');
    for (const id of ['protopaw', ...Array.from({ length: 8 }, (_, i) => 'project-' + (i + 1))]) {
        assert(archive.includes('/projects/' + id + '/'));
        assert(existsSync('dist/projects/' + id + '/index.html'));
    }
    const initiatives = read('dist/women-in-stem/index.html');
    for (const term of ['The Dimensional Program', 'Women in Engineering outreach', 'Society of Women Engineers', 'Microcontrollers 101'])
        assert(initiatives.includes(term));
    assert.match(read('netlify.toml'), /from = "\/meet"\s+to = "\/contact\/"\s+status = 301/);
    assert.match(read('dist/meet/index.html'), /\/contact\//);
    assert(!entries.some((entry) => entry.href.includes('/meet')));
    for (const entry of entries) assert(existsSync('dist' + entry.href + 'index.html'), entry.href);
    for (const text of ['batrag@purdue.edu', 'West Lafayette, Indiana', 'linkedin.com/in/gurleenbatra/', 'github.com/gurleenandrobotics'])
        assert(contact.includes(text), text);
    assert.match(read('dist/gurleen.vcf'), /batrag@purdue.edu/);
});
test('Mobile disclosure, Projects arrows, outside click and Escape', () => {
    let focused;
    function control() {
        return {
            focus() {
                focused = this;
            },
            getAttribute(name) {
                return this[name];
            },
            setAttribute(name, value) {
                this[name] = value;
            }
        };
    }
    const toggle = control(),
        summary = control(),
        choices = [control(), control()];
    const projects = { open: false, contains: (t) => t === summary || choices.includes(t), querySelector: () => summary, querySelectorAll: () => choices };
    const nav = { querySelector: (q) => (q === 'details' ? projects : toggle), contains: () => false };
    const events = mount(home, '.menu-toggle', { querySelector: () => nav });
    toggle.onclick();
    assert.equal(toggle['aria-expanded'], 'true');
    const key = (target, key) => nav.onkeydown({ key, target, preventDefault() {} });
    key(summary, 'ArrowDown');
    assert(projects.open);
    assert.equal(focused, choices[0]);
    key(focused, 'ArrowDown');
    assert.equal(focused, choices[1]);
    key(focused, 'Escape');
    assert(!projects.open);
    assert.equal(focused, summary);
    key(summary, 'Escape');
    assert.equal(toggle['aria-expanded'], 'false');
    assert.equal(focused, toggle);
    toggle.onclick();
    projects.open = true;
    events.pointerdown({ target: {} });
    assert(!projects.open);
    assert.equal(toggle['aria-expanded'], 'false');
});
test('Search icon, autofocus, arrow keys, Enter, Escape, focus return and shortcuts', async () => {
    let focused, clicked;
    const control = () => ({
        focus() {
            focused = this;
        },
        select() {},
        append(a) {
            this.child = a;
        },
        click() {
            clicked = this.href;
            this.onclick();
        }
    });
    const trigger = control(),
        input = control(),
        status = {},
        fallback = {};
    trigger.isConnected = true;
    const list = {
        replaceChildren(...items) {
            this.items = items.map((i) => i.child);
        },
        querySelectorAll() {
            return this.items;
        }
    };
    const dialog = {
        open: false,
        querySelector: (q) => ({ input, ul: list, p: status })[q] ?? fallback,
        showModal() {
            this.open = true;
        },
        close() {
            this.open = false;
            this.onclose();
        }
    };
    const document = {
        activeElement: trigger,
        querySelector: (q) => (q === '#search-trigger' ? trigger : q === '#search-dialog' ? dialog : null),
        createElement: control
    };
    const events = mount(home, '/search-index.json', document, { fetch: async () => ({ ok: true, json: async () => entries }) });
    trigger.onclick({ preventDefault() {} });
    await new Promise((resolve) => setImmediate(resolve));
    assert(dialog.open);
    assert.equal(focused, input);
    input.value = 'piano';
    input.oninput();
    assert(list.items.length >= 2);
    const key = (k) => dialog.onkeydown({ key: k, target: focused, preventDefault() {} });
    key('ArrowDown');
    assert.equal(focused, list.items[0]);
    key('ArrowUp');
    assert.equal(focused, input);
    key('Escape');
    assert(!dialog.open);
    assert.equal(focused, trigger);
    for (const modifier of ['ctrlKey', 'metaKey']) {
        events.keydown({ [modifier]: true, key: 'k', preventDefault() {} });
        assert.equal(focused, input);
        input.value = 'no-result-909099';
        input.oninput();
        assert.match(status.textContent, /No matches/);
        input.value = 'jalapeno';
        input.oninput();
        key('Enter');
        assert.equal(clicked, '/recommends/');
        assert(!dialog.open);
    }
});
test('Netlify markup, field names, labels, native constraints and honeypot', () => {
    const html = contact.match(/<form id="contact-form"[\s\S]*?<\/form>/)[0];
    for (const marker of [
        'method="POST"',
        'data-netlify="true"',
        'name="contact"',
        'name="form-name" value="contact"',
        'netlify-honeypot="company"',
        'name="company"'
    ])
        assert(html.includes(marker), marker);
    for (const name of ['name', 'email', 'affiliation', 'message']) {
        const tag = html.match(new RegExp('<(?:input|textarea)[^>]*name="' + name + '"[^>]*>'))[0];
        assert(html.includes('for="' + tag.match(/id="([^"]+)"/)[1] + '"'));
        assert.equal(tag.includes('required'), name !== 'affiliation');
        if (name === 'email') assert(tag.includes('type="email"'));
    }
});
test('Form blocks blank input and honeypot, preserves failures, prevents repeat POST, confirms success', async () => {
    let posts = 0,
        success = false;
    const status = { focus() {} },
        fieldset = {},
        button = {},
        field = {
            value: ' ',
            setCustomValidity(message) {
                this.error = message;
            }
        };
    const values = { 'form-name': 'contact', name: 'Test', email: 'test@example.invalid', message: 'Check & verify', affiliation: '', company: '' };
    const form = {
        querySelector: (q) => (q === 'fieldset' ? fieldset : button),
        querySelectorAll: () => [field],
        reportValidity: () => !field.error,
        setAttribute() {},
        removeAttribute() {},
        reset() {
            this.cleared = true;
        }
    };
    const document = { querySelector: (q) => (q === '#contact-form' ? form : status) };
    mount(contact, '#contact-form', document, {
        FormData: class {
            forEach(fn) {
                Object.entries(values).forEach(([k, v]) => fn(v, k));
            }
        },
        fetch: async (url, request) => {
            posts++;
            assert.equal(url, '/');
            assert.equal(request.method, 'POST');
            assert.equal(request.body.get('email'), values.email);
            assert.equal(request.body.get('message'), values.message);
            return { ok: success, text: async () => 'Accepted' };
        }
    });
    const send = () => form.onsubmit({ preventDefault() {} });
    await send();
    assert.equal(posts, 0);
    field.value = 'Test';
    values.company = 'bot';
    await send();
    assert.equal(posts, 0);
    values.company = '';
    const pending = send();
    assert(fieldset.disabled);
    await send();
    await pending;
    assert.equal(posts, 1);
    assert(!form.cleared);
    assert(!fieldset.disabled);
    assert.match(status.textContent, /Try again/);
    success = true;
    await send();
    assert(form.cleared && form.hidden);
    assert.match(status.textContent, /submitted/);
});
