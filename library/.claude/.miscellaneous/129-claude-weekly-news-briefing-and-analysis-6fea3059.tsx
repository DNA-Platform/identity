import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--weekly-news-briefing-and-analysis--6fea3059/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--weekly-news-briefing-and-analysis--6fea3059/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[19 April 2026](2026-04-19)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Weekly news briefing and analysis ]]( claude--Weekly news briefing and analysis--6fea3059 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 19 April 2026: <Means>$[[ Weekly news briefing and analysis ]]( claude--Weekly news briefing and analysis--6fea3059 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
