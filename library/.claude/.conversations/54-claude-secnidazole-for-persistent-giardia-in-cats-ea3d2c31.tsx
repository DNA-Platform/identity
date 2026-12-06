import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--secnidazole-for-persistent-giardia-in-cats--ea3d2c31/.cover.tsx';
import { chapter as TheSynopsis } from './claude--secnidazole-for-persistent-giardia-in-cats--ea3d2c31/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[9 February 2026](2026-02-09)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Secnidazole for persistent giardia in cats ]]( claude--Secnidazole for persistent giardia in cats--ea3d2c31 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 89 exchanges: <Means>$[[ Secnidazole for persistent giardia in cats ]]( claude--Secnidazole for persistent giardia in cats--ea3d2c31 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
