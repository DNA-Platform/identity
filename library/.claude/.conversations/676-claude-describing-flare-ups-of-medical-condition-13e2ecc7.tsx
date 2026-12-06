import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--describing-flare-ups-of-medical-condition--13e2ecc7/.cover.tsx';
import { chapter as TheSynopsis } from './claude--describing-flare-ups-of-medical-condition--13e2ecc7/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>November 2024</Part>
        <Dated>
            <Date>[8 November 2024](2024-11-08)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Describing Flare-ups of Medical Condition ]]( claude--Describing Flare-ups of Medical Condition--13e2ecc7 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 4 exchanges: <Means>$[[ Describing Flare-ups of Medical Condition ]]( claude--Describing Flare-ups of Medical Condition--13e2ecc7 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
