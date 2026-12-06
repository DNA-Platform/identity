import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--controlled-substance-pharmacies-in-tbilisi--6b0b6e6c/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--controlled-substance-pharmacies-in-tbilisi--6b0b6e6c/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[22 April 2026](2026-04-22)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Controlled substance pharmacies in Tbilisi ]]( claude--Controlled substance pharmacies in Tbilisi--6b0b6e6c )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 22 April 2026: <Means>$[[ Controlled substance pharmacies in Tbilisi ]]( claude--Controlled substance pharmacies in Tbilisi--6b0b6e6c )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
