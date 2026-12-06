import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--concealing-childrens-location-in-russian-custody-dispute--ee687ce7/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--concealing-childrens-location-in-russian-custody-dispute--ee687ce7/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[19 January 2026](2026-01-19)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Concealing children's location in Russian custody dispute ]]( claude--Concealing children's location in Russian custody dispute--ee687ce7 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 19 January 2026: <Means>$[[ Concealing children's location in Russian custody dispute ]]( claude--Concealing children's location in Russian custody dispute--ee687ce7 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
