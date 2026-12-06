import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--why-is-the-gravitational-constant-so-difficult-to-measure--67a6e6eb/.cover.tsx';
import { chapter as TheSynopsis } from './claude--why-is-the-gravitational-constant-so-difficult-to-measure--67a6e6eb/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>April 2026</Part>
        <Dated>
            <Date>[24 April 2026](2026-04-24)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Why is the gravitational constant so difficult to measure ]]( claude--Why is the gravitational constant so difficult to measure--67a6e6eb )</Title>
        <Paragraph>
            <Caption />
            A conversation, 34 exchanges: <Means>$[[ Why is the gravitational constant so difficult to measure ]]( claude--Why is the gravitational constant so difficult to measure--67a6e6eb )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
