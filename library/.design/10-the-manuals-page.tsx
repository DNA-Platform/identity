import { Append, Chapter, Heading, Image, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Design, Exhibit } from '../.manual/24-the-room~code.tsx';
import { Desk, Phone, Thumbnail } from '../.manual/22-the-concept~code.tsx';
import { Volume } from '../.manual/19-the-cover~code.tsx';
import { chapter as ManualCover } from '../.manual/.cover.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The designs</Part>
        <Design>$[[ Dougs Reference Manual ]]</Design>
        <Volume>{ManualCover()}</Volume>
        <Title>[[ The Manual's Page ]]</Title>
        <Section>
            <Heading>The manual, as built</Heading>
            <Paragraph>
                <Exhibit />
                <Image>![[ built-words.png ]]</Image>
            </Paragraph>
            <Paragraph>
                The reference manual's page, designed from its print in eight rounds and generalized over three sprints
                after; how it was decided is <Means>$[[ the story ]]( ./The manual's page, in eight rounds )</Means>,
                and what is built is below.
            </Paragraph>
        </Section>
        <Section>
            <Heading>The page, built</Heading>
            <Paragraph>
                The bar first, as every book's: a cover holds the cover of the book it is filed under, and the
                base book draws the logo from the two, the subject's mark, the book's own mark and the two names,
                one waiting under the other; it is
                in <Means>$[[ The Cover ]]( Dougs Reference Manual / The Cover )</Means>. Then the index as a
                tree: a folder is said of each section of the table by the manual at bind, its layer drawing the
                chevron and the folder's mark before the heading; a chevron is a switch whose press folds the
                section or the chapter's row it stands on, and the key is said folded in the table itself; a
                chapter's files stand beneath it as presses, each a file, which opens the chapter and the file in
                the split. All of that is
                in <Means>$[[ The Entry ]]( Dougs Reference Manual / The Entry )</Means> and <Means>$[[ The Listing ]]( Dougs Reference Manual / The Listing )</Means>.
            </Paragraph>
            <Paragraph>
                <Image>![[ built-split.png ]]</Image>
            </Paragraph>
            <Paragraph>
                The page's three states are the file panel's, words forward, split and code forward,
                annotations of one family on the book that a press switches, and the spread lays the page as a grid
                in each: the words wide with the rail at the edge; the words beside the panel with the editor's
                tab bar at its head, the file's tabs, the words tab, the dock and the options; and the panel across
                the page with the grip at the edge. The open file is the book's, named by whichever press chose
                it, and the open listing wears it. The options, light code, wrapping and line numbers, are three
                more things said of the book, each a switch. It is all
                in <Means>$[[ The Manual ]]( Dougs Reference Manual / The Manual )</Means>, the type of book another
                subject's manual extends in one line.
            </Paragraph>
            <Paragraph>
                <Image>![[ built-full.png ]]</Image>
            </Paragraph>
            <Paragraph>
                What the port settled, each in the chapter it names. The logo's hover is a field on the logo,
                written by handlers the logo says in its container and said as a class by an annotation, so the
                subject stays unfolded while the pointer crosses to its name, with nothing in the logo that is
                React's. Every press in the manual compares what came through its props with what came through
                its props, never an imported component with an instance's own. The marks and the name in the bar
                are the logo, since a masthead is a part of a boat. What is not carried: the presses for a
                chapter's files under its title, which wait on a face for the title.
            </Paragraph>
        </Section>
        <Section>
            <Heading>The key, built</Heading>
            <Paragraph>
                <Image>![[ key-table.png ]]</Image>
            </Paragraph>
            <Paragraph>
                The marks were the first thing carried from the page into the manual, on my word that there
                might be a pattern for them: a resource file in the appendix that a chapter imports as a
                reference. There is, and it is the cover's pattern turned on the key's entries. The page's seven
                glyphs and its lookup from a chapter's name to its entry became an appendix section of the
                manual's table, the key, with one chapter per entry holding its drawing and its colour, and
                each chapter keyed to its entry by a reference. It is built
                in <Means>$[[ The Key ]]( Dougs Reference Manual / The Key )</Means>, with the code beside
                that chapter, and the entries are its seven neighbours,
                from <Means>$[[ A Type of Book ]]( Dougs Reference Manual / A Type of Book )</Means> to <Means>$[[ A Tool ]]( Dougs Reference Manual / A Tool )</Means>;
                how a new chapter or a new entry joins is said there, under how the key scales.
            </Paragraph>
            <Paragraph>
                <Image>![[ key-entry.png ]]</Image>
            </Paragraph>
            <Paragraph>
                An entry opened: the drawing large under its title, and the words for what the entry is.
            </Paragraph>
        </Section>
        <Section>
            <Heading>The switch, built</Heading>
            <Paragraph>
                A piece of writing draws when its own state, its props, its theme or something it read while
                drawing changed, and otherwise answers what it drew last; so a switch's pressed state is read
                inside the draw, never by the element after it. The seam is one method on every piece of
                writing, its container, which draws the element with what the view hands it, and which a
                subclass overrides to say its own attributes, typed by the browser's own, and hand the rest
                through: a switch says it is a button with a click; a chevron says a click that leaves the link
                under it alone; a file's press says its colour. It is built
                in <Means>$[[ The Switch ]]( Dougs Reference Manual / The Switch )</Means>, and the chevrons
                and the file presses that use it are
                in <Means>$[[ The Entry ]]( Dougs Reference Manual / The Entry )</Means> and <Means>$[[ The Listing ]]( Dougs Reference Manual / The Listing )</Means>.
                Two rules came with it: a format's rules enter the sheet before a theme's, so every rule of
                the tree says the book first; and nothing in this library is a hook of React's, since a state
                is a field and a hover a class, as the logo's is
                in <Means>$[[ The Cover ]]( Dougs Reference Manual / The Cover )</Means>.
            </Paragraph>
        </Section>
        <Section>
            <Heading>The part, built</Heading>
            <Paragraph>
                <Image>![[ built-part-catalogue.png ]]</Image>
            </Paragraph>
            <Paragraph>
                The manual's page in the catalogue. I wanted an appendix that might be, or have elements of, a
                reference manual, since almost every book ends up with an appendix for the components used to
                make it, almost like the genome of the book. What came of it is two things in the reference
                manual, a part and a view. A part is a grouping of chapters and nothing more: a chapter says
                which part it is in at its head, with the part's name as its words, and the table of contents
                answers the grouping. It requires no place, no anchor and no form in the table, and the table is
                written however I write it; the part is the framework's, and the implementer is free to
                integrate parts as they like, with headings in their table or without. How a part's chapters
                are shown is a view, a format said of each of them, and the spread is the one view this library
                has, the same code the reference manual itself is built on, so the catalogue's chapter on how it
                is built says two lines at its head and is read as the manual reads a chapter: beside its file,
                in the catalogue's own colours, with the tree for its part down the side, the shelf and the desk
                stepping aside while it is open. The folder in the tree is the part's place in the page, and its
                mark is a press to the part's first chapter, which is where a part is reached, as a book is
                reached through its cover. It is all
                in <Means>$[[ The Part ]]( Dougs Reference Manual / The Part )</Means> and <Means>$[[ The Manual ]]( Dougs Reference Manual / The Manual )</Means>,
                with the tree's own piece in <Means>$[[ The Entry ]]( Dougs Reference Manual / The Entry )</Means> and
                what the base does for every book in <Means>$[[ The Book ]]( Dougs Reference Manual / The Book )</Means>.
            </Paragraph>
            <Paragraph>
                <Image>![[ built-part-design.png ]]</Image>
            </Paragraph>
            <Paragraph>
                <Image>![[ built-part-story.png ]]</Image>
            </Paragraph>
            <Paragraph>
                The same two lines in this book's six chapters on how it is built and in my story's one, and
                each book keeps its own tone: the design book's cobalt bar and rose over the tree, the story's
                serif on its paper with the files in the dark panel at the right. The condition I set held:
                nothing in the reference manual changed in function, performance or style, measured on the bound
                site against itself bound at the commit before.
            </Paragraph>
            <Paragraph>
                <Image>![[ built-second-manual.png ]]</Image>
            </Paragraph>
            <Paragraph>
                And the other way round, a second reference manual, made to prove the abstraction holds in both
                cases: a galley of this library with a manual of my story's two parts written into it as an
                author would write it, a book whose class extends the manual's in one line, each of its two
                chapters saying it is a spread and opening with a brief, its code beside it, a chapter and a row
                in the catalogue. Bound, it is this page in every part, and the catalogue shelves it as a fifth
                jacket. The galley was thrown away; what it proved stays here.
            </Paragraph>
        </Section>
        <Section>
            <Heading>How a manual is made</Heading>
            <Paragraph>
                This is the page I come back to when I want a manual, or an appendix read as one, because the
                same six things make every case. A part is a grouping of chapters, the framework's, and a chapter
                says which part it is in at its head: <Means>$[[ The Part ]]( Dougs Reference Manual / The Part )</Means>.
                The spread is a format said of a chapter, the one way a part is read here: a chapter beside its
                files read three ways, the panel, the rail and the grip each a noun of its own around the
                chapter's words, its row in the tree given its presses by the index, and a class the layout puts
                on the book while one of its chapters is open: <Means>$[[ The Manual ]]( Dougs Reference Manual / The Manual )</Means>.
                The chapter is the page, which the framework marks on the chapter's own element, and nothing is
                drawn around it but what a Format said of it draws, the manual's spread here and the catalogue's
                desk there; that is the one pattern, and a third presentation is made the same way. The spread
                draws its panel, its rail and its grip only while its chapter is open, so the twenty spreads a
                reader is not looking at cost the page nothing, and the document at load is a seventh of what it
                was.
                A folder is the tree's own piece, said of a section of the table, which the base book says of each
                part whose chapters are spreads; it is open when the reader is in its part, and closed it draws
                nothing of its own: <Means>$[[ The Entry ]]( Dougs Reference Manual / The Entry )</Means> and <Means>$[[ The Book ]]( Dougs Reference Manual / The Book )</Means>.
                And the all-in-one book is the type of book whose every chapter is a spread, which the reference
                manual is and another manual extends in a line. A book's own theme supplies the colours and says
                in a few lines what steps aside while a spread is open; nothing else knows the spread
                exists.
            </Paragraph>
            <Paragraph>
                A part read as a manual is a context of its own, and that is what makes the appendix feel like its
                own reference manual inside another book. Reading the book, you do not see the manual's tree: the
                part's section stands as any section of the table, a heading and its rows, and you press a row to
                go in. In the context you see only the chapters of the part, as the manual's tree, with the book's
                own name at the head of the tree, and you press it to get out. The reference manual is all one
                manual, so its tree is always its tree and it has no way out.
            </Paragraph>
            <Paragraph>
                An appendix read as a manual costs the chapter three lines and the table one. At the head of the
                chapter, before its title, the part and the view: a Part whose words are the part's name, and a
                Spread; then an Append for each file beside the chapter, as any chapter with files has. In the
                table, the section that lists the chapter is headed with the part's name, word for word, and said
                to be the appendix. Nothing else changes: no theme, no face, no class, and the book's other
                chapters say nothing. That is what <Means>$[[ The Catalogue ]]( Dougs Library / The Catalogue )</Means> and <Means>$[[ The Portfolio ]]( ./The Portfolio )</Means> each
                do; my story did until its sheet became <Means>$[[ the journal ]]( Dougs Reference Manual / The Journal )</Means>,
                and has no appendix now, since nothing of it is its own.
            </Paragraph>
            <Paragraph>
                A second reference manual is a book whose every chapter is read that way. Its book file is one
                line, a class extending the manual's all-in-one book, which brings the file panel's states, the numbers, the
                light tone, the manual's theme and its numbered row, a folder of every section and the first
                chapter open when none is named. Its cover, synopsis and table are any book's, the table saying
                it is an index and wearing the manual's table face, its sections the groups. Every chapter says
                Spread at its head, opens with a paragraph said to be brief, which the book's own rule asks for,
                and appends its files. A chapter and a row in the catalogue shelve it. Five of those lines are
                the abstraction's and the rest are the book's own, as they are for any book here; the one I made
                to prove it is above.
            </Paragraph>
            <Paragraph>
                What a maker has to know, each learned by breaking it. A part's heading in the table wears an id
                as every heading does, so a part is named so that no chapter's title wears the same one. The
                folder finds its section by the part's name, so the heading and the part say the same words, word
                for word, or the bind refuses it in a sentence. The brief stands directly under the title, before
                the sections. A format's rules enter the sheet before a theme's, so every rule of the tree says
                the book first and the folder open, and names the level's class beside the subclass's, the paragraph
                with the entry, the sentence with the heading, or it loses a tie to the theme; and a folder's
                layer stands between its section and the column that placed it, so what a theme said of the
                section's place at the foot it now says of the folder. When a page that should not have changed has, the proof is the
                library bound as it stood at the commit before, compared with the current one on every element
                and every property in every view.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Designed on page 035</Heading>
            <Paragraph>
                <Desk />
                <Image>![[ 035-desk.png ]]</Image>
            </Paragraph>
            <Paragraph>
                <Phone />
                <Image>![[ 035-phone.png ]]</Image>
            </Paragraph>
            <Paragraph>
                <Thumbnail />
                <Image>![[ 035-small.png ]]</Image>
            </Paragraph>
        </Section>
        <Append
            identifier="035"
            type=".html"
        >
            ![[ 035.html ]]
        </Append>
    </Chapter>
);
