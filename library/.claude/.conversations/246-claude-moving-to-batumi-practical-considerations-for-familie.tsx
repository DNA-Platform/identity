import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--moving-to-batumi-practical-considerations-for-families--8fe5082e/.cover.tsx';
import { chapter as TheSynopsis } from './claude--moving-to-batumi-practical-considerations-for-families--8fe5082e/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[11 January 2026](2026-01-11)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Moving to Batumi: practical considerations for families ]]( claude--Moving to Batumi: practical considerations for families--8fe5082e )</Title>
        <Paragraph>
            <Caption />
            A conversation, 4 exchanges: <Means>$[[ Moving to Batumi: practical considerations for families ]]( claude--Moving to Batumi: practical considerations for families--8fe5082e )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
