import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--alku-university-campus-locations-in-turkey--4f9b6c7b/.cover.tsx';
import { chapter as TheSynopsis } from './claude--alku-university-campus-locations-in-turkey--4f9b6c7b/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>October 2025</Part>
        <Dated>
            <Date>[1 October 2025](2025-10-01)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Alku university campus locations in Turkey ]]( claude--Alku university campus locations in Turkey--4f9b6c7b )</Title>
        <Paragraph>
            <Caption />
            A conversation, 26 exchanges: <Means>$[[ Alku university campus locations in Turkey ]]( claude--Alku university campus locations in Turkey--4f9b6c7b )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
