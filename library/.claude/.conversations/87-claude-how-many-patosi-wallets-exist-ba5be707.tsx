import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--how-many-patosi-wallets-exist--ba5be707/.cover.tsx';
import { chapter as TheSynopsis } from './claude--how-many-patosi-wallets-exist--ba5be707/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[31 January 2026](2026-01-31)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ How many patosi wallets exist… ]]( claude--How many patosi wallets exist…--ba5be707 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 190 exchanges: <Means>$[[ How many patosi wallets exist… ]]( claude--How many patosi wallets exist…--ba5be707 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
