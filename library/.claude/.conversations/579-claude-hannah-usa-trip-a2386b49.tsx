import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--hannah-usa-trip--a2386b49/.cover.tsx';
import { chapter as TheSynopsis } from './claude--hannah-usa-trip--a2386b49/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[13 May 2026](2026-05-13)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Hannah USA trip ]]( claude--Hannah USA trip--a2386b49 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 246 exchanges: <Means>$[[ Hannah USA trip ]]( claude--Hannah USA trip--a2386b49 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
