import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[12 October 2025](2025-10-12)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Gödel through Goldbach: Semantics and Induction ]]( claude--Gödel through Goldbach: Semantics and Induction--d3b441a9 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 12 October 2025: <Means>$[[ Gödel through Goldbach: Semantics and Induction ]]( claude--Gödel through Goldbach: Semantics and Induction--d3b441a9 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
