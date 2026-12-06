import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--inheritance-notation-and-syntax-evolution--39fad1f0/.cover.tsx';
import { chapter as TheSynopsis } from './claude--inheritance-notation-and-syntax-evolution--39fad1f0/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[31 May 2026](2026-05-31)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Inheritance notation and syntax evolution ]]( claude--Inheritance notation and syntax evolution--39fad1f0 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 216 exchanges: <Means>$[[ Inheritance notation and syntax evolution ]]( claude--Inheritance notation and syntax evolution--39fad1f0 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
