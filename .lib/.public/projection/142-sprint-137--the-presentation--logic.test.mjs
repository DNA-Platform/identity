import fs from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const page = fs.readFileSync(new URL('../../../design/1.1-books~content.html', import.meta.url), 'utf8');
const part = (open, close) => page.slice(page.indexOf(open) + open.length, page.indexOf(close, page.indexOf(open)));
const logic = new Function(`${part('<script data-feature="abstraction" data-part="logic">', '</script>')}\nreturn abstraction;`)();
const { model, abstractions } = JSON.parse(part('<script type="application/json" data-feature="abstraction">', '</script>')).data;

const cls = (name, more = {}) => ({ id: `package/$${name}`, name: `$${name}`, where: 'package', chapter: '', standing: 'standing', says: [], members: [], ...more });
const getter = (name, type) => ({ kind: 'getter', name, signature: `get ${name}(): ${type}` });
const small = {
    classes: [
        cls('Writing'),
        cls('Composition', { baseId: 'package/$Writing' }),
        cls('Chapter', { baseId: 'package/$Composition', says: ['a chapter has one title'], members: [getter('title', '$Title'), getter('sections', '$Section[]'), getter('book', '$Book')] }),
        cls('Section', { baseId: 'package/$Composition' }),
        cls('Title', { baseId: 'package/$Writing' }),
        cls('Book', { baseId: 'package/$Composition' }),
        cls('Annotation'),
        cls('Cover', { baseId: 'package/$Annotation', says: ['a cover is an annotation on a chapter'] }),
        cls('Synopsis', { baseId: 'package/$Annotation', says: ['a synopsis is an annotation on a chapter'] }),
        cls('Part', { baseId: 'package/$Annotation', says: ['a part is an annotation on a chapter'] }),
        cls('Append', { baseId: 'package/$Annotation', says: ['an append is an annotation on a chapter'] }),
        cls('PartCover', { baseId: 'package/$Chapter' }),
        cls('Old', { standing: 'struck' }),
        cls('Shelf', { id: 'planned/$Shelf', where: 'planned', standing: 'planned', plannedBase: '$Chapter' }),
    ],
};
const net = logic.web(small);
const drawn = lines => lines.map(line => line.map(one => one.text).join('').trimEnd());
const spread = lines => Math.max(...lines.map(line => line.reduce((sum, one) => sum + one.text.length, 0)));

test('a list is shown three at a time, and the count is of the rest', () => {
    assert.deepEqual(logic.paged([1, 2, 3, 4, 5, 6, 7], 3, 0), { shown: [1, 2, 3], more: 4 });
    assert.deepEqual(logic.paged([1, 2, 3, 4, 5, 6, 7], 3, 2), { shown: [7], more: 6 });
});

test('the page after the last is the first', () => {
    assert.deepEqual(logic.paged([1, 2, 3, 4, 5, 6, 7], 3, 3), logic.paged([1, 2, 3, 4, 5, 6, 7], 3, 0));
    assert.deepEqual(logic.paged([], 3, 5), { shown: [], more: 0 });
});

test('a figure takes the largest size of its scale that fits both ways', () => {
    assert.equal(logic.step([18, 14, 12], 10, 300, 100, 581, 232), 18);
    assert.equal(logic.step([18, 14, 12], 10, 400, 100, 581, 232), 14);
    assert.equal(logic.step([18, 14, 12], 10, 300, 180, 581, 232), 12);
});

test('a figure too large for every size takes the smallest', () => {
    assert.equal(logic.step([18, 14, 12], 10, 900, 100, 581, 232), 12);
});

test('a figure with no height to fit is sized by its width alone', () => {
    assert.equal(logic.step([12, 10.5, 9], 10, 300, 900, 330), 10.5);
});

test('a class that is clicked is added to the path', () => {
    assert.deepEqual(logic.walked([], 'Chapter'), ['Chapter']);
    assert.deepEqual(logic.walked(['Chapter'], 'Section'), ['Chapter', 'Section']);
});

test('a class already in the path ends the path there', () => {
    assert.deepEqual(logic.walked(['Chapter', 'Section', 'Heading'], 'Chapter'), ['Chapter']);
});

test('going back removes the last class, and an empty path stays empty', () => {
    assert.deepEqual(logic.walked(['Chapter', 'Section'], null), ['Chapter']);
    assert.deepEqual(logic.walked([], null), []);
});

