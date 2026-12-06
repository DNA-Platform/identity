import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--batch-script-to-list-folder-images--575fa73b/.cover.tsx';
import { chapter as TheSynopsis } from './claude--batch-script-to-list-folder-images--575fa73b/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>December 2025</Part>
        <Dated>
            <Date>[17 December 2025](2025-12-17)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Batch script to list folder images ]]( claude--Batch script to list folder images--575fa73b )</Title>
        <Paragraph>
            <Caption />
            A conversation, 268 exchanges: <Means>$[[ Batch script to list folder images ]]( claude--Batch script to list folder images--575fa73b )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
