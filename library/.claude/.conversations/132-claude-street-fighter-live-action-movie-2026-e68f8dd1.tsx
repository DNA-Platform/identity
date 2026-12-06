import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--street-fighter-live-action-movie-2026--e68f8dd1/.cover.tsx';
import { chapter as TheSynopsis } from './claude--street-fighter-live-action-movie-2026--e68f8dd1/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>April 2026</Part>
        <Dated>
            <Date>[21 April 2026](2026-04-21)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Street Fighter live-action movie 2026 ]]( claude--Street Fighter live-action movie 2026--e68f8dd1 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 14 exchanges: <Means>$[[ Street Fighter live-action movie 2026 ]]( claude--Street Fighter live-action movie 2026--e68f8dd1 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
