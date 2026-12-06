import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--exploring-chemistry-ts-framework--814ba67a/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--exploring-chemistry-ts-framework--814ba67a/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[23 October 2025](2025-10-23)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Exploring chemistry.ts framework ]]( claude--Exploring chemistry..ts framework--814ba67a )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 23 October 2025: <Means>$[[ Exploring chemistry.ts framework ]]( claude--Exploring chemistry..ts framework--814ba67a )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
