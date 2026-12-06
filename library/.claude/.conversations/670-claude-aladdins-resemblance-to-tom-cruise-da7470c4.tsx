import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--aladdins-resemblance-to-tom-cruise--da7470c4/.cover.tsx';
import { chapter as TheSynopsis } from './claude--aladdins-resemblance-to-tom-cruise--da7470c4/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>November 2024</Part>
        <Dated>
            <Date>[9 November 2024](2024-11-09)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Aladdin's Resemblance to Tom Cruise ]]( claude--Aladdin's Resemblance to Tom Cruise--da7470c4 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Aladdin's Resemblance to Tom Cruise ]]( claude--Aladdin's Resemblance to Tom Cruise--da7470c4 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
