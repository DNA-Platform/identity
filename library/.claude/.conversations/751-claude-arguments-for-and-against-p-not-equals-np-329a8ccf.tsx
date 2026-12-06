import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--arguments-for-and-against-p-not-equals-np--329a8ccf/.cover.tsx';
import { chapter as TheSynopsis } from './claude--arguments-for-and-against-p-not-equals-np--329a8ccf/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>June 2026</Part>
        <Dated>
            <Date>[21 June 2026](2026-06-21)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Arguments for and against P ≠ NP ]]( claude--Arguments for and against P ≠ NP--329a8ccf )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Arguments for and against P ≠ NP ]]( claude--Arguments for and against P ≠ NP--329a8ccf )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
