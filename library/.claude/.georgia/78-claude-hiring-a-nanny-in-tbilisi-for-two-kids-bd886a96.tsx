import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--hiring-a-nanny-in-tbilisi-for-two-kids--bd886a96/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--hiring-a-nanny-in-tbilisi-for-two-kids--bd886a96/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[9 July 2026](2026-07-09)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Hiring a nanny in Tbilisi for two kids ]]( claude--Hiring a nanny in Tbilisi for two kids--bd886a96 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 9 July 2026: <Means>$[[ Hiring a nanny in Tbilisi for two kids ]]( claude--Hiring a nanny in Tbilisi for two kids--bd886a96 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
