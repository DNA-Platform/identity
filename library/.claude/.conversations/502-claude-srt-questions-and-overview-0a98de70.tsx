import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--srt-questions-and-overview--0a98de70/.cover.tsx';
import { chapter as TheSynopsis } from './claude--srt-questions-and-overview--0a98de70/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>November 2025</Part>
        <Dated>
            <Date>[21 November 2025](2025-11-21)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ SRT questions and overview ]]( claude--SRT questions and overview--0a98de70 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 78 exchanges: <Means>$[[ SRT questions and overview ]]( claude--SRT questions and overview--0a98de70 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
