import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--eirian-and-vite--ef04872b/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--eirian-and-vite--ef04872b/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[12 August 2025](2025-08-12)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Eirian &amp; Vite ]]( claude--Eirian &amp; Vite--ef04872b )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 12 August 2025: <Means>$[[ Eirian &amp; Vite ]]( claude--Eirian &amp; Vite--ef04872b )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
