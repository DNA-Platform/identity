import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--opening-a-gel-account-at-ziraat-bank-tbilisi--51384291/.cover.tsx';
import { chapter as TheSynopsis } from './claude--opening-a-gel-account-at-ziraat-bank-tbilisi--51384291/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[18 February 2026](2026-02-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Opening a GEL account at Ziraat Bank Tbilisi ]]( claude--Opening a GEL account at Ziraat Bank Tbilisi--51384291 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 6 exchanges: <Means>$[[ Opening a GEL account at Ziraat Bank Tbilisi ]]( claude--Opening a GEL account at Ziraat Bank Tbilisi--51384291 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
