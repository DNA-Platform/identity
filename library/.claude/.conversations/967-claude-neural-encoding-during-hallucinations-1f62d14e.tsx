import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--neural-encoding-during-hallucinations--1f62d14e/.cover.tsx';
import { chapter as TheSynopsis } from './claude--neural-encoding-during-hallucinations--1f62d14e/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>September 2026</Part>
        <Dated>
            <Date>[25 September 2026](2026-09-25)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Neural encoding during hallucinations ]]( claude--Neural encoding during hallucinations--1f62d14e )</Title>
        <Paragraph>
            <Caption />
            A conversation, 106 exchanges: <Means>$[[ Neural encoding during hallucinations ]]( claude--Neural encoding during hallucinations--1f62d14e )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
