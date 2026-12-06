import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--relocating-family-to-georgia-housing-and-school-planning--8181cd09/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--relocating-family-to-georgia-housing-and-school-planning--8181cd09/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[14 January 2026](2026-01-14)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Relocating family to Georgia: housing and school planning ]]( claude--Relocating family to Georgia: housing and school planning--8181cd09 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 14 January 2026: <Means>$[[ Relocating family to Georgia: housing and school planning ]]( claude--Relocating family to Georgia: housing and school planning--8181cd09 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
