import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--untitled-24-august-2026--e4592a75/.cover.tsx';
import { chapter as TheSynopsis } from './claude--untitled-24-august-2026--e4592a75/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>September 2026</Part>
        <Dated>
            <Date>[2 September 2026](2026-09-02)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Untitled, 24 August 2026 ]]( claude--Untitled, 24 August 2026--e4592a75 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 20 exchanges: <Means>$[[ Untitled, 24 August 2026 ]]( claude--Untitled, 24 August 2026--e4592a75 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
