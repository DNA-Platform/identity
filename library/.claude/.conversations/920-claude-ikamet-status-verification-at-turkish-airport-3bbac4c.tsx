import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--ikamet-status-verification-at-turkish-airport--3bbac4ce/.cover.tsx';
import { chapter as TheSynopsis } from './claude--ikamet-status-verification-at-turkish-airport--3bbac4ce/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[31 January 2026](2026-01-31)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Ikamet status verification at Turkish airport ]]( claude--Ikamet status verification at Turkish airport--3bbac4ce )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Ikamet status verification at Turkish airport ]]( claude--Ikamet status verification at Turkish airport--3bbac4ce )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
