import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--georgian-payoneer-help--41ee9869/.cover.tsx';
import { chapter as TheSynopsis } from './claude--georgian-payoneer-help--41ee9869/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>September 2026</Part>
        <Dated>
            <Date>[22 September 2026](2026-09-22)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Georgian Payoneer Help ]]( claude--Georgian Payoneer Help--41ee9869 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 280 exchanges: <Means>$[[ Georgian Payoneer Help ]]( claude--Georgian Payoneer Help--41ee9869 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
