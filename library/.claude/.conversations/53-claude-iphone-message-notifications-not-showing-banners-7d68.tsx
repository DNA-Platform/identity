import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--iphone-message-notifications-not-showing-banners--7d6837be/.cover.tsx';
import { chapter as TheSynopsis } from './claude--iphone-message-notifications-not-showing-banners--7d6837be/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[23 January 2026](2026-01-23)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ iPhone message notifications not showing banners ]]( claude--iPhone message notifications not showing banners--7d6837be )</Title>
        <Paragraph>
            <Caption />
            A conversation, 26 exchanges: <Means>$[[ iPhone message notifications not showing banners ]]( claude--iPhone message notifications not showing banners--7d6837be )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
