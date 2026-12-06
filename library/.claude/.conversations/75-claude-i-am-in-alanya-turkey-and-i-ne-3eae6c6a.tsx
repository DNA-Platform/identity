import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--i-am-in-alanya-turkey-and-i-ne--3eae6c6a/.cover.tsx';
import { chapter as TheSynopsis } from './claude--i-am-in-alanya-turkey-and-i-ne--3eae6c6a/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[10 February 2026](2026-02-10)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ I am in Alanya Turkey and I ne... ]]( claude--I am in Alanya Turkey and I ne......--3eae6c6a )</Title>
        <Paragraph>
            <Caption />
            A conversation, 4 exchanges: <Means>$[[ I am in Alanya Turkey and I ne... ]]( claude--I am in Alanya Turkey and I ne......--3eae6c6a )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
