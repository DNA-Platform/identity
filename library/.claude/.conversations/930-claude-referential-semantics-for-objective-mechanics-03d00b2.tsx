import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--referential-semantics-for-objective-mechanics--03d00b2c/.cover.tsx';
import { chapter as TheSynopsis } from './claude--referential-semantics-for-objective-mechanics--03d00b2c/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2026</Part>
        <Dated>
            <Date>[1 March 2026](2026-03-01)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Referential Semantics for Objective Mechanics ]]( claude--Referential Semantics for Objective Mechanics--03d00b2c )</Title>
        <Paragraph>
            <Caption />
            A conversation, 384 exchanges: <Means>$[[ Referential Semantics for Objective Mechanics ]]( claude--Referential Semantics for Objective Mechanics--03d00b2c )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
