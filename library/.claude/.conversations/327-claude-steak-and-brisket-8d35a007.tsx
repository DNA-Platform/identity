import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--steak-and-brisket--8d35a007/.cover.tsx';
import { chapter as TheSynopsis } from './claude--steak-and-brisket--8d35a007/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>August 2026</Part>
        <Dated>
            <Date>[19 August 2026](2026-08-19)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Steak &amp; Brisket ]]( claude--Steak &amp; Brisket--8d35a007 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 94 exchanges: <Means>$[[ Steak &amp; Brisket ]]( claude--Steak &amp; Brisket--8d35a007 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
