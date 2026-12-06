import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--axioms-and-semantic-theory-exploration--0b32d460/.cover.tsx';
import { chapter as TheSynopsis } from './claude--axioms-and-semantic-theory-exploration--0b32d460/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>October 2025</Part>
        <Dated>
            <Date>[14 October 2025](2025-10-14)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Axioms and semantic theory exploration ]]( claude--Axioms and semantic theory exploration--0b32d460 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 26 exchanges: <Means>$[[ Axioms and semantic theory exploration ]]( claude--Axioms and semantic theory exploration--0b32d460 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
