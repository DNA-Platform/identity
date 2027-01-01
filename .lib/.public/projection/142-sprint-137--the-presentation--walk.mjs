import { createRequire } from 'node:module';

const puppeteer = createRequire(new URL('../../../reference/2.4.8-on-tests~reader.mjs', import.meta.url))('puppeteer');

const device = process.argv[2] ?? 'desktop';
const sizes = { desktop: [1536, 864], tablet: [820, 1180], phone: [390, 844] };
const touch = device !== 'desktop';
const wait = ms => new Promise(done => setTimeout(done, ms));
const browser = await puppeteer.launch({ headless: true, protocolTimeout: 20000, args: ['--force-device-scale-factor=1'] });
const page = await browser.newPage();
const errors = [];
page.on('console', message => { if (message.type() === 'error' && !message.text().includes('404')) errors.push(message.text()); });
page.on('pageerror', error => errors.push(`pageerror ${error.message}`));
await page.setViewport({ width: sizes[device][0], height: sizes[device][1], deviceScaleFactor: 1, isMobile: touch, hasTouch: touch });
await page.goto(`http://localhost:5173/inexplicable-phenomena/design/1.1-books~content.html?frame&device=${device}`, { waitUntil: 'networkidle0', timeout: 60000 });
await wait(1500);

let checks = 0;
const failures = [];
const stalls = [];
const check = (name, held, detail = '') => {
    checks += 1;
    if (!held) failures.push(`${name}${detail === '' ? '' : `: ${detail}`}`);
    for (const text of errors.splice(0)) failures.push(`${name}: the page reported an error: ${text}`);
};
const same = (one, other) => JSON.stringify(one) === JSON.stringify(other);

await page.evaluate(() => {
    window.walk = {
        one: at => design.abstractions[at],
        rect: element => {
            const { left, top, width, height } = element.getBoundingClientRect();
            return [Math.round(left), Math.round(top + scrollY), Math.round(width), Math.round(height)];
        },
        state: at => {
            const one = design.abstractions[at];
            const { pre, room, plate } = one.frame;
            const stack = one.slide.querySelector('.pd-live-stack');
            const block = one.slide.querySelector('.pd-live-words');
            const rest = one.slide.querySelector('.pd-live-rest');
            return {
                path: one.path(),
                plate: walk.rect(plate),
                head: plate.querySelector('.pd-live-head').textContent,
                size: parseFloat(pre.style.fontSize),
                fits: pre.offsetWidth <= room.clientWidth && (!one.slide.closest('.pd-presentation').matches('.pa-collapsed') || pre.offsetHeight <= room.clientHeight),
                inside: pre.getBoundingClientRect().right <= plate.getBoundingClientRect().right + 1,
                keys: [...new Set([...pre.querySelectorAll('a[data-key]')].map(each => each.dataset.key))],
                rows: pre.querySelectorAll('.pd-row').length,
                more: [...pre.querySelectorAll('a[data-more]')].map(each => each.dataset.more),
                lines: pre.textContent.split('\n').length,
                defining: stack.matches('.pa-defining'),
                name: block.querySelector('.pd-live-name')?.textContent ?? null,
                lead: block.querySelector('.pd-live-lead')?.textContent.length ?? 0,
                words: getComputedStyle(block).visibility,
                paragraphs: getComputedStyle(rest).visibility,
                pills: [...block.querySelectorAll('.pd-pill, .pd-ledger-row, .pd-ledger-kind')].map(each => each.dataset.key),
                references: [...block.querySelectorAll('.pd-reference')].map(each => each.dataset.go ?? each.href),
                focused: document.activeElement?.textContent ?? null,
                high: document.documentElement.scrollHeight,
                wide: document.documentElement.scrollWidth,
                current: one.slide.matches('.pa-current'),
            };
        },
        point: (at, selector, nth = 0) => {
            const found = [...design.abstractions[at].slide.querySelectorAll(selector)].filter(each => getComputedStyle(each).visibility !== 'hidden')[nth];
            if (found === undefined) return null;
            found.scrollIntoView({ block: 'center' });
            const { left, top, width, height } = found.getClientRects()[0];
            return [left + Math.min(width / 2, 12), top + height / 2];
        },
        still: () => new Promise(done => {
            let last = scrollY;
            let same = 0;
            let tries = 0;
            const tick = () => {
                tries += 1;
                same = scrollY === last ? same + 1 : 0;
                last = scrollY;
                if (same >= 4 || tries > 200) done(tries);
                else setTimeout(tick, 50);
            };
            setTimeout(tick, 50);
        }),
        lit: at => [...design.abstractions[at].slide.querySelectorAll('.pa-lit')].map(each => `${each.closest('.pd-live') === null ? 'words' : 'figure'} ${each.dataset.key}`),
    };
    design.side('abstraction');
});
await wait(700);

