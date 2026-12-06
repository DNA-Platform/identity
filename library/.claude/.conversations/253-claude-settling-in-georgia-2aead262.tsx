import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--settling-in-georgia--2aead262/.cover.tsx';
import { chapter as TheSynopsis } from './claude--settling-in-georgia--2aead262/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[14 January 2026](2026-01-14)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Settling in Georgia ]]( claude--Settling in Georgia--2aead262 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 71 exchanges: <Means>$[[ Settling in Georgia ]]( claude--Settling in Georgia--2aead262 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
