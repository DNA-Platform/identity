import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--laser-photo-epithelial-treatment-for-skin-rejuvenation--88db2300/.cover.tsx';
import { chapter as TheSynopsis } from './claude--laser-photo-epithelial-treatment-for-skin-rejuvenation--88db2300/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[8 May 2026](2026-05-08)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Laser photo epithelial treatment for skin rejuvenation ]]( claude--Laser photo epithelial treatment for skin rejuvenation--88db2300 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 6 exchanges: <Means>$[[ Laser photo epithelial treatment for skin rejuvenation ]]( claude--Laser photo epithelial treatment for skin rejuvenation--88db2300 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
