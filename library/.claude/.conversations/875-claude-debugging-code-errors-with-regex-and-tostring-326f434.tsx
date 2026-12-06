import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--debugging-code-errors-with-regex-and-tostring--326f434c/.cover.tsx';
import { chapter as TheSynopsis } from './claude--debugging-code-errors-with-regex-and-tostring--326f434c/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>November 2025</Part>
        <Dated>
            <Date>[4 November 2025](2025-11-04)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Debugging code errors with regex and toString ]]( claude--Debugging code errors with regex and toString--326f434c )</Title>
        <Paragraph>
            <Caption />
            A conversation, 10 exchanges: <Means>$[[ Debugging code errors with regex and toString ]]( claude--Debugging code errors with regex and toString--326f434c )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
