import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--unlocking-extra-characters-in-soulcalibur-vi--6ceffc3f/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--unlocking-extra-characters-in-soulcalibur-vi--6ceffc3f/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[9 April 2026](2026-04-09)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Unlocking extra characters in SoulCalibur VI ]]( claude--Unlocking extra characters in SoulCalibur VI--6ceffc3f )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 9 April 2026: <Means>$[[ Unlocking extra characters in SoulCalibur VI ]]( claude--Unlocking extra characters in SoulCalibur VI--6ceffc3f )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