const state = at => page.evaluate(at => walk.state(at), at);
const still = () => touch ? page.evaluate(() => walk.still()) : undefined;
const press = async (at, selector, nth = 0) => {
    await still();
    const point = await page.evaluate((at, selector, nth) => walk.point(at, selector, nth), at, selector, nth);
    if (point === null) return false;
    await still();
    for (let attempt = 0; ; attempt += 1) {
        try {
            if (touch) await page.touchscreen.tap(point[0], point[1]);
            else await page.mouse.click(point[0], point[1]);
            break;
        } catch (error) {
            const from = Date.now();
            const alive = await page.evaluate(() => 1).then(() => `answers in ${Date.now() - from} ms`, failed => `does not answer: ${failed.message.slice(0, 60)}`);
            stalls.push(`the press at slide ${at} on ${selector} did not return (${error.message.slice(0, 40)}); the page ${alive}`);
            console.error(stalls.at(-1));
            if (attempt === 2) throw error;
            if (touch) await page.touchscreen.touchEnd().catch(() => {});
            await wait(500);
        }
    }
    await wait(260);
    await still();
    return true;
};
const count = await page.evaluate(() => design.abstractions.length);
const scale = await page.evaluate(() => abstraction.sizes);
const heights = [];
const views = {};
const report = [];

