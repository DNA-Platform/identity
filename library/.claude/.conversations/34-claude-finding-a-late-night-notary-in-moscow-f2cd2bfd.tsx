import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--finding-a-late-night-notary-in-moscow--f2cd2bfd/.cover.tsx';
import { chapter as TheSynopsis } from './claude--finding-a-late-night-notary-in-moscow--f2cd2bfd/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[11 January 2026](2026-01-11)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Finding a late-night notary in Moscow ]]( claude--Finding a late-night notary in Moscow--f2cd2bfd )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Finding a late-night notary in Moscow ]]( claude--Finding a late-night notary in Moscow--f2cd2bfd )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
