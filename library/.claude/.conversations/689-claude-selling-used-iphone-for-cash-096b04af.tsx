import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--selling-used-iphone-for-cash--096b04af/.cover.tsx';
import { chapter as TheSynopsis } from './claude--selling-used-iphone-for-cash--096b04af/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>October 2024</Part>
        <Dated>
            <Date>[27 October 2024](2024-10-27)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Selling Used iPhone for Cash ]]( claude--Selling Used iPhone for Cash--096b04af )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Selling Used iPhone for Cash ]]( claude--Selling Used iPhone for Cash--096b04af )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
