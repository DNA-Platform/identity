import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--staking-in-proof-of-stake-blockchains-explained--281a83fa/.cover.tsx';
import { chapter as TheSynopsis } from './claude--staking-in-proof-of-stake-blockchains-explained--281a83fa/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[30 January 2026](2026-01-30)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Staking in proof-of-stake blockchains explained ]]( claude--Staking in proof-of-stake blockchains explained--281a83fa )</Title>
        <Paragraph>
            <Caption />
            A conversation, 4 exchanges: <Means>$[[ Staking in proof-of-stake blockchains explained ]]( claude--Staking in proof-of-stake blockchains explained--281a83fa )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
