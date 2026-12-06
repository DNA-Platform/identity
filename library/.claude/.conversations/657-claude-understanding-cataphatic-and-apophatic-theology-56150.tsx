import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--understanding-cataphatic-and-apophatic-theology--56150527/.cover.tsx';
import { chapter as TheSynopsis } from './claude--understanding-cataphatic-and-apophatic-theology--56150527/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>November 2024</Part>
        <Dated>
            <Date>[24 November 2024](2024-11-24)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Understanding Cataphatic and Apophatic Theology ]]( claude--Understanding Cataphatic and Apophatic Theology--56150527 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 26 exchanges: <Means>$[[ Understanding Cataphatic and Apophatic Theology ]]( claude--Understanding Cataphatic and Apophatic Theology--56150527 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
