import { Chapter, Date, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Dated } from '../.manual/4-the-date~code.tsx';
import { First } from '../.manual/17-the-first~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>October 2026</Part>
        <Dated>
            <Date>[4 October 2026](2026-10-04)</Date>
        </Dated>
        <Title>[[ Choosing a Design ]]</Title>
        <Section>
            <Heading>Seeing before choosing</Heading>
            <Paragraph>
                <First />
                I can't design from a description. I need to see things, many of them and quickly, and choose. So
                for two days I looked at sketches, each one a page I could open at a desk and on a phone, each with
                a number it keeps. There are twenty-five of them,
                in <Means>$[[ Every Concept ]]( Dougs Design / Every Concept )</Means>: sketches
                of <Means>$[[ the library's home ]]( Dougs Design / The Library's Home )</Means>,
                of <Means>$[[ a reference manual ]]( Dougs Design / A Reference Manual )</Means>,
                of <Means>$[[ a grouping of projects ]]( Dougs Design / A Grouping of Projects )</Means>,
                of <Means>$[[ where the frame goes ]]( Dougs Design / Layout Ideas )</Means>, and
                of <Means>$[[ a bookish page ]]( Dougs Design / A Bookish Page )</Means>.
            </Paragraph>
            <Paragraph>
                I was asked about them by letter, and what I said is kept under each question
                in <Means>$[[ What I Am Asked ]]( Dougs Design / Choosing by number )</Means>. Two questions are still
                open: where I am on a screen, and what goes at the right of a page.
            </Paragraph>
        </Section>
        <Section>
            <Heading>One design for each type of book</Heading>
            <Paragraph>
                What came of it is one design for each type of book, kept
                in <Means>$[[ The Designs I Am Going With ]]( Dougs Design / Choosing by number )</Means> with
                the story of how each came to be.
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    The library's own catalogue
                    is <Means>$[[ a shelf of covers under black and sky ]]( Dougs Design / The library catalogue )</Means>,
                    with a view I can switch.
                </Line>
                <Line>
                    The reference manual
                    is <Means>$[[ the words beside the file ]]( Dougs Design / The reference manual )</Means>,
                    with the code forward or the words forward.
                </Line>
                <Line>
                    The design book
                    is <Means>$[[ light and airy ]]( Dougs Design / The design book )</Means>,
                    with a library mode and a gallery mode.
                </Line>
                <Line>
                    This book
                    is <Means>$[[ one typeset sheet ]]( Dougs Design / My autobiography )</Means>,
                    read a chapter at a time.
                </Line>
                <Line>
                    The catalogue of my Claude projects
                    is <Means>$[[ a table under white and opal ]]( Dougs Design / The Claude project catalogue )</Means>.
                </Line>
                <Line>
                    A project's conversations
                    are <Means>$[[ a list I can see more than one way ]]( Dougs Design / A project's conversation catalogue )</Means>,
                    which is not drawn yet.
                </Line>
                <Line>
                    A Claude conversation
                    is <Means>$[[ in the form of the application it comes from ]]( Dougs Design / A Claude conversation )</Means>.
                </Line>
            </Paragraph>
            <Paragraph>
                None of my books has its design yet, and the colors in the sketches are stand-ins. I will choose
                the colors by my synaesthetic preferences. What is to be worked out first is how a book is built to
                carry many views, since many ways to view the same thing will be important.
            </Paragraph>
        </Section>
    </Chapter>
);
