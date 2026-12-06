import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--family-ocean-fishing-trips-in-batumi--bed6d2f9/.cover.tsx';
import { chapter as TheSynopsis } from './claude--family-ocean-fishing-trips-in-batumi--bed6d2f9/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>August 2026</Part>
        <Dated>
            <Date>[15 August 2026](2026-08-15)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Family ocean fishing trips in Batumi ]]( claude--Family ocean fishing trips in Batumi--bed6d2f9 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Family ocean fishing trips in Batumi ]]( claude--Family ocean fishing trips in Batumi--bed6d2f9 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
