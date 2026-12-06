import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--look-up-mei-and-metamer-analysis--2fa8f692/.cover.tsx';
import { chapter as TheSynopsis } from './claude--look-up-mei-and-metamer-analysis--2fa8f692/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>July 2026</Part>
        <Dated>
            <Date>[27 July 2026](2026-07-27)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Look up MEI and metamer analysis. ]]( claude--Look up MEI and metamer analysis..--2fa8f692 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Look up MEI and metamer analysis. ]]( claude--Look up MEI and metamer analysis..--2fa8f692 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
