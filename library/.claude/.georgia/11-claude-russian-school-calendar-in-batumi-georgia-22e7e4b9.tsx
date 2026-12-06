import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--russian-school-calendar-in-batumi-georgia--22e7e4b9/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--russian-school-calendar-in-batumi-georgia--22e7e4b9/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[12 January 2026](2026-01-12)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Russian school calendar in Batumi Georgia ]]( claude--Russian school calendar in Batumi Georgia--22e7e4b9 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 12 January 2026: <Means>$[[ Russian school calendar in Batumi Georgia ]]( claude--Russian school calendar in Batumi Georgia--22e7e4b9 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
