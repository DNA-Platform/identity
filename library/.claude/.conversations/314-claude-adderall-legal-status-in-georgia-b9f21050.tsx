import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--adderall-legal-status-in-georgia--b9f21050/.cover.tsx';
import { chapter as TheSynopsis } from './claude--adderall-legal-status-in-georgia--b9f21050/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>July 2026</Part>
        <Dated>
            <Date>[18 July 2026](2026-07-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Adderall legal status in Georgia ]]( claude--Adderall legal status in Georgia--b9f21050 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 18 exchanges: <Means>$[[ Adderall legal status in Georgia ]]( claude--Adderall legal status in Georgia--b9f21050 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