for (let at = Number(process.argv[3] ?? 0); at < count; at += 1) {
    await page.evaluate(at => design.sections.go(design.abstractions[at].slide.parentElement), at);
    await wait(450);
    await still();
    const rest = await state(at);
    const name = await page.evaluate(at => design.abstractions[at].name, at);
    console.error(`${new Date().toISOString().slice(11, 19)} ${name}`);
    const folded = await page.evaluate(at => design.abstractions[at].slide.closest('.pd-presentation').matches('.pa-collapsed'), at);
    heights.push(rest.high);
    check(`${name}, at rest: it is the open slide`, rest.current);
    check(`${name}, at rest: no class is open`, rest.path.length === 0 && !rest.defining && rest.words === 'hidden' && rest.paragraphs === 'visible');
    check(`${name}, at rest: the size is one of the scale`, (folded ? scale.slide : scale.page).includes(rest.size), `${rest.size}`);
    check(`${name}, at rest: the figure fits its plate`, rest.fits && rest.inside);
    check(`${name}, at rest: nothing is wider than the page`, rest.wide <= sizes[device][0], `${rest.wide}`);
    const targets = rest.rows > 0 ? Array.from({ length: rest.rows }, (_, row) => [`.pd-live .pd-row[data-row="${row}"]`, null]) : rest.keys.map(key => [`.pd-live a[data-key="${key}"]`, key]);
    let grown = rest.high;
    for (const [selector, key] of targets) {
        const said = key ?? selector;
        check(`${name} › ${said}: it can be pressed`, await press(at, selector));
        const open = await state(at);
        check(`${name} › ${said}: the path is that class alone`, open.path.length === 1 && (key === null || open.path[0] === key), open.path.join(' › '));
        check(`${name} › ${said}: the figure keeps its place and its size`, same(open.plate, rest.plate), `${rest.plate} then ${open.plate}`);
        check(`${name} › ${said}: the figure fits its plate, in a size of the scale`, open.fits && open.inside && (folded ? scale.slide : scale.page).includes(open.size), `${open.size}`);
        check(`${name} › ${said}: the words are about it`, open.defining && open.words === 'visible' && open.paragraphs === 'hidden' && open.name !== null && open.lead > open.name.length, `${open.name}, ${open.lead} characters`);
        check(`${name} › ${said}: the head ends with it, or is the figure's own name`, open.head.includes(open.path[0]) || !open.head.includes('›'), open.head);
        check(`${name} › ${said}: the page is no wider`, open.wide <= sizes[device][0], `${open.wide}`);
        if (folded) check(`${name} › ${said}: the page keeps its height`, open.high === rest.high, `${rest.high} then ${open.high}`);
        grown = Math.max(grown, open.high);
        if (open.rows === 0 && open.lines !== rest.lines) views[open.size] = [...(views[open.size] ?? []), open.path[0]];
        for (const more of open.more) {
            const before = await page.evaluate(at => design.abstractions[at].frame.pre.textContent, at);
            const spot = await page.evaluate((at, more) => walk.point(at, `.pd-live a[data-more="${more}"]`), at, more);
            await press(at, `.pd-live a[data-more="${more}"]`);
            const after = await page.evaluate(at => design.abstractions[at].frame.pre.textContent, at);
            const turned = await state(at);
            const again = await page.evaluate((at, more) => walk.point(at, `.pd-live a[data-more="${more}"]`), at, more);
            check(`${name} › ${said}, more ${more}: the next ones are shown`, before !== after);
            check(`${name} › ${said}, more ${more}: the figure keeps its place and its size`, same(turned.plate, rest.plate));
            check(`${name} › ${said}, more ${more}: the characters keep their size`, turned.size === open.size, `${open.size} then ${turned.size}`);
            check(`${name} › ${said}, more ${more}: the count stays under the pointer`, again !== null && spot !== null && Math.abs(again[0] - spot[0]) < 1 && Math.abs(again[1] - spot[1]) < 1, `${spot} then ${again}`);
            check(`${name} › ${said}, more ${more}: the path and the words do not change`, same(turned.path, open.path) && turned.name === open.name);
        }
        if (targets.indexOf(targets.find(each => each[1] === key && each[0] === selector)) === 0 && open.pills.length > 0) {
            const pill = open.pills[0];
            await press(at, `.pd-live-words [data-key="${pill}"]`);
            const deeper = await state(at);
            check(`${name} › ${said} › ${pill}: a name in the words goes on to that class`, deeper.path.at(-1) === pill && deeper.name === pill, deeper.path.join(' › '));
            check(`${name} › ${said} › ${pill}: the figure keeps its place and its size`, same(deeper.plate, rest.plate));
            await press(at, '.pd-live-words .pd-live-back');
            const back = await state(at);
            check(`${name} › ${said} › ${pill}: the arrow in the words goes back one class`, same(back.path, deeper.path.slice(0, -1)), back.path.join(' › '));
            if (back.path.length === 0) await press(at, selector);
        }
        await page.keyboard.press('Escape');
        await wait(200);
        const closed = await state(at);
        check(`${name} › ${said}: Escape returns to the figure`, closed.path.length === 0 && closed.words === 'hidden' && closed.paragraphs === 'visible' && same(closed.plate, rest.plate), closed.path.join(' › '));
        check(`${name} › ${said}: the figure at rest is as it was`, closed.lines === rest.lines && same(closed.keys, rest.keys) && closed.size === rest.size);
    }
    report.push(`${name.padEnd(18)} ${String(rest.size).padStart(4)}px  ${String(targets.length).padStart(2)} to press  ${rest.high} high at rest, ${grown} at most`);
}

