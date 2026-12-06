import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--verifying-openai-report-authenticity--3f7e9877/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--verifying-openai-report-authenticity--3f7e9877/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[17 September 2026](2026-09-17)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Verifying OpenAI report authenticity ]]( claude--Verifying OpenAI report authenticity--3f7e9877 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 17 September 2026: <Means>$[[ Verifying OpenAI report authenticity ]]( claude--Verifying OpenAI report authenticity--3f7e9877 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
