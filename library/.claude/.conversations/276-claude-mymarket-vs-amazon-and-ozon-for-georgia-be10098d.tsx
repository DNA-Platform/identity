import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--mymarket-vs-amazon-and-ozon-for-georgia--be10098d/.cover.tsx';
import { chapter as TheSynopsis } from './claude--mymarket-vs-amazon-and-ozon-for-georgia--be10098d/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[1 February 2026](2026-02-01)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ MyMarket vs Amazon and Ozon for Georgia ]]( claude--MyMarket vs Amazon and Ozon for Georgia--be10098d )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ MyMarket vs Amazon and Ozon for Georgia ]]( claude--MyMarket vs Amazon and Ozon for Georgia--be10098d )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
