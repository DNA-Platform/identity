import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--bengal-cat-gastrointestinal-issues-in-turkey--20719cfc/.cover.tsx';
import { chapter as TheSynopsis } from './claude--bengal-cat-gastrointestinal-issues-in-turkey--20719cfc/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[17 January 2026](2026-01-17)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Bengal cat gastrointestinal issues in Turkey ]]( claude--Bengal cat gastrointestinal issues in Turkey--20719cfc )</Title>
        <Paragraph>
            <Caption />
            A conversation, 47 exchanges: <Means>$[[ Bengal cat gastrointestinal issues in Turkey ]]( claude--Bengal cat gastrointestinal issues in Turkey--20719cfc )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
