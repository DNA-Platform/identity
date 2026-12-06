import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--yotelair-istanbul-airport-transit-hotel--5747495d/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--yotelair-istanbul-airport-transit-hotel--5747495d/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[8 January 2026](2026-01-08)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Yotelair Istanbul airport transit hotel ]]( claude--Yotelair Istanbul airport transit hotel--5747495d )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 8 January 2026: <Means>$[[ Yotelair Istanbul airport transit hotel ]]( claude--Yotelair Istanbul airport transit hotel--5747495d )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
