import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--readonly-fields-in-javascript--b43be389/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--readonly-fields-in-javascript--b43be389/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[3 November 2025](2025-11-03)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Readonly fields in JavaScript ]]( claude--Readonly fields in JavaScript--b43be389 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 3 November 2025: <Means>$[[ Readonly fields in JavaScript ]]( claude--Readonly fields in JavaScript--b43be389 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
