import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--fleeing-domestic-violence-georgian-passport-timeline--25828b14/.cover.tsx';
import { chapter as TheSynopsis } from './claude--fleeing-domestic-violence-georgian-passport-timeline--25828b14/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[16 January 2026](2026-01-16)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Fleeing domestic violence: Georgian passport timeline ]]( claude--Fleeing domestic violence: Georgian passport timeline--25828b14 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 27 exchanges: <Means>$[[ Fleeing domestic violence: Georgian passport timeline ]]( claude--Fleeing domestic violence: Georgian passport timeline--25828b14 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
