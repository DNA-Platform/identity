import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--ton-blockchain-integration-with-telegram--21b2518c/.cover.tsx';
import { chapter as TheSynopsis } from './claude--ton-blockchain-integration-with-telegram--21b2518c/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[29 January 2026](2026-01-29)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ TON blockchain integration with Telegram ]]( claude--TON blockchain integration with Telegram--21b2518c )</Title>
        <Paragraph>
            <Caption />
            A conversation, 63 exchanges: <Means>$[[ TON blockchain integration with Telegram ]]( claude--TON blockchain integration with Telegram--21b2518c )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
