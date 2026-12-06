import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--srt-questions-and-overview--0a98de70/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--srt-questions-and-overview--0a98de70/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[4 November 2025](2025-11-04)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ SRT questions and overview ]]( claude--SRT questions and overview--0a98de70 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 4 November 2025: <Means>$[[ SRT questions and overview ]]( claude--SRT questions and overview--0a98de70 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
