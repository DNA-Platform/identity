import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--russian-school-calendar-in-batumi-georgia--22e7e4b9/.cover.tsx';
import { chapter as TheSynopsis } from './claude--russian-school-calendar-in-batumi-georgia--22e7e4b9/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[12 January 2026](2026-01-12)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Russian school calendar in Batumi Georgia ]]( claude--Russian school calendar in Batumi Georgia--22e7e4b9 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 4 exchanges: <Means>$[[ Russian school calendar in Batumi Georgia ]]( claude--Russian school calendar in Batumi Georgia--22e7e4b9 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
