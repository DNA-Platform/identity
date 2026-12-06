import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--untitled-10-june-2026--9c97f9dd/.cover.tsx';
import { chapter as TheSynopsis } from './claude--untitled-10-june-2026--9c97f9dd/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>July 2026</Part>
        <Dated>
            <Date>[5 July 2026](2026-07-05)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Untitled, 10 June 2026 ]]( claude--Untitled, 10 June 2026--9c97f9dd )</Title>
        <Paragraph>
            <Caption />
            A conversation, 16 exchanges: <Means>$[[ Untitled, 10 June 2026 ]]( claude--Untitled, 10 June 2026--9c97f9dd )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
