import { Append, Chapter, Heading, Means, Paragraph, Section, Title } from '@dna-platform/public';
import { Brief } from './10-the-manual~annotations.tsx';
import { Spread } from './10-the-manual~code.tsx';
import { Keyed } from './o1-the-key~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Keyed>$[[ ./A Layout ]]</Keyed>
        <Title>[[ The Layout ]]</Title>
        <Paragraph>
            <Brief />
            Said of every book: each chapter a page, one open at a time, in the frame's grid.
        </Paragraph>
        <Section>
            <Heading>What the layout is</Heading>
            <Paragraph>
                In printing, the layout is the arrangement of a book's parts on the sheet. Here it is said of a
                book, once, and it does two things. It shows one chapter at a time: <Means>$[[ the book ]]( ./The Book )</Means> draws
                its synopsis and each chapter in the pages, the layout marks the open one on the chapter itself
                with the framework's class and hides the rest — every chapter stays in the document, so a link to
                any place in the book has somewhere to land. And
                it carries the one grid of the frame — the library's bar across the top with me at its end, what
                the book holds down the side, the head and the pages beside — which every book of mine wears,
                because I want a top bar on every screen and a side bar on most.
            </Paragraph>
        </Section>
        <Section>
            <Heading>How the layout fits the library's patterns</Heading>
            <Paragraph>
                The layout is the framework's own Paginated extended: it answers the framework's two questions,
                which chapters are pages and which is open, with the book's own pages — its synopsis and every
                chapter — and the book's open, the synopsis when the book has nothing open, and keeps the
                framework's way of marking them. It is a Format with a look, a styled component composed of
                parts — the paging, the regions, the grid, the phone — and it is given to every book when the
                book is defined, so it is always there. It is also the one thing on the page that knows the
                book's address, so it is the layout that lights the library's subject that is this book, by a
                rule that names that address; and it reads whether the open chapter is a spread and
                wears the manual's class on the book while it is, which is the context the tree reads. That is why a tone, a reading and a
                paper can be annotations that add a class and nothing else: the rules that read the class live
                in a container that never leaves.
            </Paragraph>
        </Section>
        <Section>
            <Heading>How the layout is used</Heading>
            <Paragraph>
                A book never writes it; the book class gives it. What a type of book wants inside the page it
                says with a Format of its own, given the same way: the spread
                of <Means>$[[ the manual ]]( ./The Manual )</Means> sets a chapter beside its file. That is not
                a layout; it is said of the book beside it. A type of book that wants every page shown at once
                gives a layout of its own under this one, registered in a line,
                as <Means>$[[ the journal ]]( ./The Journal )</Means> does.
            </Paragraph>
        </Section>
        <Section>
            <Heading>The parts of the layout</Heading>
            <Paragraph>
                The paging, which hides every page but the open one. The regions: what each of the five does
                inside its area — the library's bar a row, the head a row that wraps, the holds and the pages
                scrolling on their own. The areas: the frame's one grid, the side bar's width from the theme. The
                phone: one column, the library's bar stuck at the top at the bar's height, me fixed at the
                right, the table of contents a row of pills under the head.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Where the layout bites</Heading>
            <Paragraph>
                A Format given through a switch is a container, and a container added to the book remounts
                everything inside it. The six arrangements this layout once carried were Formats, and a press
                replaced the whole book; measured, then made annotations, and then cut, because every book of
                mine wears the same frame and an arrangement is never a reader's press. Anything a reader
                switches follows the rule: the class changes, the rules were always there.
            </Paragraph>
            <Paragraph>
                And a layout places the side and never dresses it. Its rules may say where the holds stand in
                the grid and how they scroll, and nothing of what stands inside them, which is the index's and
                the folder's; its specification reads its rules for one under the holds and refuses it, naming
                the rule, so that the look of a side folded, counted or dated is written once,
                in <Means>$[[ the entry ]]( ./The Entry )</Means>, and never again in a book's layout.
            </Paragraph>
        </Section>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
