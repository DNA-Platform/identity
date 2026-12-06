import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--identifying-satoshi-nakamoto-through-technical-fingerprints--951d18a9/.cover.tsx';
import { chapter as TheSynopsis } from './claude--identifying-satoshi-nakamoto-through-technical-fingerprints--951d18a9/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[11 January 2026](2026-01-11)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Identifying Satoshi Nakamoto through technical fingerprints ]]( claude--Identifying Satoshi Nakamoto through technical fingerprints--951d18a9 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 14 exchanges: <Means>$[[ Identifying Satoshi Nakamoto through technical fingerprints ]]( claude--Identifying Satoshi Nakamoto through technical fingerprints--951d18a9 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
