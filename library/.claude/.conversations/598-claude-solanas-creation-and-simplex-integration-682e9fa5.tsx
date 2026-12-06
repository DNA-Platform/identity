import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--solanas-creation-and-simplex-integration--682e9fa5/.cover.tsx';
import { chapter as TheSynopsis } from './claude--solanas-creation-and-simplex-integration--682e9fa5/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[22 May 2026](2026-05-22)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Solana's creation and Simplex integration ]]( claude--Solana's creation and Simplex integration--682e9fa5 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 80 exchanges: <Means>$[[ Solana's creation and Simplex integration ]]( claude--Solana's creation and Simplex integration--682e9fa5 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
