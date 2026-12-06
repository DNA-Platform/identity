import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--infographic-specialist-referral-and-interactive-map-capabili--58fe3b1b/.cover.tsx';
import { chapter as TheSynopsis } from './claude--infographic-specialist-referral-and-interactive-map-capabili--58fe3b1b/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2026</Part>
        <Dated>
            <Date>[16 March 2026](2026-03-16)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Infographic specialist referral and interactive map capabilities ]]( claude--Infographic specialist referral and interactive map capabilities--58fe3b1b )</Title>
        <Paragraph>
            <Caption />
            A conversation, 10 exchanges: <Means>$[[ Infographic specialist referral and interactive map capabilities ]]( claude--Infographic specialist referral and interactive map capabilities--58fe3b1b )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
