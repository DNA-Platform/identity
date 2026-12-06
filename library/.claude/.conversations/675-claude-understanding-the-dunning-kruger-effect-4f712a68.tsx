import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--understanding-the-dunning-kruger-effect--4f712a68/.cover.tsx';
import { chapter as TheSynopsis } from './claude--understanding-the-dunning-kruger-effect--4f712a68/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>November 2024</Part>
        <Dated>
            <Date>[6 November 2024](2024-11-06)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Understanding the Dunning-Kruger Effect ]]( claude--Understanding the Dunning-Kruger Effect--4f712a68 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Understanding the Dunning-Kruger Effect ]]( claude--Understanding the Dunning-Kruger Effect--4f712a68 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
