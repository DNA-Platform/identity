import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--configuring-a-react-app-as-an-internal-tool--7949712c/.cover.tsx';
import { chapter as TheSynopsis } from './claude--configuring-a-react-app-as-an-internal-tool--7949712c/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>April 2025</Part>
        <Dated>
            <Date>[1 April 2025](2025-04-01)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Configuring a React App as an Internal Tool ]]( claude--Configuring a React App as an Internal Tool--7949712c )</Title>
        <Paragraph>
            <Caption />
            A conversation, 78 exchanges: <Means>$[[ Configuring a React App as an Internal Tool ]]( claude--Configuring a React App as an Internal Tool--7949712c )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
