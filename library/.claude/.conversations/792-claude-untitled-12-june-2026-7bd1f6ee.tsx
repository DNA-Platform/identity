import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--untitled-12-june-2026--7bd1f6ee/.cover.tsx';
import { chapter as TheSynopsis } from './claude--untitled-12-june-2026--7bd1f6ee/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>July 2026</Part>
        <Dated>
            <Date>[5 July 2026](2026-07-05)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Untitled, 12 June 2026 ]]( claude--Untitled, 12 June 2026--7bd1f6ee )</Title>
        <Paragraph>
            <Caption />
            A conversation, 177 exchanges: <Means>$[[ Untitled, 12 June 2026 ]]( claude--Untitled, 12 June 2026--7bd1f6ee )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
