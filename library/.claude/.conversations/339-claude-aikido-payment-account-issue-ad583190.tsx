import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--aikido-payment-account-issue--ad583190/.cover.tsx';
import { chapter as TheSynopsis } from './claude--aikido-payment-account-issue--ad583190/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>October 2026</Part>
        <Dated>
            <Date>[5 October 2026](2026-10-05)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Aikido payment account issue ]]( claude--Aikido payment account issue--ad583190 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Aikido payment account issue ]]( claude--Aikido payment account issue--ad583190 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
