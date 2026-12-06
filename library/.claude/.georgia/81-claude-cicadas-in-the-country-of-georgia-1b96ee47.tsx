import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--cicadas-in-the-country-of-georgia--1b96ee47/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--cicadas-in-the-country-of-georgia--1b96ee47/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[4 July 2026](2026-07-04)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Cicadas in the country of Georgia ]]( claude--Cicadas in the country of Georgia--1b96ee47 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 4 July 2026: <Means>$[[ Cicadas in the country of Georgia ]]( claude--Cicadas in the country of Georgia--1b96ee47 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
