import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--nicotine-free-disposable-vapes-in-tbilisi--cb7737b6/.cover.tsx';
import { chapter as TheSynopsis } from './claude--nicotine-free-disposable-vapes-in-tbilisi--cb7737b6/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>April 2026</Part>
        <Dated>
            <Date>[19 April 2026](2026-04-19)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Nicotine-free disposable vapes in Tbilisi ]]( claude--Nicotine-free disposable vapes in Tbilisi--cb7737b6 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 8 exchanges: <Means>$[[ Nicotine-free disposable vapes in Tbilisi ]]( claude--Nicotine-free disposable vapes in Tbilisi--cb7737b6 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
