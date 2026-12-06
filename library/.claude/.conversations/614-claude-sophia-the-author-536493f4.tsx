import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--sophia-the-author--536493f4/.cover.tsx';
import { chapter as TheSynopsis } from './claude--sophia-the-author--536493f4/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2025</Part>
        <Dated>
            <Date>[22 March 2025](2025-03-22)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Sophia the Author ]]( claude--Sophia the Author--536493f4 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 124 exchanges: <Means>$[[ Sophia the Author ]]( claude--Sophia the Author--536493f4 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
