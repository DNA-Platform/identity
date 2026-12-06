import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--weight-bearing-progression-after-calcaneal-osteotomy--91950b31/.cover.tsx';
import { chapter as TheSynopsis } from './claude--weight-bearing-progression-after-calcaneal-osteotomy--91950b31/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[25 January 2026](2026-01-25)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Weight-bearing progression after calcaneal osteotomy ]]( claude--Weight-bearing progression after calcaneal osteotomy--91950b31 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 8 exchanges: <Means>$[[ Weight-bearing progression after calcaneal osteotomy ]]( claude--Weight-bearing progression after calcaneal osteotomy--91950b31 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
