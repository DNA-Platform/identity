import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--bengal-cat-gastrointestinal-issues-in-turkey--20719cfc/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--bengal-cat-gastrointestinal-issues-in-turkey--20719cfc/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[17 January 2026](2026-01-17)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Bengal cat gastrointestinal issues in Turkey ]]( claude--Bengal cat gastrointestinal issues in Turkey--20719cfc )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 17 January 2026: <Means>$[[ Bengal cat gastrointestinal issues in Turkey ]]( claude--Bengal cat gastrointestinal issues in Turkey--20719cfc )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
