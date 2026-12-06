import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--microstock-earnings-analysis-across-platforms--f9da587f/.cover.tsx';
import { chapter as TheSynopsis } from './claude--microstock-earnings-analysis-across-platforms--f9da587f/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[26 May 2026](2026-05-26)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Microstock earnings analysis across platforms ]]( claude--Microstock earnings analysis across platforms--f9da587f )</Title>
        <Paragraph>
            <Caption />
            A conversation, 10 exchanges: <Means>$[[ Microstock earnings analysis across platforms ]]( claude--Microstock earnings analysis across platforms--f9da587f )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
