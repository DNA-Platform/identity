import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--chemistry-framework-react-analysis--18095d02/.cover.tsx';
import { chapter as TheSynopsis } from './claude--chemistry-framework-react-analysis--18095d02/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>September 2025</Part>
        <Dated>
            <Date>[9 September 2025](2025-09-09)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Chemistry Framework React Analysis ]]( claude--Chemistry Framework React Analysis--18095d02 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 240 exchanges: <Means>$[[ Chemistry Framework React Analysis ]]( claude--Chemistry Framework React Analysis--18095d02 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
