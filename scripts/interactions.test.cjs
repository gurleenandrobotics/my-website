// Run after the Astro build. Small DOM substitutes isolate the compiled event handlers.
const fs = require('node:fs');
const read = (path) => fs.readFileSync(path, 'utf8');
const assert = require('node:assert/strict'),
    home = read('dist/index.html');
const script = [...home.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].find((m) => m[1].includes('project-print'))[1];
let Card;
require('vm').runInNewContext(script, { HTMLElement: class {}, customElements: { define: (n, t) => (Card = t) } });
let card = new Card(),
    back = {},
    front = {},
    button = {
        focus() {},
        setAttribute(k, v) {
            this[k] = v;
        },
        getAttribute(k) {
            return this[k];
        }
    };
Object.assign(card, {
    matches: () => false,
    contains: () => false,
    querySelector: (s) => ({ button, figure: front, '.back': back })[s],
    addEventListener(k, v) {
        this[k] = v;
    }
});
card.connectedCallback();
function state(open) {
    assert.equal(button['aria-expanded'], String(open));
    assert.equal(back.inert, !open);
    assert.equal(front.inert, open);
}
state(false);
card.onpointerenter({ pointerType: 'touch' });
state(false);
button.onclick();
state(true);
button.onclick();
state(false);
card.onpointerenter({ pointerType: 'mouse' });
state(true);
card.onpointerleave({ pointerType: 'mouse' });
state(false);
button.onclick();
card.focusout({ relatedTarget: null });
state(false);
button.onclick();
card.onkeydown({ key: 'Escape' });
state(false);
console.log('card state checks passed');
function page(html, pattern, document) {
    const source = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].find((m) => m[1].includes(pattern))[1];
    document.addEventListener = (type, fn) => {
        if (type === 'astro:page-load') fn();
    };
    require('vm').runInNewContext(source, {
        document,
        ResizeObserver: class {
            observe() {}
        }
    });
}
for (const width of [360, 390, 768, 1440]) {
    const prev = {},
        next = {},
        controls = { querySelector: (q) => (q.includes('-1') ? prev : next) };
    const step = Math.min(336, Math.max(240, width * 0.72)),
        rail = {
            focus() {},
            scrollLeft: 0,
            scrollWidth: step * 8 + 16,
            clientWidth: Math.min(width - (width < 768 ? 32 : 64), 1024),
            querySelector: () => ({ offsetWidth: step }),
            addEventListener(k, v) {
                this[k] = v;
            },
            setPointerCapture() {},
            classList: { add() {}, remove() {} },
            scrollBy({ left }) {
                this.scrollLeft += left;
                this.onscroll();
            }
        };
    page(read('dist/timeline/index.html'), '#years', { querySelector: (q) => (q === '#years' ? rail : controls) });
    assert(prev.disabled);
    next.onclick();
    assert.equal(rail.scrollLeft, step);
    prev.onclick();
    assert.equal(rail.scrollLeft, 0);
    for (const key of ['ArrowRight', 'ArrowLeft', 'End', 'Home']) {
        rail.onkeydown({ key, preventDefault() {} });
        rail.onscroll();
        if (key === 'End') assert(next.disabled);
    }
    rail.onpointerdown({ pointerType: 'mouse', button: 0, clientX: 120 });
    rail.onpointermove({ buttons: 1, clientX: 20 });
    rail.onpointerup();
    assert.equal(rail.scrollLeft, 100);
    let suppressed = false;
    rail.click({
        detail: 1,
        preventDefault() {
            suppressed = true;
        }
    });
    assert(suppressed);
    rail.onpointerdown({ pointerType: 'touch', clientX: 100 });
    rail.onpointermove({ buttons: 1, clientX: 0 });
    assert.equal(rail.scrollLeft, 100);
    console.log('Timeline state passed', width);
}
const output = {},
    form = { querySelector: () => output, querySelectorAll: () => [{ valueAsNumber: 20 }, { valueAsNumber: 70 }] };
page(read('dist/projects/project-1/index.html'), '#feedback', { querySelector: (q) => (q === '#feedback' ? form : { setAttribute() {} }) });
assert(output.value.endsWith('-50'));
const input = { value: 'jalapeno' },
    count = {},
    rows = [
        { textContent: 'Nuggets', dataset: { terms: 'Jalapeño' } },
        { textContent: 'Piano', dataset: { terms: 'ESP32' } }
    ];
