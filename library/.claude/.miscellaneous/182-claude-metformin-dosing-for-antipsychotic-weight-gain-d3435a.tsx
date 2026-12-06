import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--metformin-dosing-for-antipsychotic-weight-gain--d3435ae4/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--metformin-dosing-for-antipsychotic-weight-gain--d3435ae4/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[17 August 2026](2026-08-17)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Metformin dosing for antipsychotic weight gain ]]( claude--Metformin dosing for antipsychotic weight gain--d3435ae4 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 17 August 2026: <Means>$[[ Metformin dosing for antipsychotic weight gain ]]( claude--Metformin dosing for antipsychotic weight gain--d3435ae4 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
