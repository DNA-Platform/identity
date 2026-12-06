import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--eirian-and-inexplicable-phenomena--5627e727/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--eirian-and-inexplicable-phenomena--5627e727/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[5 August 2025](2025-08-05)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Eirian &amp; Inexplicable Phenomena ]]( claude--Eirian &amp; Inexplicable Phenomena--5627e727 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 5 August 2025: <Means>$[[ Eirian &amp; Inexplicable Phenomena ]]( claude--Eirian &amp; Inexplicable Phenomena--5627e727 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