page(read('dist/search/index.html'), '#results', { querySelector: (q) => (q === '#query' ? input : count), querySelectorAll: () => rows });
assert(!rows[0].hidden && rows[1].hidden);
input.value = 'esp32 piano';
input.oninput();
assert(!rows[1].hidden && rows[0].hidden);
console.log('Diagram and search passed');

const vm = require('node:vm');
const inline = (pattern) => [...home.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].find((match) => match[1].includes(pattern))[1];
{
    const events = {},
        dialog = {
            querySelector() {
                return this;
            },
            querySelectorAll() {
                return [];
            },
            replaceChildren(image) {
                this.image = image;
            },
            showModal() {
                this.open = true;
            }
        };
    class Element {
        constructor(href) {
            this.href = href;
        }
        querySelector() {
            return { alt: 'Photo ' + this.href };
        }
        closest() {
            return this;
        }
    }
    const links = [new Element('first'), new Element('second')];
    const document = { addEventListener: (k, v) => (events[k] = v), querySelector: () => dialog, querySelectorAll: () => links };
    vm.runInNewContext(inline('data-enlarge'), { document, Element, Image: class {} });
    events.click({ target: links[0], preventDefault() {} });
    assert(dialog.open);
    assert.equal(dialog.image.src, 'first');
    for (const key of ['ArrowRight', 'ArrowLeft']) {
        dialog.onkeydown({ key, preventDefault() {} });
        assert.equal(dialog.image.src, key === 'ArrowRight' ? 'second' : 'first');
    }
    console.log('Lightbox arrow checks passed');
}
{
    const events = {},
        location = {
            assign(url) {
                this.url = url;
            }
        };
    const document = { addEventListener: (k, v) => (events[k] = v), querySelector: () => null };
    vm.runInNewContext(inline('#query'), { document, location });
    for (const modifier of ['ctrlKey', 'metaKey']) {
        location.url = null;
        events.keydown({ [modifier]: true, key: 'k', preventDefault() {} });
        assert.equal(location.url, '/search/?focus=1');
    }
    console.log('Search keyboard checks passed');
}
{
    const html = read('dist/lab/index.html');
    const file = html.match(/src="(\/_astro\/lab[^"]+\.js)"/)[1];
    const demos = [...html.matchAll(/<section id="(\w+)" data-demo([\s\S]*?)<\/section>/g)].map(([, id, body]) => {
        const inputs = [...body.matchAll(/<input[^>]+min="([^"]+)" max="([^"]+)" value="([^"]+)"/g)].map(([, min, max, value]) => ({
            min,
            max,
            valueAsNumber: +value,
            parentElement: { querySelector: () => ({}) }
        }));
        assert(inputs.length, id);
        const form = { querySelectorAll: () => inputs },
            out = {},
            svg = {
                nodes: [],
                append(n) {
                    this.nodes.push(n);
                },
                replaceChildren() {
                    this.nodes = [];
                },
                setAttribute() {}
            };
        return { id, inputs, form, out, svg, querySelector: (k) => (k === 'form' ? form : k === 'svg' ? svg : out) };
    });
    assert.equal(demos.length, 8);
    vm.runInNewContext(read('dist' + file), {
        document: {
            addEventListener: (k, v) => v(),
            querySelectorAll: () => demos,
            createElementNS: () => ({
                setAttribute(k, v) {
                    this[k] = v;
                }
            })
        }
    });
    for (const demo of demos) {
        const states = [];
        for (const limit of ['min', 'max']) {
            for (const item of demo.inputs) item.valueAsNumber = Number(item[limit]);
            demo.form.oninput();
            assert(demo.svg.nodes.length && demo.out.textContent, demo.id);
            states.push(JSON.stringify([demo.svg.nodes, demo.out.textContent]));
            assert(!/NaN|undefined|Infinity/.test(states.at(-1)), demo.id);
        }
        assert.notEqual(...states);
    }
    console.log('Eight compiled experiment controls rendered distinct numeric traces');
}
