import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--rescheduling-fedex-delivery-to-tbilisi--9e6c3434/.cover.tsx';
import { chapter as TheSynopsis } from './claude--rescheduling-fedex-delivery-to-tbilisi--9e6c3434/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>June 2026</Part>
        <Dated>
            <Date>[7 June 2026](2026-06-07)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Rescheduling FedEx delivery to Tbilisi ]]( claude--Rescheduling FedEx delivery to Tbilisi--9e6c3434 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 12 exchanges: <Means>$[[ Rescheduling FedEx delivery to Tbilisi ]]( claude--Rescheduling FedEx delivery to Tbilisi--9e6c3434 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
