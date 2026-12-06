import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--untitled-4-april-2025--2ea23691/.cover.tsx';
import { chapter as TheSynopsis } from './claude--untitled-4-april-2025--2ea23691/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[16 May 2026](2026-05-16)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Untitled, 4 April 2025 ]]( claude--Untitled, 4 April 2025--2ea23691 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 43 exchanges: <Means>$[[ Untitled, 4 April 2025 ]]( claude--Untitled, 4 April 2025--2ea23691 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
