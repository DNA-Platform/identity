import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--moving-luggage-from-turkey-to-georgia-via-cargo--fe3171cf/.cover.tsx';
import { chapter as TheSynopsis } from './claude--moving-luggage-from-turkey-to-georgia-via-cargo--fe3171cf/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[10 February 2026](2026-02-10)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Moving luggage from Turkey to Georgia via cargo ]]( claude--Moving luggage from Turkey to Georgia via cargo--fe3171cf )</Title>
        <Paragraph>
            <Caption />
            A conversation, 15 exchanges: <Means>$[[ Moving luggage from Turkey to Georgia via cargo ]]( claude--Moving luggage from Turkey to Georgia via cargo--fe3171cf )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
