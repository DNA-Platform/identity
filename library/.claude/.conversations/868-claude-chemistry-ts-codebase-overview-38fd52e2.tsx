import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--chemistry-ts-codebase-overview--38fd52e2/.cover.tsx';
import { chapter as TheSynopsis } from './claude--chemistry-ts-codebase-overview--38fd52e2/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>November 2025</Part>
        <Dated>
            <Date>[1 November 2025](2025-11-01)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Chemistry.ts codebase overview ]]( claude--Chemistry..ts codebase overview--38fd52e2 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 262 exchanges: <Means>$[[ Chemistry.ts codebase overview ]]( claude--Chemistry..ts codebase overview--38fd52e2 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
