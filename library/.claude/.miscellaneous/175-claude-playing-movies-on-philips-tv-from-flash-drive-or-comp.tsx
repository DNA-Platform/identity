import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--playing-movies-on-philips-tv-from-flash-drive-or-computer--76140f14/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--playing-movies-on-philips-tv-from-flash-drive-or-computer--76140f14/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[12 July 2026](2026-07-12)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Playing movies on Philips TV from flash drive or computer ]]( claude--Playing movies on Philips TV from flash drive or computer--76140f14 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 12 July 2026: <Means>$[[ Playing movies on Philips TV from flash drive or computer ]]( claude--Playing movies on Philips TV from flash drive or computer--76140f14 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
