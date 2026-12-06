import { Append, Chapter, Heading, Means, Paragraph, Section, Title } from '@dna-platform/public';
import { Brief } from '../.manual/10-the-manual~annotations.tsx';
import { Spread } from '../.manual/10-the-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Title>[[ The Writing ]]</Title>
        <Paragraph>
            <Brief />
            What was said, turned into this library's writing once, on the way in, and never read from a string
            when a page is drawn.
        </Paragraph>
        <Section>
            <Heading>Once, on the way in</Heading>
            <Paragraph>
                A message's text comes out of the export as markdown, and what belongs in a library is writing.
                The conversion happens here, once: a message becomes an exchange
                of <Means>$[[ a conversation ]]( Dougs Reference Manual / The Conversation )</Means>, headed by who
                said it and told its instant, and what was said becomes paragraphs, lists, a list indented under
                an item a list of its own inside it, headings, code, tables, formulas between dollars or between
                TeX's brackets, a word set bold or in emphasis, a word typed as code said verbatim, a quoted
                paragraph said quoted, and a link to the web a word that refers to it. The markup of the file it
                lands in is the library's own, expanded, one element to a line, so the checker that reads the
                shape of every file here reads these too.
            </Paragraph>
            <Paragraph>
                A conversation is written one chapter per day it was held, each dated with its day and titled with
                it, and holding only that day's messages, so the days stand down the side of its page as its
                parts. A block of code is written as a code box, which names its language at its head; a block
                whose language was not named but that reads as SRT notation is named srt. Every version of an
                artifact is written as a chapter of its own besides its file, said to be a version, a document
                converted to writing under an opaque section and code set in a code box, titled with the
                artifact's title and its number; the table lists them in an appendix section the side does not
                show, and the card in the message refers to its version by title.
            </Paragraph>
            <Paragraph>
                A search of the web or a run of code that Claude made becomes one paragraph saying what was
                done and the paragraph after it saying what came back. An artifact the conversation made becomes
                a file beside the chapter, every version of it, its updates replayed, with a paragraph naming it
                where it was made. The text of a file pasted or attached becomes a file beside the chapter too;
                an uploaded file, whose content the export never carries, is named and no more. The thinking
                behind an answer is counted and left out.
            </Paragraph>
        </Section>
        <Append
            identifier="writing"
            type=".ts"
        >
            ![[ writing.ts ]]
        </Append>
        <Append
            identifier="promises.test"
            type=".ts"
        >
            ![[ promises.test.ts ]]
        </Append>
    </Chapter>
);
