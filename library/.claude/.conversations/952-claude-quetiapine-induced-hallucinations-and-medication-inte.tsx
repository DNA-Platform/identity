import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--quetiapine-induced-hallucinations-and-medication-interaction--5c933de0/.cover.tsx';
import { chapter as TheSynopsis } from './claude--quetiapine-induced-hallucinations-and-medication-interaction--5c933de0/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>July 2026</Part>
        <Dated>
            <Date>[20 July 2026](2026-07-20)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Quetiapine-induced hallucinations and medication interactions ]]( claude--Quetiapine-induced hallucinations and medication interactions--5c933de0 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 28 exchanges: <Means>$[[ Quetiapine-induced hallucinations and medication interactions ]]( claude--Quetiapine-induced hallucinations and medication interactions--5c933de0 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