if (!touch) {
    const at = 3;
    await page.evaluate(at => design.sections.go(design.abstractions[at].slide.parentElement), at);
    await wait(450);
    const figure = await page.evaluate(at => walk.point(at, '.pd-live a[data-key="Chapter"]'), at);
    await page.mouse.move(figure[0], figure[1], { steps: 3 });
    await wait(150);
    const fromFigure = await page.evaluate(at => walk.lit(at), at);
    check('Writing: the pointer on Chapter in the figure marks Chapter in the words', fromFigure.includes('words Chapter') && fromFigure.every(each => each.endsWith(' Chapter')), fromFigure.join(', '));
    const word = await page.evaluate(at => walk.point(at, '.pd-live-rest .pd-code[data-key="Section"]'), at);
    await page.mouse.move(word[0], word[1], { steps: 3 });
    await wait(150);
    const fromWords = await page.evaluate(at => walk.lit(at), at);
    check('Writing: the pointer on Section in the words lights Section in the figure', fromWords.includes('figure Section') && fromWords.every(each => each.endsWith(' Section')), fromWords.join(', '));
    await page.mouse.move(5, 5);
    await wait(150);
    check('Writing: with the pointer away, nothing is lit', (await page.evaluate(at => walk.lit(at), at)).length === 0);

    await page.evaluate(at => { design.abstractions[at].frame.pre.querySelector('a[data-key="Chapter"]').focus(); }, at);
    await page.keyboard.press('Enter');
    await wait(260);
    const keyed = await state(at);
    check('Writing: Enter on Chapter opens Chapter, and the focus is on it', keyed.path.join() === 'Chapter' && keyed.focused?.trim() === 'Chapter', `${keyed.path} ${keyed.focused}`);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await wait(260);
    const tabbed = await state(at);
    check('Writing › Chapter: Tab and Enter go on to the next class in the view', tabbed.path.length === 2 && tabbed.path[0] === 'Chapter', tabbed.path.join(' › '));
    check('Writing › Chapter › next: the head is the whole path', tabbed.head.replace(/\s+/gu, ' ').includes(`Writing › Chapter › ${tabbed.path[1]}`), tabbed.head);
    await press(at, '.pd-live-head a[data-step="0"]');
    const stepped = await state(at);
    check('Writing › Chapter › next: Chapter in the head goes back to Chapter', stepped.path.join() === 'Chapter', stepped.path.join(' › '));
    await press(at, '.pd-live-words button.pd-reference');
    await wait(500);
    const left = await state(at);
    const arrived = await state(4);
    check('Writing › Chapter: the reference goes to the slide Chapter, and Writing is at rest again', arrived.current && !left.current && left.path.length === 0, `${arrived.current} ${left.current} ${left.path}`);
    await page.goBack();
    await wait(600);
    check('the back arrow of the browser returns to the slide Writing', (await state(at)).current);
}

await page.evaluate(() => design.side('design'));
await wait(500);
const design = await page.evaluate(async () => {
    const side = document.querySelector('.pd-presentation[data-side="design"]');
    const slides = [...side.querySelectorAll('.pd-slide')];
    const names = [];
    for (const slide of slides) {
        design.sections.go(slide.closest('.pd-section'));
        await new Promise(done => setTimeout(done, 220));
        names.push(design.sections.named(slide.closest('.pd-section')));
    }
    return { names, first: side.querySelector('.pd-section')?.dataset.place, high: document.documentElement.scrollHeight };
});
check('the Design side begins with the Introduction', design.names[0] === 'Introduction' && design.first === 'design/introduction', `${design.names[0]} ${design.first}`);
check('the Design side has thirteen slides', design.names.length === 13, `${design.names.length}: ${design.names.join(', ')}`);
if (device === 'desktop') check('every Abstraction slide has one height of page', new Set(heights).size === 1, [...new Set(heights)].join(', '));

