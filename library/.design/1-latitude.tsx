import { Chapter, Heading, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Answer } from '../.manual/21-the-paragraphs~code.tsx';
import { Strip } from '../.manual/23-the-gallery~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The story</Part>
        <Title>[[ Latitude ]]</Title>
        <Section>
            <Heading>Many designs, quickly</Heading>
            <Paragraph>
                I cannot design from a description. I need to see things, many of them and quickly, and choose. So the
                first method was latitude: twenty-five sketches in two days, each one a page I could open at a desk and on
                a phone, each with a number it keeps, then eight more; questions put to me by letter and answered in my own
                words; and a design chosen for each type of book by number. Every sketch is kept, small, by number,
                in <Means>$[[ Every Concept ]]( ./Every Concept )</Means>, and the choosing is the next chapter,
                which begins with <Means>$[[ the frame on every screen ]]( ./The frame on every screen )</Means>.
            </Paragraph>
            <Paragraph>
                <Answer />
                We can show the earlier designs, even though they failed, a bit more, and tell the story of why it failed.
                Too many choices, no one clear direction, needing to mix and match: good as a sketch to see what is possible,
                but not for officially choosing designs.
            </Paragraph>
        </Section>
        <Section>
            <Heading>The sketches, by what they were for</Heading>
            <Paragraph>
                <Strip />
                For <Means>$[[ the library's home ]]( ./The Library's Home )</Means>: concept <Means>$[[ 1 ]]( ./The Shelf )</Means>,
                concept <Means>$[[ 2 ]]( ./Ask the Sources )</Means>, concept <Means>$[[ 3 ]]( ./The Wall )</Means>,
                concept <Means>$[[ 4 ]]( ./The Command Line )</Means> and concept <Means>$[[ 5 ]]( ./The Front Page )</Means>.
            </Paragraph>
            <Paragraph>
                <Strip />
                For <Means>$[[ a reference manual ]]( ./A Reference Manual )</Means>: concept <Means>$[[ 6 ]]( ./Side by Side )</Means>,
                concept <Means>$[[ 7 ]]( ./The Notebook )</Means> and concept <Means>$[[ 8 ]]( ./The Workbench )</Means>.
            </Paragraph>
            <Paragraph>
                <Strip />
                For <Means>$[[ a grouping of projects ]]( ./A Grouping of Projects )</Means>: concept <Means>$[[ 9 ]]( ./The Database )</Means> and
                concept <Means>$[[ 10 ]]( ./The Map )</Means>.
            </Paragraph>
            <Paragraph>
                <Strip />
                For <Means>$[[ where the frame goes ]]( ./Layout Ideas )</Means>: concept <Means>$[[ 11 ]]( ./A Black Side Bar )</Means>,
                concept <Means>$[[ 12 ]]( ./A Light Side Bar )</Means>, concept <Means>$[[ 13 ]]( ./A Black Top Bar )</Means>,
                concept <Means>$[[ 14 ]]( ./A White Top Bar )</Means>, concept <Means>$[[ 15 ]]( ./A Black Top Bar and an Opal Side Bar )</Means>,
                concept <Means>$[[ 16 ]]( ./A White Top Bar and an Opal Side Bar )</Means>, concept <Means>$[[ 17 ]]( ./A Black Rail and a Blue Top )</Means>,
                concept <Means>$[[ 18 ]]( ./An Opal Rail and a White Top )</Means>, concept <Means>$[[ 19 ]]( ./Two Top Bars: Black, then Sky )</Means>,
                concept <Means>$[[ 20 ]]( ./Two Top Bars: White, then Opal )</Means>, concept <Means>$[[ 21 ]]( ./No Bars: White Cards )</Means>,
                concept <Means>$[[ 22 ]]( ./No Bars: White Cards on Black )</Means> and concept <Means>$[[ 23 ]]( ./A Conversation, in the Black Side Bar )</Means>.
            </Paragraph>
            <Paragraph>
                <Strip />
                For <Means>$[[ a bookish page ]]( ./A Bookish Page )</Means>: concept <Means>$[[ 24 ]]( ./The Title Page )</Means> and
                concept <Means>$[[ 25 ]]( ./The Reading View )</Means>.
            </Paragraph>
            <Paragraph>
                <Strip />
                Sketched <Means>$[[ to decide ]]( ./Sketched to Decide )</Means>: concept <Means>$[[ 26 ]]( ./A White Top Bar and a Black Side Bar )</Means>,
                concept <Means>$[[ 27 ]]( ./A Black Top Bar and a Black Side Bar )</Means>, concept <Means>$[[ 28 ]]( ./The Code in Front )</Means>,
                concept <Means>$[[ 29 ]]( ./The Reading View, in the Frame, with the Chapters at the Side )</Means>,
                concept <Means>$[[ 30 ]]( ./The Reading View, in the Frame, with the Chapters at the Foot )</Means> and
                concept <Means>$[[ 31 ]]( ./The Words in Front )</Means>.
            </Paragraph>
            <Paragraph>
                <Strip />
                Sketched <Means>$[[ from the build ]]( ./Sketched from the Build )</Means>: concept <Means>$[[ 32 ]]( ./The Library's Page, in the Frame of 15 )</Means> and
                concept <Means>$[[ 33 ]]( ./Four Schemes )</Means>.
            </Paragraph>
        </Section>
    </Chapter>
);
