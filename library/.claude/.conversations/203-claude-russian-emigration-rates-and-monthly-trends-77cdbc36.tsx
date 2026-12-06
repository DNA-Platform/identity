import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--russian-emigration-rates-and-monthly-trends--77cdbc36/.cover.tsx';
import { chapter as TheSynopsis } from './claude--russian-emigration-rates-and-monthly-trends--77cdbc36/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[19 January 2026](2026-01-19)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Russian emigration rates and monthly trends ]]( claude--Russian emigration rates and monthly trends--77cdbc36 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 18 exchanges: <Means>$[[ Russian emigration rates and monthly trends ]]( claude--Russian emigration rates and monthly trends--77cdbc36 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
