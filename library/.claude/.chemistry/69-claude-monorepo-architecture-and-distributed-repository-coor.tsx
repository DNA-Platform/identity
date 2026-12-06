import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--monorepo-architecture-and-distributed-repository-coordinatio--b0a794ce/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--monorepo-architecture-and-distributed-repository-coordinatio--b0a794ce/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[12 March 2026](2026-03-12)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Monorepo architecture and distributed repository coordination ]]( claude--Monorepo architecture and distributed repository coordination--b0a794ce )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 12 March 2026: <Means>$[[ Monorepo architecture and distributed repository coordination ]]( claude--Monorepo architecture and distributed repository coordination--b0a794ce )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
