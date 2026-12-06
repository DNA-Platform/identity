import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--converting-xmr-to-mon-exchange-calculation--2d534963/.cover.tsx';
import { chapter as TheSynopsis } from './claude--converting-xmr-to-mon-exchange-calculation--2d534963/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>April 2026</Part>
        <Dated>
            <Date>[29 April 2026](2026-04-29)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Converting XMR to MON exchange calculation ]]( claude--Converting XMR to MON exchange calculation--2d534963 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Converting XMR to MON exchange calculation ]]( claude--Converting XMR to MON exchange calculation--2d534963 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
