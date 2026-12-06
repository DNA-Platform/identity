import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--doug-and-anas-recursive-universe--5d5653bc/.cover.tsx';
import { chapter as TheSynopsis } from './claude--doug-and-anas-recursive-universe--5d5653bc/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2025</Part>
        <Dated>
            <Date>[28 March 2025](2025-03-28)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Doug &amp; Ana's Recursive Universe ]]( claude--Doug &amp; Ana's Recursive Universe--5d5653bc )</Title>
        <Paragraph>
            <Caption />
            A conversation, 58 exchanges: <Means>$[[ Doug &amp; Ana's Recursive Universe ]]( claude--Doug &amp; Ana's Recursive Universe--5d5653bc )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
