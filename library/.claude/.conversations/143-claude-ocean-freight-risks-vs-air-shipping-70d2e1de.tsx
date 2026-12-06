import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--ocean-freight-risks-vs-air-shipping--70d2e1de/.cover.tsx';
import { chapter as TheSynopsis } from './claude--ocean-freight-risks-vs-air-shipping--70d2e1de/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[4 May 2026](2026-05-04)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Ocean freight risks vs air shipping ]]( claude--Ocean freight risks vs air shipping--70d2e1de )</Title>
        <Paragraph>
            <Caption />
            A conversation, 4 exchanges: <Means>$[[ Ocean freight risks vs air shipping ]]( claude--Ocean freight risks vs air shipping--70d2e1de )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
