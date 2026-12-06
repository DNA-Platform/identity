import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--chemistry-framework-design-exploration--e4993df3/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--chemistry-framework-design-exploration--e4993df3/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[18 October 2025](2025-10-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ $Chemistry framework design exploration ]]( claude--$Chemistry framework design exploration--e4993df3 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 18 October 2025: <Means>$[[ $Chemistry framework design exploration ]]( claude--$Chemistry framework design exploration--e4993df3 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
