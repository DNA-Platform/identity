import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--hp-smart-tank-printer-setup-guide--5e7c53b1/.cover.tsx';
import { chapter as TheSynopsis } from './claude--hp-smart-tank-printer-setup-guide--5e7c53b1/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2026</Part>
        <Dated>
            <Date>[18 March 2026](2026-03-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ HP Smart Tank printer setup guide ]]( claude--HP Smart Tank printer setup guide--5e7c53b1 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 58 exchanges: <Means>$[[ HP Smart Tank printer setup guide ]]( claude--HP Smart Tank printer setup guide--5e7c53b1 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
