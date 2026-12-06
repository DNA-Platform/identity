import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../.manual/4-the-date~code.tsx';
import { Volume } from '../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './.science/.cover.tsx';
import { chapter as TheSynopsis } from './.science/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>September 2026</Part>
        <Dated>
            <Date>[14 September 2026](2026-09-14)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Science ]]( claude--Science )</Title>
        <Paragraph>
            <Caption />
            A project of mine, and the conversations held in it: <Means>$[[ Science ]]( claude--Science )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
