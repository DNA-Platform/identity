import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--preparing-for-ssa-disability-hearing-with-bipolar-type-i--ef78ee8e/.cover.tsx';
import { chapter as TheSynopsis } from './claude--preparing-for-ssa-disability-hearing-with-bipolar-type-i--ef78ee8e/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>April 2026</Part>
        <Dated>
            <Date>[29 April 2026](2026-04-29)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Preparing for SSA disability hearing with bipolar type I ]]( claude--Preparing for SSA disability hearing with bipolar type I--ef78ee8e )</Title>
        <Paragraph>
            <Caption />
            A conversation, 236 exchanges: <Means>$[[ Preparing for SSA disability hearing with bipolar type I ]]( claude--Preparing for SSA disability hearing with bipolar type I--ef78ee8e )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
