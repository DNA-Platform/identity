import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--weight-bearing-progression-after-calcaneal-osteotomy--91950b31/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--weight-bearing-progression-after-calcaneal-osteotomy--91950b31/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[25 January 2026](2026-01-25)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Weight-bearing progression after calcaneal osteotomy ]]( claude--Weight-bearing progression after calcaneal osteotomy--91950b31 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 25 January 2026: <Means>$[[ Weight-bearing progression after calcaneal osteotomy ]]( claude--Weight-bearing progression after calcaneal osteotomy--91950b31 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
