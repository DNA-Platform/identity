import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--telegram-marketplace-for-services-and-crypto-payments--e845b07c/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--telegram-marketplace-for-services-and-crypto-payments--e845b07c/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[2 February 2026](2026-02-02)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Telegram marketplace for services and crypto payments ]]( claude--Telegram marketplace for services and crypto payments--e845b07c )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 2 February 2026: <Means>$[[ Telegram marketplace for services and crypto payments ]]( claude--Telegram marketplace for services and crypto payments--e845b07c )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
