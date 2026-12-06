import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--russian-military-conscription-and-coercion-mechanisms--487c612d/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--russian-military-conscription-and-coercion-mechanisms--487c612d/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[4 June 2026](2026-06-04)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Russian military conscription and coercion mechanisms ]]( claude--Russian military conscription and coercion mechanisms--487c612d )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 4 June 2026: <Means>$[[ Russian military conscription and coercion mechanisms ]]( claude--Russian military conscription and coercion mechanisms--487c612d )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
