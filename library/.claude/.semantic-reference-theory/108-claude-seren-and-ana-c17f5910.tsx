import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--seren-and-ana--c17f5910/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--seren-and-ana--c17f5910/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[10 December 2025](2025-12-10)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Seren &amp; Ana ]]( claude--Seren &amp; Ana--c17f5910 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 10 December 2025: <Means>$[[ Seren &amp; Ana ]]( claude--Seren &amp; Ana--c17f5910 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
