import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--opening-a-gel-account-at-ziraat-bank-tbilisi--51384291/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--opening-a-gel-account-at-ziraat-bank-tbilisi--51384291/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[18 February 2026](2026-02-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Opening a GEL account at Ziraat Bank Tbilisi ]]( claude--Opening a GEL account at Ziraat Bank Tbilisi--51384291 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 18 February 2026: <Means>$[[ Opening a GEL account at Ziraat Bank Tbilisi ]]( claude--Opening a GEL account at Ziraat Bank Tbilisi--51384291 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
