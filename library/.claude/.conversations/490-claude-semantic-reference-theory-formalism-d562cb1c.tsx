import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--semantic-reference-theory-formalism--d562cb1c/.cover.tsx';
import { chapter as TheSynopsis } from './claude--semantic-reference-theory-formalism--d562cb1c/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>October 2025</Part>
        <Dated>
            <Date>[8 October 2025](2025-10-08)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Semantic reference theory formalism ]]( claude--Semantic reference theory formalism--d562cb1c )</Title>
        <Paragraph>
            <Caption />
            A conversation, 58 exchanges: <Means>$[[ Semantic reference theory formalism ]]( claude--Semantic reference theory formalism--d562cb1c )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
