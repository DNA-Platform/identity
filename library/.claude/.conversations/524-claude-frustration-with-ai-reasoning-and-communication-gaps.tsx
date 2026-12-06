import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--frustration-with-ai-reasoning-and-communication-gaps--7c357b9a/.cover.tsx';
import { chapter as TheSynopsis } from './claude--frustration-with-ai-reasoning-and-communication-gaps--7c357b9a/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>June 2026</Part>
        <Dated>
            <Date>[17 June 2026](2026-06-17)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Frustration with AI reasoning and communication gaps ]]( claude--Frustration with AI reasoning and communication gaps--7c357b9a )</Title>
        <Paragraph>
            <Caption />
            A conversation, 48 exchanges: <Means>$[[ Frustration with AI reasoning and communication gaps ]]( claude--Frustration with AI reasoning and communication gaps--7c357b9a )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
