import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--psychologist-cost-and-services--097bf0d0/.cover.tsx';
import { chapter as TheSynopsis } from './claude--psychologist-cost-and-services--097bf0d0/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>September 2026</Part>
        <Dated>
            <Date>[30 September 2026](2026-09-30)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Psychologist cost and services ]]( claude--Psychologist cost and services--097bf0d0 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 4 exchanges: <Means>$[[ Psychologist cost and services ]]( claude--Psychologist cost and services--097bf0d0 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
