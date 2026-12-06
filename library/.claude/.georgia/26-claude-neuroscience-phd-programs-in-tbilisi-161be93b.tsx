import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--neuroscience-phd-programs-in-tbilisi--161be93b/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--neuroscience-phd-programs-in-tbilisi--161be93b/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[27 January 2026](2026-01-27)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Neuroscience PhD programs in Tbilisi ]]( claude--Neuroscience PhD programs in Tbilisi--161be93b )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 27 January 2026: <Means>$[[ Neuroscience PhD programs in Tbilisi ]]( claude--Neuroscience PhD programs in Tbilisi--161be93b )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
