import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--documenting-our-working-relationship-for-continuity--08311e91/.cover.tsx';
import { chapter as TheSynopsis } from './claude--documenting-our-working-relationship-for-continuity--08311e91/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[24 May 2026](2026-05-24)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Documenting our working relationship for continuity ]]( claude--Documenting our working relationship for continuity--08311e91 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 12 exchanges: <Means>$[[ Documenting our working relationship for continuity ]]( claude--Documenting our working relationship for continuity--08311e91 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
