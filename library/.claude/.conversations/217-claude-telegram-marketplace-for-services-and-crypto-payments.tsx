import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--telegram-marketplace-for-services-and-crypto-payments--e845b07c/.cover.tsx';
import { chapter as TheSynopsis } from './claude--telegram-marketplace-for-services-and-crypto-payments--e845b07c/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[2 February 2026](2026-02-02)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Telegram marketplace for services and crypto payments ]]( claude--Telegram marketplace for services and crypto payments--e845b07c )</Title>
        <Paragraph>
            <Caption />
            A conversation, 8 exchanges: <Means>$[[ Telegram marketplace for services and crypto payments ]]( claude--Telegram marketplace for services and crypto payments--e845b07c )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
