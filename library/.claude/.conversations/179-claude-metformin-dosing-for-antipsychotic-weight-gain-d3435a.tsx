import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--metformin-dosing-for-antipsychotic-weight-gain--d3435ae4/.cover.tsx';
import { chapter as TheSynopsis } from './claude--metformin-dosing-for-antipsychotic-weight-gain--d3435ae4/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>August 2026</Part>
        <Dated>
            <Date>[17 August 2026](2026-08-17)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Metformin dosing for antipsychotic weight gain ]]( claude--Metformin dosing for antipsychotic weight gain--d3435ae4 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Metformin dosing for antipsychotic weight gain ]]( claude--Metformin dosing for antipsychotic weight gain--d3435ae4 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
