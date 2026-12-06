import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--trumps-china-election-data-breach-claims--ae37df8c/.cover.tsx';
import { chapter as TheSynopsis } from './claude--trumps-china-election-data-breach-claims--ae37df8c/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>July 2026</Part>
        <Dated>
            <Date>[17 July 2026](2026-07-17)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Trump's China election data breach claims ]]( claude--Trump's China election data breach claims--ae37df8c )</Title>
        <Paragraph>
            <Caption />
            A conversation, 30 exchanges: <Means>$[[ Trump's China election data breach claims ]]( claude--Trump's China election data breach claims--ae37df8c )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
