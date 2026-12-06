import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--chemistry-framework-design-review--04dfd6fa/.cover.tsx';
import { chapter as TheSynopsis } from './claude--chemistry-framework-design-review--04dfd6fa/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>September 2025</Part>
        <Dated>
            <Date>[17 September 2025](2025-09-17)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Chemistry framework design review ]]( claude--Chemistry framework design review--04dfd6fa )</Title>
        <Paragraph>
            <Caption />
            A conversation, 168 exchanges: <Means>$[[ Chemistry framework design review ]]( claude--Chemistry framework design review--04dfd6fa )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
