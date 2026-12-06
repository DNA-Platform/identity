import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--georgian-drug-culture-and-legal-landscape--44c6711a/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--georgian-drug-culture-and-legal-landscape--44c6711a/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[20 April 2026](2026-04-20)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Georgian drug culture and legal landscape ]]( claude--Georgian drug culture and legal landscape--44c6711a )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 20 April 2026: <Means>$[[ Georgian drug culture and legal landscape ]]( claude--Georgian drug culture and legal landscape--44c6711a )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