test('a class is found in a sentence by its name, with its plural', () => {
    const found = logic.mentions('A Chapter has Sections, and a chapter is not a Section.', ['Chapter', 'Section']);
    assert.deepEqual(found.map(one => [one.start, one.end, one.label]), [[2, 9, 'Chapter'], [14, 22, 'Section'], [47, 54, 'Section']]);
});

test('the longest name wins where two names overlap', () => {
    const found = logic.mentions('The Table of Contents and the Contents.', ['Contents', 'Table of Contents']);
    assert.deepEqual(found.map(one => one.label), ['Table of Contents', 'Contents']);
});

test('a name inside a longer word is not found', () => {
    assert.deepEqual(logic.mentions('Bookkeeping and Notebook.', ['Book']), []);
});

test('a sentence is set with a capital and a full stop, and its class names are parts of their own', () => {
    assert.deepEqual(logic.phrased('whatever a Chapter illustrates', ['Chapter']), [{ text: 'Whatever a ' }, { text: 'Chapter', label: 'Chapter' }, { text: ' illustrates.' }]);
});

test('a class with no sentence gets no words, and not a full stop alone', () => {
    assert.deepEqual(logic.phrased('', ['Chapter']), []);
    assert.deepEqual(logic.phrased('  ', ['Chapter']), []);
    const said = logic.about(logic.web(model), abstractions.Writing, 'Paragraph');
    assert.equal(said.lead, '');
    assert.deepEqual(logic.phrased(said.lead, ['Paragraph']), []);
});

test('a first word that only becomes a class name by its capital is not marked', () => {
    assert.deepEqual(logic.phrased('words of the screen', ['Word']), [{ text: 'Words of the screen.' }]);
    assert.deepEqual(logic.phrased('Words of the screen.', ['Word'])[0], { text: 'Words', label: 'Word' });
});

test('a paragraph is divided at its class names and nothing in it is changed', () => {
    const parts = logic.parted('from the Book down to the Letter', ['Book', 'Letter']);
    assert.deepEqual(parts.map(one => one.label ?? ''), ['', 'Book', '', 'Letter']);
    assert.equal(parts.map(one => one.text).join(''), 'from the Book down to the Letter');
});

test('what a class has is read from its members, many before one', () => {
    const found = net.facts(net.resolve('Chapter'));
    assert.deepEqual(found.has.map(each => [each.to.name, each.many, each.members]), [['$Section', true, ['sections']], ['$Title', false, ['title']], ['$Book', false, ['book']]]);
});

test('the types on a class are the annotations on it, and its kinds are the classes that extend it or plan to', () => {
    const found = net.facts(net.resolve('Chapter'));
    assert.deepEqual(found.types.map(each => each.name), ['$Cover', '$Synopsis', '$Part', '$Append']);
    assert.deepEqual(found.kinds.map(each => each.name), ['$PartCover', '$Shelf']);
    assert.equal(found.base.name, '$Composition');
});

test('an annotation states the class it is on', () => {
    assert.equal(net.facts(net.resolve('Cover')).on.name, '$Chapter');
    assert.equal(net.facts(net.resolve('Chapter')).on, undefined);
});

test('the view of a class has the class, its base, and a column for each relation', () => {
    assert.deepEqual(drawn(logic.view(net, net.resolve('Chapter'))), [
        '┌─────────┐   is a    ┌─────────────┐',
        '│ Chapter │ ────────▷ │ Composition │',
        '└────┬────┘           └─────────────┘',
        '     │',
        '┌────┴────────────┬─────────────────┐',
        'types             ◆ has             △ kinds',
        '‹Cover›           many  Section     Part Cover',
        '‹Synopsis›        one   Title       Shelf',
        '‹Part›            one   Book',
        '… 1 more',
    ]);
});

test('every line of a view is as wide as the characters in it, so the columns stand under the rail', () => {
    const lines = drawn(logic.view(net, net.resolve('Chapter')));
    const rail = lines[4];
    for (const [at, mark] of [...rail].entries()) if ('┌┬┐'.includes(mark)) assert.notEqual(lines[5][at], ' ', `a column begins under the ${mark} at ${at}`);
    assert.equal(rail[lines[3].indexOf('│')], '┴');
});

test('the count of the rest turns to the next three, and stays on its line', () => {
    const first = drawn(logic.view(net, net.resolve('Chapter')));
    const next = drawn(logic.view(net, net.resolve('Chapter'), { type: 1 }));
    assert.equal(next[6].startsWith('‹Append›'), true);
    assert.equal(first[9].startsWith('… 1 more'), true);
    assert.equal(next[9].startsWith('… 3 more'), true);
});

