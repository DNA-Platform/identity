import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--monad-technology-development-and-viability-assessment--9eb19e42/.cover.tsx';
import { chapter as TheSynopsis } from './claude--monad-technology-development-and-viability-assessment--9eb19e42/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[4 May 2026](2026-05-04)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Monad technology development and viability assessment ]]( claude--Monad technology development and viability assessment--9eb19e42 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 30 exchanges: <Means>$[[ Monad technology development and viability assessment ]]( claude--Monad technology development and viability assessment--9eb19e42 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
