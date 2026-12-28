import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';

const puppeteer = createRequire(new URL('../../../reference/2.4.8-on-tests~reader.mjs', import.meta.url))('puppeteer');
const browser = await puppeteer.launch({ headless: true, defaultViewport: { width: 1536, height: 864 } });
const rest = time => new Promise(done => setTimeout(done, time));
const here = `${tmpdir().replace(/\\/gu, '/')}/the-presentation-audit/`;
mkdirSync(here, { recursive: true });
const found = [];
const good = [];
const say = (fine, what) => (fine ? good : found).push(what);
const clear = page => page.evaluate(() => { for (const key of Object.keys(localStorage)) if (key.startsWith('Books content') || key === 'books-content-answers') localStorage.removeItem(key); });
const state = page => page.evaluate(() => {
    const shown = document.querySelector('.pd-presentation:not(.pa-away)');
    const head = shown.querySelector('.pd-presentation-head');
    const slide = shown.querySelector('.pd-slide.pa-current');
    const figure = slide?.querySelector(':scope > .pd-figure')?.getBoundingClientRect();
    const boxes = [...head.children].filter(one => getComputedStyle(one).display !== 'none').map(one => one.getBoundingClientRect());
    const over = boxes.some((one, at) => boxes.slice(at + 1).some(other => one.right > other.left + 0.5 && other.right > one.left + 0.5));
    const cut = [...head.children].some(one => one.scrollWidth > one.clientWidth + 1 && getComputedStyle(one).display !== 'none');
    const words = shown.querySelector('.pd-group-words.pa-current .pd-passages, .pd-slide.pa-current > .pd-slide-words');
    const root = document.documentElement;
    const wide = [...shown.querySelectorAll('*')].filter(one => getComputedStyle(one).visibility !== 'hidden' && one.getBoundingClientRect().width > 0 && one.getBoundingClientRect().right > root.clientWidth + 1 && one.closest('.pd-interactives, .pd-tip') === null).length;
    const tab = [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.matches('.pa-current, .pa-open, [aria-selected="true"], [aria-pressed="true"]'))?.textContent.trim() ?? '';
    return { hash: location.hash, side: shown.dataset.side, name: head.querySelector('.pd-presentation-title')?.textContent ?? '', over, cut, figure: figure === undefined ? 0 : Math.round(figure.height), words: words === null ? 0 : Math.round(words.getBoundingClientRect().height), text: words === null ? '' : words.textContent.trim().length, page: root.scrollHeight, across: root.scrollWidth - root.clientWidth, wide, device: design.device(), lit: slide?.querySelectorAll('.pd-slide-frame .pa-lit').length ?? 0, underlined: shown.querySelectorAll('.pd-passage.pa-current').length, tab };
});
const marks = page => page.evaluate(() => document.querySelectorAll('.pd-presentation:not(.pa-away) .pd-presentation-pager .pd-presentation-mark').length);
const press = (page, selector, at = 0) => page.evaluate((where, index) => { const one = document.querySelectorAll(where)[index]; if (one === undefined) return false; one.click(); return true; }, selector, at);
const meaning = (page, device) => page.evaluate(async where => {
    const pause = time => new Promise(done => setTimeout(done, time));
    design.sections.go(design.sections.find('abstraction/the-chapter-and-its-types') ?? design.sections.find('abstraction/chapter'));
    await pause(400);
    const slide = where === 'phone' ? design.sections.current.querySelector('.pd-slide') : document.querySelector('.pd-presentation[data-side="abstraction"] .pd-slide.pa-current');
    const box = slide.querySelector('.pd-slide-box');
    if (box === null) return { none: true };
    const root = document.documentElement;
    const names = [...new Set([...slide.querySelectorAll('.pd-art a[href][title]')].map(one => `${one.getAttribute('href')} ${one.title}`))];
    const sizes = new Set();
    const pages = new Set();
    const clipped = [];
    const unlinked = [];
    sizes.add(Math.round(box.getBoundingClientRect().height));
    pages.add(root.scrollHeight);
    for (const name of names) {
        [...slide.querySelectorAll('.pd-art a[href][title]')].find(one => `${one.getAttribute('href')} ${one.title}` === name).click();
        const shown = box.querySelector('.pd-defined.pa-current');
        sizes.add(Math.round(box.getBoundingClientRect().height));
        pages.add(root.scrollHeight);
        if (shown === null) { clipped.push(`${name}: nothing shown`); continue; }
        if (shown.getBoundingClientRect().bottom > box.getBoundingClientRect().bottom + 1) clipped.push(shown.dataset.name);
        if (!(shown.querySelector('a.pd-defined-manual')?.getAttribute('href') ?? '').includes('/public-reference-manual/#')) unlinked.push(shown.dataset.name);
    }
    const last = box.querySelector('.pd-defined.pa-current');
    const lit = slide.querySelectorAll('.pd-art a.pa-defined').length;
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    const back = !box.classList.contains('pa-defining') && getComputedStyle(box.querySelector('.pd-paragraph:not(.pd-defined)')).visibility === 'visible';
    [...slide.querySelectorAll('.pd-art a[href][title]')][0].click();
    [...slide.querySelectorAll('.pd-art a[href][title]')][0].click();
    const twice = !box.classList.contains('pa-defining');
    [...slide.querySelectorAll('.pd-art a[href][title]')][0].click();
    box.querySelector('.pd-defined.pa-current .pd-defined-back').click();
    const arrow = !box.classList.contains('pa-defining');
    return { names: names.length, sizes: [...sizes], pages: [...pages], clipped, unlinked, lit, said: last?.textContent.trim().slice(0, 70), back, twice, arrow };
}, device);
const errors = [];
for (const [device, width, height] of [['desktop', 1536, 864], ['tablet', 820, 1180], ['phone', 390, 844]]) {
    const page = await browser.newPage();
    page.on('pageerror', error => errors.push(`${device}: ${error.message}`));
    await page.setViewport({ width, height });
    const address = `http://localhost:5173/inexplicable-phenomena/design/1.1-books~content.html?frame&device=${device}`;
    await page.goto(address, { waitUntil: 'networkidle0', timeout: 180000 });
    await clear(page);
    await page.goto(address, { waitUntil: 'networkidle0', timeout: 180000 });
    await rest(1300);
    const first = await state(page);
    say(first.device === device, `${device}: the figure opens on the ${first.device} option`);
    if (device === 'phone') {
        for (const side of ['design', 'abstraction']) {
            if (side === 'abstraction') { await page.evaluate(() => design.side('abstraction')); await rest(700); }
            const whole = await page.evaluate(() => {
                const shown = document.querySelector('.pd-presentation:not(.pa-away)');
                const root = document.documentElement;
                const seen = one => getComputedStyle(one).display !== 'none' && getComputedStyle(one).visibility !== 'hidden' && one.getBoundingClientRect().height > 0;
                const slides = [...shown.querySelectorAll('.pd-slide')];
                const unlit = shown.dataset.side !== 'design' ? [] : slides.slice(1).filter(slide => { const state = JSON.parse(slide.dataset.wire); return slide.querySelectorAll('.pd-slide-frame .pa-lit').length === 0; }).map(slide => slide.parentElement.dataset.place.split('/')[1]);
                const wide = [...shown.querySelectorAll('*')].filter(one => seen(one) && one.getBoundingClientRect().right > root.clientWidth + 1 && one.closest('.pd-interactives, .pd-tip') === null).length;
                return { slides: slides.length, headings: [...shown.querySelectorAll('.pd-heading')].filter(seen).length, figures: [...shown.querySelectorAll('.pd-slide > .pd-figure')].filter(seen).length, marks: [...shown.querySelectorAll('.pd-presentation-mark:not(.pd-mark-device)')].filter(seen).length, page: root.scrollHeight, across: root.scrollWidth - root.clientWidth, wide, unlit, wordless: slides.filter(slide => (slide.querySelector('.pd-slide-words')?.textContent.trim() ?? '') === '' && slide.closest('.pd-presentation').dataset.side === 'abstraction').length };
            });
            say(whole.figures === whole.slides && whole.marks === 0 && whole.across === 0 && whole.wide === 0, `phone ${side}: every section down the page, ${whole.headings} headings, ${whole.figures} figures of ${whole.slides}, ${whole.marks} marks, page ${whole.page}${whole.across > 0 ? `, ${whole.across} wider than the screen` : ''}${whole.wide > 0 ? `, ${whole.wide} parts past the screen` : ''}`);
            if (side === 'design') say(whole.unlit.length <= 2, `phone design: the Navigator's three slides are shown on a device that has a Navigator; nothing lit on ${whole.unlit.join(', ') || 'none'}`);
            if (whole.wordless > 0) say(false, `phone ${side}: ${whole.wordless} sections with no words`);
        }
        const meant = await meaning(page, 'phone');
        say(meant.none !== true && meant.sizes.length === 1 && meant.pages.length === 1 && meant.clipped.length === 0 && meant.unlinked.length === 0, `phone: ${meant.names} names on the Chapter abstraction, each with its meaning in the box: box ${meant.sizes?.join(', ')}, page ${meant.pages?.join(', ')}${meant.clipped?.length > 0 ? `, cut: ${meant.clipped.join(', ')}` : ''}${meant.unlinked?.length > 0 ? `, no link: ${meant.unlinked.join(', ')}` : ''}`);
        await page.evaluate(() => design.side('design'));
        await rest(500);
        await page.evaluate(() => design.sections.go(design.sections.find('design/margin')));
        await rest(700);
        const before = (await state(page)).hash;
        await press(page, '.pd-chapter-side:not(.pa-open)');
        await rest(700);
        say((await state(page)).side === 'abstraction', `phone: the name across from the title goes from ${before} to ${(await state(page)).hash}`);
        await page.goBack();
        await rest(500);
        say((await state(page)).hash === before, `phone: the browser's back arrow returns to ${before}`);
        const tabs = await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].map(one => { const box = one.getBoundingClientRect(); return `${one.textContent.trim()} ${Math.round(box.width)}${one.scrollWidth > one.clientWidth + 1 ? ' cut' : ''}`; }));
        say(!tabs.some(one => one.endsWith('cut')), `phone: the Illustrator's tabs: ${tabs.join(', ')}`);
        await page.screenshot({ path: `${here}phone-first.png` });
        await clear(page);
        await page.close();
        continue;
    }
    for (const side of ['design', 'abstraction']) {
        if (side === 'abstraction') { await page.evaluate(() => design.side('abstraction')); await rest(500); }
        const count = await marks(page);
        const pages = new Set();
        const figures = new Set();
        const troubles = [];
        const unlit = [];
        for (let at = 0; at < count; at += 1) {
            await press(page, '.pd-presentation:not(.pa-away) .pd-presentation-pager .pd-presentation-mark', at);
            await rest(180);
            const now = await state(page);
            pages.add(now.page);
            figures.add(now.figure);
            if (now.over) troubles.push(`${now.name}: the head's parts overlap`);
            if (now.cut) troubles.push(`${now.name}: a part of the head is cut`);
            if (now.across > 0) troubles.push(`${now.name}: the page is ${now.across} wider than the screen`);
            if (now.wide > 0) troubles.push(`${now.name}: ${now.wide} parts run past the screen`);
            if (now.text === 0) troubles.push(`${now.name}: no words`);
            if (side === 'design' && now.underlined < 1) troubles.push(`${now.name}: ${now.underlined} sentences underlined`);
            if (side === 'design' && at > 0 && now.lit === 0) unlit.push(now.name);
        }
        say(pages.size === 1, `${device} ${side}: ${count} slides, the page ${pages.size === 1 ? `keeps its size, ${[...pages][0]}` : `changes size: ${[...pages].join(', ')}`}; figure ${[...figures].join(', ')}`);
        for (const one of [...new Set(troubles)]) say(false, `${device} ${side}: ${one}`);
        if (unlit.length > 0) say(false, `${device} ${side}: nothing is lit in the figure on ${unlit.join(', ')}`);
        if (side === 'abstraction') {
            const fits = await page.evaluate(() => [...document.querySelectorAll('.pd-presentation[data-side="abstraction"] .pd-slide')].map(slide => {
                const plate = slide.querySelector(':scope > .pd-figure > .pd-plate');
                return { name: slide.parentElement.dataset.place.split('/')[1], over: plate.scrollHeight - plate.clientHeight, characters: parseFloat(getComputedStyle(plate.querySelector('.pd-art')).fontSize), scrolled: getComputedStyle(plate).overflowY };
            }));
            const small = fits.filter(one => one.characters < 11.99).map(one => `${one.name} ${one.characters}`);
            say(fits.every(one => one.over <= 1 && one.scrolled === 'hidden'), `${device} abstraction: all ${fits.length} figures fit the one size with nothing scrolled${fits.some(one => one.over > 1) ? `; too tall: ${fits.filter(one => one.over > 1).map(one => `${one.name} by ${one.over}`).join(', ')}` : ''}`);
            say(fits.every(one => one.characters >= 9), `${device} abstraction: the smallest characters are ${Math.min(...fits.map(one => one.characters))}; smaller than 12: ${small.join(', ') || 'none'}`);
            const meant = await meaning(page, device);
            say(meant.none !== true && meant.sizes.length === 1 && meant.pages.length === 1 && meant.clipped.length === 0 && meant.unlinked.length === 0 && meant.lit > 0, `${device}: ${meant.names} names on the Chapter abstraction, each with its meaning in the box and a link to the manual: box ${meant.sizes?.join(', ')}, page ${meant.pages?.join(', ')}${meant.clipped?.length > 0 ? `, cut: ${meant.clipped.join(', ')}` : ''}${meant.unlinked?.length > 0 ? `, no link: ${meant.unlinked.join(', ')}` : ''}`);
            say(meant.back === true && meant.twice === true && meant.arrow === true, `${device}: the paragraph comes back on Escape (${meant.back}), on a second click on the name (${meant.twice}) and on the arrow (${meant.arrow})`);
            await page.evaluate(() => [...document.querySelectorAll('.pd-presentation[data-side="abstraction"] .pd-slide.pa-current .pd-art a[href][title]')][0].click());
            await press(page, '.pd-presentation:not(.pa-away) .pd-presentation-pager .pd-presentation-mark', 0);
            await rest(200);
            say(await page.evaluate(() => document.querySelectorAll('.pd-slide-box.pa-defining').length === 0), `${device}: another slide brings every paragraph back`);
        }
        if (side === 'design') {
            const sizes = [];
            for (const one of ['desktop', 'tablet', 'phone']) {
                await press(page, `.pd-presentation:not(.pa-away) .pd-mark-${one}`);
                await rest(200);
                const now = await state(page);
                sizes.push(`${one} ${now.figure}/${now.page}${now.over ? ' overlap' : ''}`);
            }
            say(new Set(sizes.map(one => one.split(' ')[1])).size === 1, `${device} design: the three device options, figure/page: ${sizes.join(', ')}`);
            await press(page, `.pd-presentation:not(.pa-away) .pd-mark-${device}`);
        }
        await press(page, '.pd-presentation:not(.pa-away) .pd-presentation-expand');
        await rest(700);
        const whole = await page.evaluate(() => {
            const shown = document.querySelector('.pd-presentation:not(.pa-away)');
            const root = document.documentElement;
            const seen = one => getComputedStyle(one).display !== 'none' && one.getBoundingClientRect().height > 0;
            return { headings: [...shown.querySelectorAll('.pd-heading')].filter(seen).length, figures: [...shown.querySelectorAll('.pd-slide > .pd-figure')].filter(seen).length, page: root.scrollHeight, across: root.scrollWidth - root.clientWidth };
        });
        say(whole.across === 0 && whole.figures === count, `${device} ${side} with every section shown: ${whole.headings} headings, ${whole.figures} figures, page ${whole.page}${whole.across > 0 ? `, ${whole.across} wider than the screen` : ''}`);
        if (device === 'desktop') await page.screenshot({ path: `${here}${device}-${side}-every-section.png` });
        await press(page, '.pd-presentation:not(.pa-away) .pd-presentation-expand');
        await rest(500);
    }
    await page.evaluate(() => design.side('design'));
    await rest(400);
    await page.evaluate(() => design.sections.go(design.sections.find('design/margin')));
    await rest(300);
    const before = (await state(page)).hash;
    await press(page, '.pd-chapter-side:not(.pa-open)');
    await rest(500);
    const crossed = await state(page);
    say(crossed.side === 'abstraction' && crossed.tab.includes('abstraction'), `${device}: the name across from the title goes from ${before} to ${crossed.hash}, and the Illustrator's tab that is on is ${crossed.tab || 'none'}`);
    await page.goBack();
    await rest(400);
    say((await state(page)).hash === before, `${device}: the browser's back arrow returns to ${before}`);
    const tabs = await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].map(one => { const box = one.getBoundingClientRect(); return `${one.textContent.trim()} ${Math.round(box.width)}${one.scrollWidth > one.clientWidth + 1 ? ' cut' : ''}`; }));
    say(!tabs.some(one => one.endsWith('cut')), `${device}: the Illustrator's tabs: ${tabs.join(', ')}`);
    await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.textContent.includes('abstraction')).click());
    await rest(500);
    const tabbed = await page.evaluate(() => ({ side: document.querySelector('.pd-presentation:not(.pa-away)').dataset.side, across: document.querySelector('.pd-chapter-side.pa-open')?.textContent ?? '' }));
    say(tabbed.side === 'abstraction' && tabbed.across === 'Abstraction', `${device}: the abstraction tab shows the Abstraction side, and the name that is on across from the title is ${tabbed.across}`);
    const plate = await page.evaluate(() => { const marked = document.querySelector('.pd-illustrator .pd-plate.pa-current'); const all = [...document.querySelectorAll('.pd-illustrator .pd-plate')]; const other = all[2]; other?.click(); return { marked: marked !== null, count: all.length }; });
    await rest(500);
    say(plate.marked, `${device}: the abstraction of the open slide is marked in the Illustrator (${plate.count} there)`);
    say((await state(page)).hash !== '#abstraction/annotations', `${device}: a click on another abstraction in the Illustrator shows its slide: ${(await state(page)).hash}`);
    await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.textContent.includes('design')).click());
    await rest(500);
    const views = await page.evaluate(() => {
        window.opened = [];
        window.open = (...given) => { window.opened.push(given.join(' as ')); return null; };
        const all = [...document.querySelectorAll('.pd-illustrator .pd-preview')];
        const marked = all.filter(one => one.classList.contains('pa-current')).map(one => one.className.match(/pd-(desktop|tablet|phone)/u)?.[1]);
        all[0]?.querySelector('.pd-open, .pd-frame')?.click();
        const root = document.documentElement;
        return { count: all.length, marked, opened: window.opened, widest: Math.max(0, ...all.map(one => Math.round(one.getBoundingClientRect().right - root.clientWidth))) };
    });
    say(views.count === 3 && views.marked.length === 1 && views.marked[0] === device, `${device}: the Illustrator shows ${views.count} device views, marked: ${views.marked.join(', ') || 'none'}`);
    say(views.opened.length === 1, `${device}: a click on the first device view opens ${views.opened.join(' | ') || 'nothing'}`);
    if (views.widest > 0) say(false, `${device}: a device view runs ${views.widest} past the screen`);
    const parts = await page.evaluate(() => {
        const nav = document.querySelector('.pd-book > nav');
        const seen = one => one !== null && getComputedStyle(one).display !== 'none' && one.getBoundingClientRect().height > 0;
        const labels = [...nav.querySelectorAll('.pd-parts > .pd-label, .pd-catalogue-head > .pd-label')].filter(seen);
        const heads = labels.map(one => { const box = one.parentElement.getBoundingClientRect(); return `${one.textContent} ${Math.round(box.left)},${Math.round(box.width)}`; });
        const shown = () => ({ contents: seen(nav.querySelector('.pa-table-of-contents:not(.pd-chapter-sections)')), sections: seen(nav.querySelector('.pd-chapter-sections')), annotations: [...nav.querySelectorAll('.pd-annotation-catalogue > :not(.pd-catalogue-head)')].some(seen) });
        const open = shown();
        const shut = {};
        for (const label of labels) {
            label.click();
            const now = shown();
            shut[label.textContent] = !now[label.textContent] && Object.entries(now).filter(([name]) => name !== label.textContent).every(([name, on]) => on === open[name]);
            [...nav.querySelectorAll('.pd-parts > .pd-label, .pd-catalogue-head > .pd-label')].find(one => one.textContent === label.textContent).click();
        }
        return { heads, open, shut, after: shown(), rows: [...nav.querySelectorAll('.pd-chapter-sections .pd-container')].map(one => one.textContent.trim()) };
    });
    say(parts.heads.length === 3 && new Set(parts.heads.map(one => one.split(' ')[1])).size === 1, `${device}: the Navigator has three parts with heads of one size: ${parts.heads.join(' | ')}`);
    say(Object.values(parts.shut).length === 3 && Object.values(parts.shut).every(Boolean) && JSON.stringify(parts.after) === JSON.stringify(parts.open), `${device}: a click on a part's name closes that part alone and a second opens it: ${Object.entries(parts.shut).map(([name, on]) => `${name} ${on}`).join(', ')}`);
    say(parts.rows.length > 0, `${device}: the Sections list the open chapter's sections: ${parts.rows.length} rows (${parts.rows.slice(0, 6).join(', ')}…)`);
    await page.evaluate(() => [...document.querySelectorAll('.pd-chapter-sections .pd-container')].find(one => one.textContent.trim() === 'The Page')?.click());
    await rest(500);
    say((await state(page)).hash === '#design/the-page', `${device}: a click on The Page in that list goes to ${(await state(page)).hash}`);
    await page.evaluate(() => [...document.querySelectorAll('.pd-chapter-sections .pd-container')].find(one => one.textContent.trim() === 'Abstraction')?.click());
    await rest(500);
    say((await state(page)).side === 'abstraction', `${device}: a click on Abstraction in that list shows ${(await state(page)).hash}`);
    await page.evaluate(() => design.side('design'));
    await rest(400);
    await page.evaluate(() => design.sections.go(design.sections.find('design/contents')));
    await rest(300);
    await press(page, '.pd-sections-head .pd-chapter-turn', 1);
    await rest(300);
    say((await state(page)).hash === '#design/annotations', `${device}: the turn in the head of the Sections goes to ${(await state(page)).hash}`);
    await page.evaluate(() => design.sections.go(design.sections.find('design/tabs')));
    await rest(300);
    const note = await page.evaluate(() => {
        const row = [...document.querySelectorAll('.pd-book > nav *')].find(one => one.children.length === 0 && one.textContent.trim().startsWith('Books is a special'));
        (row?.closest('a, button, .pd-container') ?? row)?.click();
        return row !== undefined;
    });
    await rest(800);
    const after = await state(page);
    say(note && after.hash !== '#design/tabs', `${device}: a click on an annotation in the Navigator ${note ? `leaves the page at ${after.hash || '(start)'}` : 'found no annotation to click'}`);
    await page.evaluate(() => design.sections.go(design.sections.find('design/contents')));
    await rest(300);
    await page.keyboard.press('ArrowRight');
    await rest(300);
    say((await state(page)).hash === '#design/annotations', `${device}: the right arrow key goes to ${(await state(page)).hash}`);
    await page.screenshot({ path: `${here}${device}-annotations.png` });
    await clear(page);
    await page.close();
}
const panel = await browser.newPage();
panel.on('pageerror', error => errors.push(`panel: ${error.message}`));
await panel.setViewport({ width: 1536, height: 864 });
const frame = 'http://localhost:5173/inexplicable-phenomena/design/1.1-books~content.html?frame';
await panel.goto(frame, { waitUntil: 'networkidle0', timeout: 180000 });
for (const answers of [{ navigation: 'no' }, { navigation: 'yes' }, { box: 'no' }]) {
    await panel.evaluate(given => { for (const key of Object.keys(localStorage)) if (key.startsWith('Books content') || key === 'books-content-answers') localStorage.removeItem(key); localStorage.setItem('books-content-answers', JSON.stringify(given)); }, answers);
    await panel.goto(frame, { waitUntil: 'networkidle0', timeout: 180000 });
    await rest(900);
    await panel.evaluate(() => design.sections.go(design.sections.find('design/over-the-page')));
    await rest(300);
    const now = await state(panel);
    const seen = await panel.evaluate(() => ({ heads: [...document.querySelectorAll('.pd-book > nav :is(.pd-parts, .pd-catalogue-head) > .pd-label')].filter(one => one.getBoundingClientRect().height > 0).map(one => one.textContent).join(', '), boxes: document.querySelectorAll('.pd-slide-box').length }));
    say(!now.over && !now.cut && now.page === 864, `choice ${JSON.stringify(answers)}: page ${now.page}, the Navigator's parts: ${seen.heads}, boxes ${seen.boxes}${now.over ? ', the head overlaps' : ''}${now.cut ? ', a part of the head is cut' : ''}`);
}
await clear(panel);
await panel.goto(frame, { waitUntil: 'networkidle0', timeout: 180000 });
await rest(900);
const listed = await panel.evaluate(() => {
    const whole = window.parent === window ? document : document;
    return { trial: design.features.filter(one => one.state === 'trial').map(one => one.label), within: design.features.filter(one => one.state === 'in').map(one => one.label) };
});
say(listed.trial.length === 2, `on trial: ${listed.trial.join(' | ')}; in the design: ${listed.within.join(' | ')}`);
await panel.close();
for (const device of ['tablet', 'phone']) {
    const staged = await browser.newPage();
    staged.on('pageerror', error => errors.push(`staged ${device}: ${error.message}`));
    await staged.setViewport({ width: 1536, height: 826, deviceScaleFactor: 1.25 });
    await staged.goto(`http://localhost:5173/inexplicable-phenomena/design/1.1-books~content.html?device=${device}`, { waitUntil: 'networkidle0', timeout: 180000 });
    await rest(2500);
    const inner = staged.frames().find(one => one !== staged.mainFrame() && one.parentFrame() === staged.mainFrame());
    const seen = await inner.evaluate(() => `${innerWidth}x${innerHeight}, the figure on the ${design.device()} option`);
    say(seen.includes(`the ${device} option`), `in the design frame as a ${device}: ${seen}`);
    await staged.screenshot({ path: `${here}staged-${device}.png` });
    await staged.close();
}
console.log(`\nHOLDS (${good.length})`);
for (const one of good) console.log(`  ${one}`);
console.log(`\nFOUND (${found.length})`);
for (const one of found) console.log(`  ${one}`);
console.log(`\nerrors: ${errors.length === 0 ? 'none' : [...new Set(errors)].join(' | ')}`);
console.log(`photographs in ${here}`);
await browser.close();