test('a long list does not take a column that makes the view wider than the limit', () => {
    const many = { classes: [cls('Format'), ...['Cover', 'Synopsis', 'Theme', 'Margin', 'Editor', 'Paginated', 'Summary'].map(name => cls(name, { baseId: 'package/$Format' }))] };
    const narrow = logic.web(many);
    const lines = drawn(logic.view(narrow, narrow.resolve('Format'), {}, 30));
    assert.equal(Math.max(...lines.map(line => line.length)) <= 30, true);
    assert.equal(lines.at(-1), '… 4 more');
});

test('a view has one width, one height and one place for its count on every page of a list', () => {
    const many = { classes: [cls('Format'), cls('Cover', { baseId: 'package/$Format' }), cls('TableOfContentsListing', { baseId: 'package/$Format' }), ...['Theme', 'Margin', 'Editor', 'Paginated', 'Summary'].map(name => cls(name, { baseId: 'package/$Format' }))] };
    const uneven = logic.web(many);
    const pages = [0, 1, 2].map(kind => logic.view(uneven, uneven.resolve('Format'), { kind }, 30));
    const place = lines => lines.findIndex(line => line.some(one => one.more === 'kind'));
    assert.deepEqual(pages.map(spread), [spread(pages[0]), spread(pages[0]), spread(pages[0])]);
    assert.deepEqual(pages.map(lines => lines.length), [10, 10, 10]);
    assert.deepEqual(pages.map(place), [9, 9, 9]);
    assert.deepEqual(pages.map(lines => lines[9].findIndex(one => one.more === 'kind')), [0, 0, 0]);
    assert.notDeepEqual(drawn(pages[0]), drawn(pages[1]));
    assert.deepEqual(drawn(pages[0]), drawn(logic.view(uneven, uneven.resolve('Format'), { kind: 3 }, 30)));
});

test('a long list takes the columns that no other relation uses', () => {
    const many = { classes: [cls('Format'), ...['Cover', 'Synopsis', 'Theme', 'Margin', 'Editor', 'Paginated', 'Summary', 'Subtitle', 'Tagline', 'Author', 'Subject'].map(name => cls(name, { baseId: 'package/$Format' }))] };
    const wide = logic.web(many);
    assert.deepEqual(drawn(logic.view(wide, wide.resolve('Format'))), [
        '┌────────┐',
        '│ Format │',
        '└────┬───┘',
        '     │',
        '┌────┘',
        '△ kinds',
        'Cover             Margin            Summary',
        'Synopsis          Editor            Subtitle',
        'Theme             Paginated         Tagline',
        '… 2 more',
    ]);
});

test('a class with no relation below it is its box alone', () => {
    assert.deepEqual(drawn(logic.view(net, net.resolve('Title'))), [
        '┌───────┐    is a     ┌─────────┐',
        '│ Title │ ──────────▷ │ Writing │',
        '└───────┘             └─────────┘',
    ]);
});

test('a class with one relation has one column under its stem', () => {
    const lines = drawn(logic.view(net, net.resolve('Cover')));
    assert.deepEqual(lines.slice(3), ['    │', '┌───┘', 'on', 'Chapter']);
});

test('the subject of a view carries its name as a key, and so does every class in it', () => {
    const keys = logic.view(net, net.resolve('Chapter')).flat().filter(one => one.key !== undefined).map(one => one.key);
    assert.deepEqual(keys, ['Chapter', 'Composition', 'Cover', 'Section', 'Part Cover', 'Synopsis', 'Title', 'Shelf', 'Part', 'Book']);
});

test('the words about a class begin with the statement of the code that defines it', () => {
    const defined = logic.web({ classes: [cls('Chapter'), cls('Annotation'), cls('Cover', { baseId: 'package/$Annotation', says: ['a cover carries its author', 'a cover is an annotation on a chapter'] })] });
    const found = logic.about(defined, { classes: [{ name: 'Cover', says: 'the front of a book' }], types: {} }, 'Cover');
    assert.equal(found.lead, 'A Cover is an Annotation on a Chapter.');
    assert.deepEqual(found.more, ['the front of a book', 'A Cover carries its author.']);
});

test('with no defining statement, the words begin with the sentence of the figure', () => {
    const found = logic.about(net, { classes: [{ name: 'Chapter', says: 'opened one at a time' }], types: {} }, 'Chapter');
    assert.equal(found.lead, 'opened one at a time');
    assert.deepEqual(found.more, ['A Chapter has one Title.']);
});

