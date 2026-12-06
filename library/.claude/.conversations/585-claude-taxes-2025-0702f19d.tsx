import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--taxes-2025--0702f19d/.cover.tsx';
import { chapter as TheSynopsis } from './claude--taxes-2025--0702f19d/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[20 May 2026](2026-05-20)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Taxes 2025 ]]( claude--Taxes 2025--0702f19d )</Title>
        <Paragraph>
            <Caption />
            A conversation, 461 exchanges: <Means>$[[ Taxes 2025 ]]( claude--Taxes 2025--0702f19d )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
