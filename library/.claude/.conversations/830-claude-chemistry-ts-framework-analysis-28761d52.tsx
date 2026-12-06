import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--chemistry-ts-framework-analysis--28761d52/.cover.tsx';
import { chapter as TheSynopsis } from './claude--chemistry-ts-framework-analysis--28761d52/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>September 2025</Part>
        <Dated>
            <Date>[26 September 2025](2025-09-26)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Chemistry.ts framework analysis ]]( claude--Chemistry..ts framework analysis--28761d52 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 68 exchanges: <Means>$[[ Chemistry.ts framework analysis ]]( claude--Chemistry..ts framework analysis--28761d52 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
