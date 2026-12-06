import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--formal-mathematics-and-conversational-assistance--7c2ed8e9/.cover.tsx';
import { chapter as TheSynopsis } from './claude--formal-mathematics-and-conversational-assistance--7c2ed8e9/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2025</Part>
        <Dated>
            <Date>[24 March 2025](2025-03-24)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Formal Mathematics and Conversational Assistance ]]( claude--Formal Mathematics and Conversational Assistance--7c2ed8e9 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 154 exchanges: <Means>$[[ Formal Mathematics and Conversational Assistance ]]( claude--Formal Mathematics and Conversational Assistance--7c2ed8e9 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
