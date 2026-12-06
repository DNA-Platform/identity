import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--fiverr-chat-pdf-conversion--7ea7a502/.cover.tsx';
import { chapter as TheSynopsis } from './claude--fiverr-chat-pdf-conversion--7ea7a502/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>August 2025</Part>
        <Dated>
            <Date>[27 August 2025](2025-08-27)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Fiverr Chat PDF Conversion ]]( claude--Fiverr Chat PDF Conversion--7ea7a502 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 6 exchanges: <Means>$[[ Fiverr Chat PDF Conversion ]]( claude--Fiverr Chat PDF Conversion--7ea7a502 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
