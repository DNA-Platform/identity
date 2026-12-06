import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--ton-and-tonx-17-percent-decline-beta-vs-idiosyncratic-driver--a4e6d89e/.cover.tsx';
import { chapter as TheSynopsis } from './claude--ton-and-tonx-17-percent-decline-beta-vs-idiosyncratic-driver--a4e6d89e/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>June 2026</Part>
        <Dated>
            <Date>[5 June 2026](2026-06-05)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ TON and TONX 17% decline: beta vs idiosyncratic drivers ]]( claude--TON and TONX 17% decline: beta vs idiosyncratic drivers--a4e6d89e )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ TON and TONX 17% decline: beta vs idiosyncratic drivers ]]( claude--TON and TONX 17% decline: beta vs idiosyncratic drivers--a4e6d89e )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
