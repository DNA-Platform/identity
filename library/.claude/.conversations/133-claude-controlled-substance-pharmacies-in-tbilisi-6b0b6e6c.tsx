import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--controlled-substance-pharmacies-in-tbilisi--6b0b6e6c/.cover.tsx';
import { chapter as TheSynopsis } from './claude--controlled-substance-pharmacies-in-tbilisi--6b0b6e6c/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>April 2026</Part>
        <Dated>
            <Date>[22 April 2026](2026-04-22)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Controlled substance pharmacies in Tbilisi ]]( claude--Controlled substance pharmacies in Tbilisi--6b0b6e6c )</Title>
        <Paragraph>
            <Caption />
            A conversation, 4 exchanges: <Means>$[[ Controlled substance pharmacies in Tbilisi ]]( claude--Controlled substance pharmacies in Tbilisi--6b0b6e6c )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
