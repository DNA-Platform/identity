import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--understanding-atomic--2409f6b1/.cover.tsx';
import { chapter as TheSynopsis } from './claude--understanding-atomic--2409f6b1/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[18 January 2026](2026-01-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Understanding Atomic ]]( claude--Understanding Atomic--2409f6b1 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 37 exchanges: <Means>$[[ Understanding Atomic ]]( claude--Understanding Atomic--2409f6b1 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
