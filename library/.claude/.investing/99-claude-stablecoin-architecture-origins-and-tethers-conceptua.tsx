import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--stablecoin-architecture-origins-and-tethers-conceptual-linea--fea3a58f/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--stablecoin-architecture-origins-and-tethers-conceptual-linea--fea3a58f/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[4 August 2026](2026-08-04)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Stablecoin architecture origins and Tether's conceptual lineage ]]( claude--Stablecoin architecture origins and Tether's conceptual lineage--fea3a58f )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 4 August 2026: <Means>$[[ Stablecoin architecture origins and Tether's conceptual lineage ]]( claude--Stablecoin architecture origins and Tether's conceptual lineage--fea3a58f )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
