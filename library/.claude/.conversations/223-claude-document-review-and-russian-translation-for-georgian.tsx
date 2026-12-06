import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--document-review-and-russian-translation-for-georgian-law-fir--331de7f9/.cover.tsx';
import { chapter as TheSynopsis } from './claude--document-review-and-russian-translation-for-georgian-law-fir--331de7f9/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2026</Part>
        <Dated>
            <Date>[24 March 2026](2026-03-24)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Document review and Russian translation for Georgian law firm ]]( claude--Document review and Russian translation for Georgian law firm--331de7f9 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 20 exchanges: <Means>$[[ Document review and Russian translation for Georgian law firm ]]( claude--Document review and Russian translation for Georgian law firm--331de7f9 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
