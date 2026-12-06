import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--conservation-of-time-complexity--f177ae6f/.cover.tsx';
import { chapter as TheSynopsis } from './claude--conservation-of-time-complexity--f177ae6f/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2025</Part>
        <Dated>
            <Date>[22 March 2025](2025-03-22)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Conservation of Time Complexity ]]( claude--Conservation of Time Complexity--f177ae6f )</Title>
        <Paragraph>
            <Caption />
            A conversation, 122 exchanges: <Means>$[[ Conservation of Time Complexity ]]( claude--Conservation of Time Complexity--f177ae6f )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
