import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--bitcoin-transfer-from-coinbase-to-atomic-wallet-not-appearin--1a22d3ef/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--bitcoin-transfer-from-coinbase-to-atomic-wallet-not-appearin--1a22d3ef/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[29 April 2026](2026-04-29)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Bitcoin transfer from Coinbase to Atomic Wallet not appearing ]]( claude--Bitcoin transfer from Coinbase to Atomic Wallet not appearing--1a22d3ef )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 29 April 2026: <Means>$[[ Bitcoin transfer from Coinbase to Atomic Wallet not appearing ]]( claude--Bitcoin transfer from Coinbase to Atomic Wallet not appearing--1a22d3ef )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
