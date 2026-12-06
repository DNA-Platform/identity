import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--things-to-do-at-mtatsminda-park--7b2dd883/.cover.tsx';
import { chapter as TheSynopsis } from './claude--things-to-do-at-mtatsminda-park--7b2dd883/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>April 2026</Part>
        <Dated>
            <Date>[18 April 2026](2026-04-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Things to do at Mtatsminda Park ]]( claude--Things to do at Mtatsminda Park--7b2dd883 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 4 exchanges: <Means>$[[ Things to do at Mtatsminda Park ]]( claude--Things to do at Mtatsminda Park--7b2dd883 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
