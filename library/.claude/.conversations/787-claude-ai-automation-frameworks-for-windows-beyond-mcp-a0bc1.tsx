import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--ai-automation-frameworks-for-windows-beyond-mcp--a0bc19de/.cover.tsx';
import { chapter as TheSynopsis } from './claude--ai-automation-frameworks-for-windows-beyond-mcp--a0bc19de/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>June 2026</Part>
        <Dated>
            <Date>[16 June 2026](2026-06-16)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ AI automation frameworks for Windows beyond MCP ]]( claude--AI automation frameworks for Windows beyond MCP--a0bc19de )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ AI automation frameworks for Windows beyond MCP ]]( claude--AI automation frameworks for Windows beyond MCP--a0bc19de )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
