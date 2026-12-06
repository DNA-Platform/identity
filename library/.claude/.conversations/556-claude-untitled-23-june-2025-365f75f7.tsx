import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--untitled-23-june-2025--365f75f7/.cover.tsx';
import { chapter as TheSynopsis } from './claude--untitled-23-june-2025--365f75f7/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>June 2025</Part>
        <Dated>
            <Date>[23 June 2025](2025-06-23)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Untitled, 23 June 2025 ]]( claude--Untitled, 23 June 2025--365f75f7 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Untitled, 23 June 2025 ]]( claude--Untitled, 23 June 2025--365f75f7 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
