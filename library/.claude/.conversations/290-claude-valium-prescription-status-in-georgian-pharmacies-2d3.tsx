import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--valium-prescription-status-in-georgian-pharmacies--2d3e7434/.cover.tsx';
import { chapter as TheSynopsis } from './claude--valium-prescription-status-in-georgian-pharmacies--2d3e7434/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[8 May 2026](2026-05-08)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Valium prescription status in Georgian pharmacies ]]( claude--Valium prescription status in Georgian pharmacies--2d3e7434 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 10 exchanges: <Means>$[[ Valium prescription status in Georgian pharmacies ]]( claude--Valium prescription status in Georgian pharmacies--2d3e7434 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
