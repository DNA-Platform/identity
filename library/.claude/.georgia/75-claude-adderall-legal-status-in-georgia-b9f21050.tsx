import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--adderall-legal-status-in-georgia--b9f21050/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--adderall-legal-status-in-georgia--b9f21050/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[18 July 2026](2026-07-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Adderall legal status in Georgia ]]( claude--Adderall legal status in Georgia--b9f21050 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 18 July 2026: <Means>$[[ Adderall legal status in Georgia ]]( claude--Adderall legal status in Georgia--b9f21050 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
