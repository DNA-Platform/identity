import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--claude-the-cartographer--42c78ea0/.cover.tsx';
import { chapter as TheSynopsis } from './claude--claude-the-cartographer--42c78ea0/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2025</Part>
        <Dated>
            <Date>[28 March 2025](2025-03-28)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Claude the Cartographer ]]( claude--Claude the Cartographer--42c78ea0 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 164 exchanges: <Means>$[[ Claude the Cartographer ]]( claude--Claude the Cartographer--42c78ea0 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
