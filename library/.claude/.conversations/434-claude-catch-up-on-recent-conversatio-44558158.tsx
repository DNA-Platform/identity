import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--catch-up-on-recent-conversatio--44558158/.cover.tsx';
import { chapter as TheSynopsis } from './claude--catch-up-on-recent-conversatio--44558158/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>August 2026</Part>
        <Dated>
            <Date>[18 August 2026](2026-08-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Catch up on recent conversatio… ]]( claude--Catch up on recent conversatio…--44558158 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 18 exchanges: <Means>$[[ Catch up on recent conversatio… ]]( claude--Catch up on recent conversatio…--44558158 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
