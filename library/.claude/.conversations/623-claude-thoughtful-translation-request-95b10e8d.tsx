import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--thoughtful-translation-request--95b10e8d/.cover.tsx';
import { chapter as TheSynopsis } from './claude--thoughtful-translation-request--95b10e8d/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2025</Part>
        <Dated>
            <Date>[12 March 2025](2025-03-12)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Thoughtful Translation Request ]]( claude--Thoughtful Translation Request--95b10e8d )</Title>
        <Paragraph>
            <Caption />
            A conversation, 4 exchanges: <Means>$[[ Thoughtful Translation Request ]]( claude--Thoughtful Translation Request--95b10e8d )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
