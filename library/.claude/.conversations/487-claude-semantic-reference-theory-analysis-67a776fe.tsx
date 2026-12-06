import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--semantic-reference-theory-analysis--67a776fe/.cover.tsx';
import { chapter as TheSynopsis } from './claude--semantic-reference-theory-analysis--67a776fe/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>October 2025</Part>
        <Dated>
            <Date>[5 October 2025](2025-10-05)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Semantic reference theory analysis ]]( claude--Semantic reference theory analysis--67a776fe )</Title>
        <Paragraph>
            <Caption />
            A conversation, 72 exchanges: <Means>$[[ Semantic reference theory analysis ]]( claude--Semantic reference theory analysis--67a776fe )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
