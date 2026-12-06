import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--payoneer-access-for-russian-users--c0237c13/.cover.tsx';
import { chapter as TheSynopsis } from './claude--payoneer-access-for-russian-users--c0237c13/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[8 May 2026](2026-05-08)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Payoneer access for Russian users ]]( claude--Payoneer access for Russian users--c0237c13 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Payoneer access for Russian users ]]( claude--Payoneer access for Russian users--c0237c13 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
