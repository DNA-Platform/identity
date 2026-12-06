import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--ton-digital-asset-treasury-companies-on-stock-exchanges--12e2f498/.cover.tsx';
import { chapter as TheSynopsis } from './claude--ton-digital-asset-treasury-companies-on-stock-exchanges--12e2f498/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[5 February 2026](2026-02-05)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ TON digital asset treasury companies on stock exchanges ]]( claude--TON digital asset treasury companies on stock exchanges--12e2f498 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 55 exchanges: <Means>$[[ TON digital asset treasury companies on stock exchanges ]]( claude--TON digital asset treasury companies on stock exchanges--12e2f498 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
