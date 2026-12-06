import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--temporary-rental-sites-in-tbilisi--bdc57530/.cover.tsx';
import { chapter as TheSynopsis } from './claude--temporary-rental-sites-in-tbilisi--bdc57530/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[27 January 2026](2026-01-27)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Temporary rental sites in Tbilisi ]]( claude--Temporary rental sites in Tbilisi--bdc57530 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Temporary rental sites in Tbilisi ]]( claude--Temporary rental sites in Tbilisi--bdc57530 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
