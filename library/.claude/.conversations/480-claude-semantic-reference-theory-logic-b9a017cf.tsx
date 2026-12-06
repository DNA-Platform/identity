import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--semantic-reference-theory-logic--b9a017cf/.cover.tsx';
import { chapter as TheSynopsis } from './claude--semantic-reference-theory-logic--b9a017cf/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>September 2025</Part>
        <Dated>
            <Date>[6 September 2025](2025-09-06)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Semantic Reference Theory Logic ]]( claude--Semantic Reference Theory Logic--b9a017cf )</Title>
        <Paragraph>
            <Caption />
            A conversation, 156 exchanges: <Means>$[[ Semantic Reference Theory Logic ]]( claude--Semantic Reference Theory Logic--b9a017cf )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
