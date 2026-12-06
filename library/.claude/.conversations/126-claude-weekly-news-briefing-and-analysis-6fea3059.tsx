import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--weekly-news-briefing-and-analysis--6fea3059/.cover.tsx';
import { chapter as TheSynopsis } from './claude--weekly-news-briefing-and-analysis--6fea3059/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>April 2026</Part>
        <Dated>
            <Date>[19 April 2026](2026-04-19)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Weekly news briefing and analysis ]]( claude--Weekly news briefing and analysis--6fea3059 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 130 exchanges: <Means>$[[ Weekly news briefing and analysis ]]( claude--Weekly news briefing and analysis--6fea3059 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
