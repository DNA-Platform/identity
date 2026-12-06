import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--formal-definition-of-the-tla--67afd096/.cover.tsx';
import { chapter as TheSynopsis } from './claude--formal-definition-of-the-tla--67afd096/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2025</Part>
        <Dated>
            <Date>[17 March 2025](2025-03-17)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Formal Definition of the TLA ]]( claude--Formal Definition of the TLA--67afd096 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 212 exchanges: <Means>$[[ Formal Definition of the TLA ]]( claude--Formal Definition of the TLA--67afd096 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
