import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--type-systems-and-inheritance-formalism--ab0b8d4d/.cover.tsx';
import { chapter as TheSynopsis } from './claude--type-systems-and-inheritance-formalism--ab0b8d4d/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[9 February 2026](2026-02-09)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Type systems and inheritance formalism ]]( claude--Type systems and inheritance formalism--ab0b8d4d )</Title>
        <Paragraph>
            <Caption />
            A conversation, 65 exchanges: <Means>$[[ Type systems and inheritance formalism ]]( claude--Type systems and inheritance formalism--ab0b8d4d )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
