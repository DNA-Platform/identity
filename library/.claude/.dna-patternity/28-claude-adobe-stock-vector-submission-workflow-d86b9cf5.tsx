import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--adobe-stock-vector-submission-workflow--d86b9cf5/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--adobe-stock-vector-submission-workflow--d86b9cf5/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[8 March 2026](2026-03-08)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Adobe Stock vector submission workflow ]]( claude--Adobe Stock vector submission workflow--d86b9cf5 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 8 March 2026: <Means>$[[ Adobe Stock vector submission workflow ]]( claude--Adobe Stock vector submission workflow--d86b9cf5 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
