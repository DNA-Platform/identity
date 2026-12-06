import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--referential-semantics-for-objective-mechanics--03d00b2c/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--referential-semantics-for-objective-mechanics--03d00b2c/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[24 February 2026](2026-02-24)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Referential Semantics for Objective Mechanics ]]( claude--Referential Semantics for Objective Mechanics--03d00b2c )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 24 February 2026: <Means>$[[ Referential Semantics for Objective Mechanics ]]( claude--Referential Semantics for Objective Mechanics--03d00b2c )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
