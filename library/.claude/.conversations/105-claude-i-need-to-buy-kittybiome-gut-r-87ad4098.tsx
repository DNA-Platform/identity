import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--i-need-to-buy-kittybiome-gut-r--87ad4098/.cover.tsx';
import { chapter as TheSynopsis } from './claude--i-need-to-buy-kittybiome-gut-r--87ad4098/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2026</Part>
        <Dated>
            <Date>[15 March 2026](2026-03-15)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ I need to buy kittybiome gut r… ]]( claude--I need to buy kittybiome gut r…--87ad4098 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 12 exchanges: <Means>$[[ I need to buy kittybiome gut r… ]]( claude--I need to buy kittybiome gut r…--87ad4098 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
