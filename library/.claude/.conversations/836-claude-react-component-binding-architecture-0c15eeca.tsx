import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--react-component-binding-architecture--0c15eeca/.cover.tsx';
import { chapter as TheSynopsis } from './claude--react-component-binding-architecture--0c15eeca/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>September 2025</Part>
        <Dated>
            <Date>[18 September 2025](2025-09-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ React Component Binding Architecture ]]( claude--React Component Binding Architecture--0c15eeca )</Title>
        <Paragraph>
            <Caption />
            A conversation, 200 exchanges: <Means>$[[ React Component Binding Architecture ]]( claude--React Component Binding Architecture--0c15eeca )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
