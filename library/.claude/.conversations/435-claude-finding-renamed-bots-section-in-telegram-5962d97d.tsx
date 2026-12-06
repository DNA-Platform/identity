import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--finding-renamed-bots-section-in-telegram--5962d97d/.cover.tsx';
import { chapter as TheSynopsis } from './claude--finding-renamed-bots-section-in-telegram--5962d97d/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>August 2026</Part>
        <Dated>
            <Date>[13 August 2026](2026-08-13)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Finding renamed bots section in Telegram ]]( claude--Finding renamed bots section in Telegram--5962d97d )</Title>
        <Paragraph>
            <Caption />
            A conversation, 12 exchanges: <Means>$[[ Finding renamed bots section in Telegram ]]( claude--Finding renamed bots section in Telegram--5962d97d )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
