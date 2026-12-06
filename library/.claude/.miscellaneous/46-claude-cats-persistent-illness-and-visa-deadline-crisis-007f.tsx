import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--cats-persistent-illness-and-visa-deadline-crisis--007f4eb7/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--cats-persistent-illness-and-visa-deadline-crisis--007f4eb7/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[16 January 2026](2026-01-16)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Cat's persistent illness and visa deadline crisis ]]( claude--Cat's persistent illness and visa deadline crisis--007f4eb7 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 16 January 2026: <Means>$[[ Cat's persistent illness and visa deadline crisis ]]( claude--Cat's persistent illness and visa deadline crisis--007f4eb7 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