test('a meaning given for a class comes before every other sentence', () => {
    const spec = { classes: [{ name: 'Chapter', says: 'opened one at a time' }], types: {} };
    const found = logic.about(net, spec, 'Chapter', { Chapter: 'The unit a book is read in' });
    assert.equal(found.lead, 'The unit a book is read in');
    assert.deepEqual(found.more, ['opened one at a time', 'A Chapter has one Title.']);
    assert.deepEqual(found.is, [{ label: 'Composition' }]);
    assert.deepEqual(found.has[0], { label: 'Section', many: true, members: ['sections'] });
});

test('a name that the code does not have is stated as such', () => {
    const found = logic.about(net, { classes: [], types: {} }, 'Ornament');
    assert.equal(found.state, 'none');
    assert.equal(found.lead, 'The code has no class of this name.');
    assert.deepEqual([found.is, found.types, found.has, found.kinds], [[], [], [], []]);
});

test('a class that the code no longer has is stated as struck', () => {
    const found = logic.about(net, { classes: [], types: {} }, 'Old');
    assert.equal(found.state, 'struck');
    assert.equal(found.lead, 'The code no longer has this class.');
});

const plain = text => ({ text, plain: true, said: false, drawn: false, gap: text.trim() === '', name: false });
const said = text => ({ text, plain: false, said: true, drawn: false, gap: false, name: false });
const mark = text => ({ text, plain: false, said: false, drawn: true, gap: false, name: false });
const name = text => ({ text, plain: false, said: false, drawn: false, gap: false, name: true });

test('the sentences of a figure are taken out of it, and the drawing stays', () => {
    const lines = [
        [plain('  '), mark('┌──────┐')],
        [plain('  '), mark('│'), name(' Book '), mark('│'), plain('   '), said('three'), plain(' '), said('regions'), plain(' '), said('side'), plain(' '), said('by'), plain(' '), said('side')],
        [plain('  '), mark('└──────┘')],
        [plain('  '), said('a'), plain(' '), said('line'), plain(' '), said('of'), plain(' '), said('words')],
    ];
    const found = logic.stated(lines);
    assert.deepEqual(found.lines.map(line => line.map(one => one.text).join('')), ['  ┌──────┐', '  │ Book │', '  └──────┘']);
    assert.equal(found.indent, 2);
});

test('a word of the drawing between two names stays in the figure', () => {
    const lines = [[name('Paragraph'), plain(' '), mark('◆'), plain(' '), name('Sentence'), plain(' '), said('or'), plain(' '), name('Word')]];
    assert.equal(logic.stated(lines).lines[0].length, 9);
});

test('a table is read by the places where at least two rows begin a cell', () => {
    const lines = [
        [said('what'), plain(' '), said('each'), plain(' '), said('name'), plain(' '), said('means')],
        [name('viewer'), plain('     '), name('Illustrator'), plain('   '), said('whatever'), plain(' '), said('illustrates'), plain(' '), said('a'), plain(' '), said('point')],
        [name('tabs'), plain('       '), name('File Tab'), plain('      '), said('one'), plain(' '), said('for'), plain(' '), said('each'), plain(' '), said('file')],
    ];
    const found = logic.tabled(lines);
    assert.deepEqual(found.heading, ['what each name means']);
    assert.deepEqual(found.rows.map(row => [row.label, row.kept.length, row.words, row.names]), [
        ['viewer', 2, ['whatever illustrates a point'], ['viewer', 'Illustrator']],
        ['tabs', 2, ['one for each file'], ['tabs', 'File Tab']],
    ]);
    assert.equal(found.half, 2);
});

test('a single column of more than six rows is set in two columns', () => {
    const found = logic.tabled(Array.from({ length: 8 }, (_, at) => [name(`name${at}`), plain('  ')]));
    assert.equal(found.half, 4);
});

test('the captured model gives a view for every class that the figures name', () => {
    const real = logic.web(model);
    let views = 0;
    for (const spec of Object.values(abstractions)) for (const box of spec.classes) for (const label of box.names ?? [box.name]) {
        const found = real.resolve(label, box.chapter);
        if (found === undefined || real.standing(found) === 'struck') continue;
        const lines = drawn(logic.view(real, found));
        assert.equal(lines.length >= 3 && lines.length <= 10, true, `${label} has ${lines.length} lines`);
        assert.equal(Math.max(...lines.map(line => line.length)) <= 96, true, `${label} is ${Math.max(...lines.map(line => line.length))} wide`);
        views += 1;
    }
    assert.equal(views > 40, true);
});