if (device === 'desktop') {
    await page.evaluate(() => {
        const holder = document.querySelector('.pd-illustrator > .pd-illustrations');
        const listing = holder.querySelector(':scope > .pd-listing:not(.pd-viewer)');
        const viewer = holder.querySelector(':scope > .pd-viewer');
        const plates = listing.querySelector('.pd-plates');
        const tabs = [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')];
        const shown = element => getComputedStyle(element).display !== 'none' && getComputedStyle(element).visibility !== 'hidden';
        const middle = element => {
            const { left, top, width, height } = element.getBoundingClientRect();
            return [left + width / 2, top + height / 2];
        };
        window.illustrator = {
            state: () => ({
                side: design.side(),
                tab: tabs.filter(one => one.getAttribute('aria-pressed') === 'true').map(one => one.textContent.trim().replace(/^\W+/u, '')).join(','),
                viewer: shown(viewer),
                listing: shown(listing),
                scroll: Math.round(plates.scrollTop),
                marked: listing.querySelectorAll('.pd-plate.pa-current').length,
                slide: design.sections.current?.querySelector?.(':scope > .pd-slide .pd-plate')?.getAttribute('data-drawing') ?? null,
                plates: [...listing.querySelectorAll('.pd-plate')].filter(one => one.getClientRects().length > 0).map(one => one.getAttribute('data-drawing')),
            }),
            tab: name => middle(tabs.find(one => one.textContent.includes(name))),
            plate: () => {
                const room = plates.getBoundingClientRect();
                for (const one of listing.querySelectorAll('.pd-plate')) {
                    if (one.getClientRects().length === 0) continue;
                    const { left, top, width } = one.getBoundingClientRect();
                    if (top + 12 > room.top && top + 48 < room.bottom) return { name: one.getAttribute('data-drawing'), point: [left + width / 2, top + 30] };
                }
                return null;
            },
            scroll: top => { plates.scrollTop = top; },
        };
    });
    const seen = () => page.evaluate(() => illustrator.state());
    const click = async point => {
        await page.mouse.click(point[0], point[1]);
        await wait(700);
    };
    const first = await seen();
    check('the Illustrator opens on design.html, with the three device views', first.side === 'design' && first.tab === 'design.html' && first.viewer && !first.listing, JSON.stringify(first));
    await page.evaluate(() => design.side('abstraction'));
    await wait(700);
    const other = await seen();
    check('a change of side does not change the Illustrator', other.side === 'abstraction' && other.tab === 'design.html' && other.viewer && !other.listing, JSON.stringify(other));
    await click(await page.evaluate(() => illustrator.tab('abstraction')));
    const listed = await seen();
    check('a tab of the Illustrator changes the Illustrator alone', listed.tab === 'abstraction.txt' && listed.listing && !listed.viewer && listed.side === 'abstraction' && listed.slide === other.slide, JSON.stringify(listed));
    check('the Illustrator keeps six abstractions', same(listed.plates, ['Regions', 'Book', 'Writing', 'Annotation', 'Navigator', 'Illustrator']), listed.plates.join(', '));
    await page.evaluate(() => illustrator.scroll(300));
    await wait(200);
    for (let at = 0; at < count; at += 1) {
        await page.evaluate(at => design.sections.go(design.abstractions[at].slide.parentElement), at);
        await wait(200);
    }
    await wait(500);
    const turned = await seen();
    check('no slide of the Presentation scrolls the Illustrator or marks anything in it', turned.scroll === 300 && turned.tab === 'abstraction.txt' && turned.marked === 0, JSON.stringify(turned));
    await page.evaluate(() => design.side('design'));
    await wait(700);
    const back = await seen();
    check('the Illustrator keeps its abstractions in view while the Page shows the Design side', back.side === 'design' && back.tab === 'abstraction.txt' && back.listing && back.scroll === 300, JSON.stringify(back));
    const plate = await page.evaluate(() => illustrator.plate());
    check('an abstraction is in view in the Illustrator', plate !== null);
    if (plate !== null) {
        await click(plate.point);
        const gone = await seen();
        check('a click on an abstraction in the Illustrator shows its slide, and the Illustrator stays', gone.side === 'abstraction' && gone.slide === plate.name && gone.scroll === 300 && gone.tab === 'abstraction.txt', `${plate.name}: ${JSON.stringify(gone)}`);
        await click(await page.evaluate(() => illustrator.tab('design')));
        const viewed = await seen();
        check('the tab design.html shows the device views again, and the Page stays', viewed.viewer && !viewed.listing && viewed.side === 'abstraction' && viewed.slide === plate.name, JSON.stringify(viewed));
    }
}

if (await page.evaluate(() => document.querySelector('.pd-presentation.pa-standing') !== null)) {
    const stood = await page.evaluate(async folded => {
        const pause = ms => new Promise(done => setTimeout(done, ms));
        const frames = () => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
        const top = one => Math.round(one.getBoundingClientRect().top + scrollY);
        const shown = one => one.getClientRects().length > 0 && getComputedStyle(one).visibility !== 'hidden';
        const said = one => one.textContent.trim().replace(/\s+/gu, ' ');
        const out = { folded, design: [], sections: [], once: [], heights: { design: [], abstraction: [] } };
        const was = design.side();
        for (const side of ['design', 'abstraction']) {
            design.side(side);
            await frames();
            await pause(250);
            const root = document.querySelector(`.pd-presentation[data-side="${side}"]`);
            if (!folded) {
                if (side === 'abstraction') for (const group of root.querySelectorAll(':scope > .pd-section')) out.once.push([group.dataset.place, [...group.querySelectorAll('.pd-standing')].filter(shown).length]);
                continue;
            }
            const groups = new Map();
            for (const slide of root.querySelectorAll('.pd-slide')) {
                design.sections.go(slide.parentElement);
                await frames();
                await pause(100);
                out.heights[side].push(document.documentElement.scrollHeight);
                if (side === 'design') {
                    const caption = said(slide.querySelector(':scope > .pd-slide-words'));
                    const marked = [...root.querySelectorAll('.pd-passage.pa-current')].filter(shown).map(said).filter(text => text !== '');
                    out.design.push({ place: slide.parentElement.dataset.place, caption, marked, text: [...root.querySelectorAll('.pd-group-words')].map(one => `${shown(one) ? '' : 'hidden '}${top(one)}+${one.offsetHeight}`).join(' ') });
                    continue;
                }
                let group = slide.parentElement;
                while (group.parentElement !== root) group = group.parentElement;
                const stand = slide.querySelector('.pd-standing');
                const list = groups.get(group.dataset.place) ?? [];
                groups.set(group.dataset.place, list);
                list.push(stand === null ? 'none' : `${top(stand)}+${stand.offsetHeight} ${said(stand).slice(0, 40)}`);
            }
            if (side === 'abstraction') out.sections = [...groups];
        }
        design.side(was);
        await frames();
        return out;
    }, device !== 'phone');
    if (stood.folded) {
        check('with the writing that stays, the Design page has one height on every slide', new Set(stood.heights.design).size === 1, [...new Set(stood.heights.design)].join(', '));
        check('with the writing that stays, the Abstraction page has one height on every slide', new Set(stood.heights.abstraction).size === 1, [...new Set(stood.heights.abstraction)].join(', '));
        check('the text of Design is whole and at one place on every Design slide', new Set(stood.design.map(one => one.text)).size === 1 && !stood.design[0].text.includes('hidden'), [...new Set(stood.design.map(one => one.text))].join(' | '));
        for (const one of stood.design) if (one.place !== 'design/introduction') check(`${one.place}: the caption is the sentence of the open slide, and the text marks it`, one.marked.length === 1 && one.caption.includes(one.marked[0]), `${one.caption} / ${one.marked.join(' | ')}`);
        for (const [place, list] of stood.sections) check(`${place}: its first paragraph is at one place on each of its ${list.length} slides`, new Set(list).size === 1 && list[0] !== 'none', [...new Set(list)].join(' | '));
    } else for (const [place, shown] of stood.once) check(`${place}: down the page its first paragraph is written once`, shown <= 1, String(shown));
}

console.log(report.join('\n'));
console.log(`the page at rest: ${[...new Set(heights)].join(', then ')} high`);
console.log(`the views of a class by size: ${Object.entries(views).map(([size, all]) => `${size}px ${all.length}${Number(size) < 18 ? ` (${[...new Set(all)].join(', ')})` : ''}`).join('; ')}`);
if (stalls.length > 0) console.log(`presses that did not return at first: ${stalls.length}\n  ${stalls.join('\n  ')}`);
console.log(failures.length === 0 ? `${device}: ${checks} checks, all kept` : `${device}: ${failures.length} of ${checks} checks MISSED\n  ${failures.join('\n  ')}`);
await browser.close();
process.exit(failures.length === 0 ? 0 : 1);
