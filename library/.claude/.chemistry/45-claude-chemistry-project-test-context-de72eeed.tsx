import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--chemistry-project-test-context--de72eeed/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--chemistry-project-test-context--de72eeed/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[21 October 2025](2025-10-21)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Chemistry project test context ]]( claude--Chemistry project test context--de72eeed )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 21 October 2025: <Means>$[[ Chemistry project test context ]]( claude--Chemistry project test context--de72eeed )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
