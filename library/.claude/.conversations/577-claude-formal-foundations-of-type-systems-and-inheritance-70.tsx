import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--formal-foundations-of-type-systems-and-inheritance--705afcd4/.cover.tsx';
import { chapter as TheSynopsis } from './claude--formal-foundations-of-type-systems-and-inheritance--705afcd4/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[8 February 2026](2026-02-08)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Formal foundations of type systems and inheritance ]]( claude--Formal foundations of type systems and inheritance--705afcd4 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 10 exchanges: <Means>$[[ Formal foundations of type systems and inheritance ]]( claude--Formal foundations of type systems and inheritance--705afcd4 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
