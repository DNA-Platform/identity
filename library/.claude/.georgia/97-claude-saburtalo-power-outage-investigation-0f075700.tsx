import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--saburtalo-power-outage-investigation--0f075700/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--saburtalo-power-outage-investigation--0f075700/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[23 July 2026](2026-07-23)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Saburtalo power outage investigation ]]( claude--Saburtalo power outage investigation--0f075700 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 23 July 2026: <Means>$[[ Saburtalo power outage investigation ]]( claude--Saburtalo power outage investigation--0f075700 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
