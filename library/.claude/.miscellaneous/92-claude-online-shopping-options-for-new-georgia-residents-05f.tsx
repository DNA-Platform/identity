import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--online-shopping-options-for-new-georgia-residents--05f502ea/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--online-shopping-options-for-new-georgia-residents--05f502ea/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[5 March 2026](2026-03-05)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Online shopping options for new Georgia residents ]]( claude--Online shopping options for new Georgia residents--05f502ea )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 5 March 2026: <Means>$[[ Online shopping options for new Georgia residents ]]( claude--Online shopping options for new Georgia residents--05f502ea )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
