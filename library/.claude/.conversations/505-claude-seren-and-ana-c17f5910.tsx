import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--seren-and-ana--c17f5910/.cover.tsx';
import { chapter as TheSynopsis } from './claude--seren-and-ana--c17f5910/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>December 2025</Part>
        <Dated>
            <Date>[12 December 2025](2025-12-12)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Seren &amp; Ana ]]( claude--Seren &amp; Ana--c17f5910 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 86 exchanges: <Means>$[[ Seren &amp; Ana ]]( claude--Seren &amp; Ana--c17f5910 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
