import { Append, Chapter, Heading, Means, Paragraph, Section, Title } from '@dna-platform/public';
import { Brief } from './10-the-manual~annotations.tsx';
import { Spread } from './10-the-manual~code.tsx';
import { Keyed } from './o1-the-key~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Keyed>$[[ ./A Type of Book ]]</Keyed>
        <Title>[[ The Manual ]]</Title>
        <Paragraph>
            <Brief />
            The spread, the view that shows a chapter beside its file, read code first or words first, and the
            type of book that is one manual through.
        </Paragraph>
        <Section>
            <Heading>What a manual is</Heading>
            <Paragraph>
                A manual is the type of book whose every chapter is a spread, and a spread is a format said of a
                chapter: the chapter is shown beside its files, as <Means>$[[ Side by Side ]]( Dougs Design / Side by Side )</Means> has
                it, read two ways, <Means>$[[ the code in front ]]( Dougs Design / The Code in Front )</Means> and <Means>$[[ the words in front ]]( Dougs Design / The Words in Front )</Means>, and
                between them a split. Every chapter of this book says it at its head, and so does any chapter of
                mine that documents a tool with the tool's file beside it: the catalogue's one chapter on how it is
                built, the design book's six, my story's one, each in the part its table lists it under. This book
                is the case where everything is one manual.
            </Paragraph>
        </Section>
        <Section>
            <Heading>How a manual fits the library's patterns</Heading>
            <Paragraph>
                A spread is a format said of a chapter, and the one way <Means>$[[ a part ]]( ./The Part )</Means> is
                read here. Its layer is a grid that holds the chapter's words and three things that
                are nouns of their own: <Means>$[[ the panel ]]( ./The Panel )</Means>, with its tabs and its
                listings; and <Means>$[[ the rail ]]( ./The Rail )</Means> of file presses, with the grip that
                stands in for it when the panel has the page. Each of the three is a writing with its own element
                and its own rules, fetched through the scope so another manual may register its own; the spread
                says only where each stands in its grid, and dresses the words. Which file is in front is the
                spread's own state, a file set by a press and read by the tabs, the rail and the listings
                through the chapter they stand in. The file panel's states are three annotations on the book, one in front at
                a time, and the options three more, each a switch. While a spread is open the book wears
                the layout's class for it, which is the context: the side bar shows the part's folder alone as a
                tree, with the book's own name at its head as the root, and the rest of the table steps aside; and
                the index gives each row of the table that leads to a spread its chevron and its file
                presses at the bind. In this book every chapter is a spread and none says a part, so every folder
                is always open and there is no way out, since the book is the manual.
            </Paragraph>
            <Paragraph>
                The book that is a manual through is a type of book under <Means>$[[ the book ]]( ./The Book )</Means>: it
                opens on its first chapter when none is named, has the words in front and the line numbers on by
                default, wears the light tone, says a folder of every section and no way out, and registers its
                theme and its numbered entry, which notes the icon and the number beside each row. That is some
                fifteen lines in a file of its own beside the spread's, since the base book draws a spread
                and this book extends the base book, and a class never extends across a module cycle; another
                subject's manual extends it in one line. Its theme is values, its bar and its wash; the spread's
                look is its own wherever a spread stands.
            </Paragraph>
            <Paragraph>
                The brief is a paragraph said to be so, written after every chapter's title: a much smaller synopsis
                of the tool for the code reading, where the words that teach are put away. This book's own
                specification refuses a chapter that has none. Its cover and its table of contents are the
                framework's with a look, the table being <Means>$[[ the index ]]( ./The Entry )</Means> with its own
                type of entry registered, which shows the type of the file a chapter appends.
            </Paragraph>
        </Section>
        <Section>
            <Heading>How a manual is used</Heading>
            <Paragraph>
                A chapter about a tool says it is a spread at its head, writes its title, a paragraph that says it
                is brief, its sections, and an append for each file beside it; the spread draws the rest. A new tool
                is a new chapter beside its file, listed in the table under its group. In a book that has parts the
                chapter says its part too, and the table lists it under the part's section.
            </Paragraph>
            <Paragraph>
                Another manual is a book of its own whose class extends this one's in one line, with a cover, a
                synopsis and a table as any book here has, its chapters written as this manual's are, and a chapter
                and a row in the catalogue. The second one made, to prove it, is
                in <Means>$[[ the design book ]]( Dougs Design / The Manual's Page )</Means>.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Where a manual bites</Heading>
            <Paragraph>
                The file panel's states were once a Format given through the switch, and a press replaced the whole book
                beneath it; they are classes now. A paragraph that is brief must stand directly under the chapter,
                before its sections, or the rule that asks for it does not find it. The press on the folded strip
                itself does not open the code; the tab does. And the spread's rules stand earlier in the sheet than
                a theme's, so every one says the book first or loses a tie; three did, the day the spread became
                the manual's own.
            </Paragraph>
        </Section>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="book"
            type=".tsx"
        >
            ![[ book.tsx ]]
        </Append>
        <Append
            identifier="faces"
            type=".tsx"
        >
            ![[ faces.tsx ]]
        </Append>
        <Append
            identifier="entry"
            type=".tsx"
        >
            ![[ entry.tsx ]]
        </Append>
        <Append
            identifier="theme"
            type=".tsx"
        >
            ![[ theme.tsx ]]
        </Append>
        <Append
            identifier="forward"
            type=".tsx"
        >
            ![[ annotations.tsx ]]
        </Append>
    </Chapter>
);
