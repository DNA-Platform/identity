import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--street-fighter-live-action-movie-2026--e68f8dd1/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--street-fighter-live-action-movie-2026--e68f8dd1/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[21 April 2026](2026-04-21)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Street Fighter live-action movie 2026 ]]( claude--Street Fighter live-action movie 2026--e68f8dd1 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 21 April 2026: <Means>$[[ Street Fighter live-action movie 2026 ]]( claude--Street Fighter live-action movie 2026--e68f8dd1 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
