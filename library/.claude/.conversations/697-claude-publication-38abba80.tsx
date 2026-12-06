import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--publication--38abba80/.cover.tsx';
import { chapter as TheSynopsis } from './claude--publication--38abba80/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>April 2025</Part>
        <Dated>
            <Date>[8 April 2025](2025-04-08)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Publication ]]( claude--Publication--38abba80 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 244 exchanges: <Means>$[[ Publication ]]( claude--Publication--38abba80 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
