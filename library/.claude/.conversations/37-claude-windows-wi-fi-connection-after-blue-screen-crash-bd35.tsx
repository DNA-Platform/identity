import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--windows-wi-fi-connection-after-blue-screen-crash--bd351e7f/.cover.tsx';
import { chapter as TheSynopsis } from './claude--windows-wi-fi-connection-after-blue-screen-crash--bd351e7f/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[14 January 2026](2026-01-14)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Windows Wi-Fi connection after blue screen crash ]]( claude--Windows Wi-Fi connection after blue screen crash--bd351e7f )</Title>
        <Paragraph>
            <Caption />
            A conversation, 20 exchanges: <Means>$[[ Windows Wi-Fi connection after blue screen crash ]]( claude--Windows Wi-Fi connection after blue screen crash--bd351e7f )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
