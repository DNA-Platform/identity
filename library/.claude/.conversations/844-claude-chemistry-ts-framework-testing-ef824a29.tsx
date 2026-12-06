import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--chemistry-ts-framework-testing--ef824a29/.cover.tsx';
import { chapter as TheSynopsis } from './claude--chemistry-ts-framework-testing--ef824a29/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>August 2025</Part>
        <Dated>
            <Date>[26 August 2025](2025-08-26)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Chemistry.ts Framework Testing ]]( claude--Chemistry..ts Framework Testing--ef824a29 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 230 exchanges: <Means>$[[ Chemistry.ts Framework Testing ]]( claude--Chemistry..ts Framework Testing--ef824a29 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
