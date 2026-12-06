import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--simplifying-architecture-explanation-for-the-team--0954e165/.cover.tsx';
import { chapter as TheSynopsis } from './claude--simplifying-architecture-explanation-for-the-team--0954e165/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>June 2026</Part>
        <Dated>
            <Date>[18 June 2026](2026-06-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Simplifying architecture explanation for the team ]]( claude--Simplifying architecture explanation for the team--0954e165 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 6 exchanges: <Means>$[[ Simplifying architecture explanation for the team ]]( claude--Simplifying architecture explanation for the team--0954e165 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
