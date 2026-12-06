import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--semantic-reference-theory-analysis--0eaf30c0/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--semantic-reference-theory-analysis--0eaf30c0/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[6 October 2025](2025-10-06)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Semantic reference theory analysis ]]( claude--Semantic reference theory analysis--0eaf30c0 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 6 October 2025: <Means>$[[ Semantic reference theory analysis ]]( claude--Semantic reference theory analysis--0eaf30c0 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
