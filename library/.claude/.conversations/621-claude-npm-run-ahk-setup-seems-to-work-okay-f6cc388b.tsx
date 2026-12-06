import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--npm-run-ahk-setup-seems-to-work-okay--f6cc388b/.cover.tsx';
import { chapter as TheSynopsis } from './claude--npm-run-ahk-setup-seems-to-work-okay--f6cc388b/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2025</Part>
        <Dated>
            <Date>[13 March 2025](2025-03-13)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ npm run ahk:setup seems to work okay: ]]( claude--npm run ahk:setup seems to work okay:--f6cc388b )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ npm run ahk:setup seems to work okay: ]]( claude--npm run ahk:setup seems to work okay:--f6cc388b )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
