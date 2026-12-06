import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--georgia-online-apps--a649d064/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--georgia-online-apps--a649d064/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[9 January 2026](2026-01-09)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Georgia Online Apps ]]( claude--Georgia Online Apps--a649d064 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 9 January 2026: <Means>$[[ Georgia Online Apps ]]( claude--Georgia Online Apps--a649d064 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
