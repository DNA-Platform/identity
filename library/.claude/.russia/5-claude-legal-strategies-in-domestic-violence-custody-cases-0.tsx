import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--legal-strategies-in-domestic-violence-custody-cases--00982e61/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--legal-strategies-in-domestic-violence-custody-cases--00982e61/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[16 January 2026](2026-01-16)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Legal strategies in domestic violence custody cases ]]( claude--Legal strategies in domestic violence custody cases--00982e61 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 16 January 2026: <Means>$[[ Legal strategies in domestic violence custody cases ]]( claude--Legal strategies in domestic violence custody cases--00982e61 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
