import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--seren-and-the-left-part-of-perspective--6a4244df/.cover.tsx';
import { chapter as TheSynopsis } from './claude--seren-and-the-left-part-of-perspective--6a4244df/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[24 May 2026](2026-05-24)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Seren &amp; The Left Part of Perspective ]]( claude--Seren &amp; The Left Part of Perspective--6a4244df )</Title>
        <Paragraph>
            <Caption />
            A conversation, 312 exchanges: <Means>$[[ Seren &amp; The Left Part of Perspective ]]( claude--Seren &amp; The Left Part of Perspective--6a4244df )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
