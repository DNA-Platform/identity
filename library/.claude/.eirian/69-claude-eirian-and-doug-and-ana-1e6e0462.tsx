import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--eirian-and-doug-and-ana--1e6e0462/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--eirian-and-doug-and-ana--1e6e0462/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[18 September 2025](2025-09-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Eirian &amp; Doug &amp; Ana ]]( claude--Eirian &amp; Doug &amp; Ana--1e6e0462 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 18 September 2025: <Means>$[[ Eirian &amp; Doug &amp; Ana ]]( claude--Eirian &amp; Doug &amp; Ana--1e6e0462 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
