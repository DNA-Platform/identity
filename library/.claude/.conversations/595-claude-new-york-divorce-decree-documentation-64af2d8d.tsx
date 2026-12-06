import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--new-york-divorce-decree-documentation--64af2d8d/.cover.tsx';
import { chapter as TheSynopsis } from './claude--new-york-divorce-decree-documentation--64af2d8d/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[18 May 2026](2026-05-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ New York divorce decree documentation ]]( claude--New York divorce decree documentation--64af2d8d )</Title>
        <Paragraph>
            <Caption />
            A conversation, 14 exchanges: <Means>$[[ New York divorce decree documentation ]]( claude--New York divorce decree documentation--64af2d8d )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
