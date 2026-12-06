import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--credo-bank-expat-branch-address-tbilisi--4db62574/.cover.tsx';
import { chapter as TheSynopsis } from './claude--credo-bank-expat-branch-address-tbilisi--4db62574/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>April 2026</Part>
        <Dated>
            <Date>[1 April 2026](2026-04-01)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Credo bank expat branch address Tbilisi ]]( claude--Credo bank expat branch address Tbilisi--4db62574 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Credo bank expat branch address Tbilisi ]]( claude--Credo bank expat branch address Tbilisi--4db62574 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
