import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--metalogical-subjectivity--f6dfdc21/.cover.tsx';
import { chapter as TheSynopsis } from './claude--metalogical-subjectivity--f6dfdc21/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2025</Part>
        <Dated>
            <Date>[23 March 2025](2025-03-23)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Metalogical Subjectivity ]]( claude--Metalogical Subjectivity--f6dfdc21 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 192 exchanges: <Means>$[[ Metalogical Subjectivity ]]( claude--Metalogical Subjectivity--f6dfdc21 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
