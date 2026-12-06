import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--seren-and-color--45f0a38f/.cover.tsx';
import { chapter as TheSynopsis } from './claude--seren-and-color--45f0a38f/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[8 May 2026](2026-05-08)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Seren &amp; Color ]]( claude--Seren &amp; Color--45f0a38f )</Title>
        <Paragraph>
            <Caption />
            A conversation, 298 exchanges: <Means>$[[ Seren &amp; Color ]]( claude--Seren &amp; Color--45f0a38f )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
