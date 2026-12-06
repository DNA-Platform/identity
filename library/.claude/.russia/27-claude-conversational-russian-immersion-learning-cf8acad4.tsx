import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--conversational-russian-immersion-learning--cf8acad4/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--conversational-russian-immersion-learning--cf8acad4/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[6 March 2026](2026-03-06)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Conversational Russian immersion learning ]]( claude--Conversational Russian immersion learning--cf8acad4 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 6 March 2026: <Means>$[[ Conversational Russian immersion learning ]]( claude--Conversational Russian immersion learning--cf8acad4 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
