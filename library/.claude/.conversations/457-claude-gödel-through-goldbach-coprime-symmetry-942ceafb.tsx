import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--gödel-through-goldbach-coprime-symmetry--942ceafb/.cover.tsx';
import { chapter as TheSynopsis } from './claude--gödel-through-goldbach-coprime-symmetry--942ceafb/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2026</Part>
        <Dated>
            <Date>[30 March 2026](2026-03-30)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Gödel through Goldbach: Coprime Symmetry ]]( claude--Gödel through Goldbach: Coprime Symmetry--942ceafb )</Title>
        <Paragraph>
            <Caption />
            A conversation, 6 exchanges: <Means>$[[ Gödel through Goldbach: Coprime Symmetry ]]( claude--Gödel through Goldbach: Coprime Symmetry--942ceafb )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
