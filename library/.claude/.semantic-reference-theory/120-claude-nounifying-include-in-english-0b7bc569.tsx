import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--nounifying-include-in-english--0b7bc569/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--nounifying-include-in-english--0b7bc569/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[13 May 2026](2026-05-13)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Nounifying "include" in English ]]( claude--Nounifying "include" in English--0b7bc569 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 13 May 2026: <Means>$[[ Nounifying "include" in English ]]( claude--Nounifying "include" in English--0b7bc569 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
