import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--disinfecting-a-litter-box-for-giardia-prevention--19b76aeb/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--disinfecting-a-litter-box-for-giardia-prevention--19b76aeb/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[16 January 2026](2026-01-16)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Disinfecting a litter box for giardia prevention ]]( claude--Disinfecting a litter box for giardia prevention--19b76aeb )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 16 January 2026: <Means>$[[ Disinfecting a litter box for giardia prevention ]]( claude--Disinfecting a litter box for giardia prevention--19b76aeb )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
