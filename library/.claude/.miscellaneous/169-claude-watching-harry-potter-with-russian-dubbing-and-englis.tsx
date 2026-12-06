import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--watching-harry-potter-with-russian-dubbing-and-english-subti--46768570/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--watching-harry-potter-with-russian-dubbing-and-english-subti--46768570/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[16 June 2026](2026-06-16)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Watching Harry Potter with Russian dubbing and English subtitles ]]( claude--Watching Harry Potter with Russian dubbing and English subtitles--46768570 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 16 June 2026: <Means>$[[ Watching Harry Potter with Russian dubbing and English subtitles ]]( claude--Watching Harry Potter with Russian dubbing and English subtitles--46768570 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
