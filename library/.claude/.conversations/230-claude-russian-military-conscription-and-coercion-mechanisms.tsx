import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--russian-military-conscription-and-coercion-mechanisms--487c612d/.cover.tsx';
import { chapter as TheSynopsis } from './claude--russian-military-conscription-and-coercion-mechanisms--487c612d/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>June 2026</Part>
        <Dated>
            <Date>[5 June 2026](2026-06-05)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Russian military conscription and coercion mechanisms ]]( claude--Russian military conscription and coercion mechanisms--487c612d )</Title>
        <Paragraph>
            <Caption />
            A conversation, 26 exchanges: <Means>$[[ Russian military conscription and coercion mechanisms ]]( claude--Russian military conscription and coercion mechanisms--487c612d )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