const turned = (web, found, kind) => {
    const first = logic.view(web, found);
    const all = [first];
    for (let page = 1; page < 40; page += 1) {
        const next = logic.view(web, found, { [kind]: page });
        if (JSON.stringify(drawn(next)) === JSON.stringify(drawn(first))) break;
        all.push(next);
    }
    return all;
};
const counted = (lines, kind) => {
    const row = lines.findIndex(line => line.some(one => one.more === kind));
    return row === -1 ? null : [row, lines[row].slice(0, lines[row].findIndex(one => one.more === kind)).reduce((sum, one) => sum + one.text.length, 0)];
};

test('every page of every list of every class of the captured model keeps the width, the height and the place of the count of its first page', () => {
    const real = logic.web(model);
    let lists = 0;
    let pages = 0;
    for (const label of real.labels) {
        const found = real.resolve(label);
        if (found === undefined || real.standing(found) === 'struck') continue;
        for (const kind of ['type', 'has', 'kind']) {
            const all = turned(real, found, kind);
            if (all.length === 1) continue;
            lists += 1;
            pages += all.length;
            for (const lines of all) {
                assert.equal(spread(lines), spread(all[0]), `${label}, ${kind}: the width`);
                assert.equal(lines.length, all[0].length, `${label}, ${kind}: the height`);
                assert.deepEqual(counted(lines, kind), counted(all[0], kind), `${label}, ${kind}: the place of the count`);
                for (const other of ['type', 'has', 'kind']) assert.deepEqual(counted(lines, other), counted(all[0], other), `${label}, ${kind}: the place of the count of ${other}`);
            }
        }
    }
    assert.equal(lists >= 10 && pages >= 30, true, `${lists} lists, ${pages} pages`);
});

test('the pages of a list show every class of the list, and their counts add up to the list', () => {
    const real = logic.web(model);
    for (const label of ['Book', 'Format', 'Annotation', 'Word', 'Paragraph']) {
        const found = real.resolve(label);
        const facts = real.facts(found);
        for (const [kind, list] of [['has', facts.has.map(each => each.to)], ['kind', facts.kinds], ['type', facts.types]]) {
            const all = turned(real, found, kind);
            if (all.length === 1) continue;
            const names = list.map(each => logic.titled(each));
            const keys = new Set(all.flatMap(lines => lines.slice(6).flat().filter(one => one.key !== undefined).map(one => one.key)));
            for (const name of names) assert.equal(keys.has(name), true, `${label}, ${kind}: ${name} is on a page`);
            const shown = all.map(lines => list.length - Number(lines.flat().find(one => one.more === kind).text.match(/\d+/u)[0]));
            assert.equal(shown.reduce((sum, one) => sum + one, 0), list.length, `${label}, ${kind}: ${shown.join(' + ')}`);
        }
    }
});

test('a name too long for its column is set on two lines, and the columns stay where they are', () => {
    const real = logic.web(model);
    const book = real.resolve('Book');
    const all = turned(real, book, 'has');
    const lines = all.map(drawn).find(page => page.some(line => line.includes('Catalogue')));
    const at = lines.findIndex(line => line.includes('one   Content'));
    assert.equal(lines[at].slice(18).startsWith('one   Content'), true);
    assert.equal(lines[at + 1].slice(18).startsWith('      Catalogue'), true);
    assert.equal(drawn(all[0])[5].indexOf('△ kinds'), lines[5].indexOf('△ kinds'));
    assert.equal(spread(all[0]) <= 53, true);
});

test('the audit of the figures against the captured model counts every class, type and relation once', () => {
    const all = logic.audit(model, abstractions);
    const count = standing => all.filter(one => one.standing === standing).length;
    assert.equal(all.length, 184);
    assert.deepEqual([count('code'), count('planned'), all.length - count('code') - count('planned')], [153, 18, 13]);
});

test('the column of a ledger for a member is as wide as the longest member name that a ledger shows', () => {
    assert.equal(logic.letters(logic.web(small)), 'sections'.length);
    assert.equal(logic.letters(logic.web(model)), 'illustrations'.length);
});

test('the words about a planned class name the class that it will extend', () => {
    const said = logic.about(logic.web(small), { classes: [] }, 'Shelf');
    assert.ok([said.lead, ...said.more].includes('A Shelf will extend Chapter.'), [said.lead, ...said.more].join(' | '));
});
