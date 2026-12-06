import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--haircut-instructions-in-georgian-and-english--777fc626/.cover.tsx';
import { chapter as TheSynopsis } from './claude--haircut-instructions-in-georgian-and-english--777fc626/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>August 2026</Part>
        <Dated>
            <Date>[14 August 2026](2026-08-14)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Haircut instructions in Georgian and English ]]( claude--Haircut instructions in Georgian and English--777fc626 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 8 exchanges: <Means>$[[ Haircut instructions in Georgian and English ]]( claude--Haircut instructions in Georgian and English--777fc626 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
