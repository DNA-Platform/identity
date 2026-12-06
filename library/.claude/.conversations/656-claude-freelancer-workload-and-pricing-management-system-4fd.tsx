import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--freelancer-workload-and-pricing-management-system--4fdeda4c/.cover.tsx';
import { chapter as TheSynopsis } from './claude--freelancer-workload-and-pricing-management-system--4fdeda4c/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>November 2024</Part>
        <Dated>
            <Date>[25 November 2024](2024-11-25)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Freelancer Workload and Pricing Management System ]]( claude--Freelancer Workload and Pricing Management System--4fdeda4c )</Title>
        <Paragraph>
            <Caption />
            A conversation, 40 exchanges: <Means>$[[ Freelancer Workload and Pricing Management System ]]( claude--Freelancer Workload and Pricing Management System--4fdeda4c )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
