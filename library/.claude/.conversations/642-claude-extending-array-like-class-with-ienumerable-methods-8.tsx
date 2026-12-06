import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--extending-array-like-class-with-ienumerable-methods--885561b0/.cover.tsx';
import { chapter as TheSynopsis } from './claude--extending-array-like-class-with-ienumerable-methods--885561b0/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2025</Part>
        <Dated>
            <Date>[5 January 2025](2025-01-05)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Extending Array-like Class with IEnumerable Methods ]]( claude--Extending Array-like Class with IEnumerable Methods--885561b0 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 96 exchanges: <Means>$[[ Extending Array-like Class with IEnumerable Methods ]]( claude--Extending Array-like Class with IEnumerable Methods--885561b0 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
