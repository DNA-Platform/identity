import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--restarting-boiler-for-hot-water--a4be40dc/.cover.tsx';
import { chapter as TheSynopsis } from './claude--restarting-boiler-for-hot-water--a4be40dc/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[19 February 2026](2026-02-19)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Restarting boiler for hot water ]]( claude--Restarting boiler for hot water--a4be40dc )</Title>
        <Paragraph>
            <Caption />
            A conversation, 6 exchanges: <Means>$[[ Restarting boiler for hot water ]]( claude--Restarting boiler for hot water--a4be40dc )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
