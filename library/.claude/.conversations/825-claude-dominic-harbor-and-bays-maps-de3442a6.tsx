import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--dominic-harbor-and-bays-maps--de3442a6/.cover.tsx';
import { chapter as TheSynopsis } from './claude--dominic-harbor-and-bays-maps--de3442a6/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>October 2026</Part>
        <Dated>
            <Date>[15 October 2026](2026-10-15)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Dominic Harbor &amp; Bays maps ]]( claude--Dominic Harbor &amp; Bays maps--de3442a6 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Dominic Harbor &amp; Bays maps ]]( claude--Dominic Harbor &amp; Bays maps--de3442a6 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
