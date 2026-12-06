import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--protecting-children-from-psychological-harm-in-abusive-situa--23e95ec1/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--protecting-children-from-psychological-harm-in-abusive-situa--23e95ec1/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[18 January 2026](2026-01-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Protecting children from psychological harm in abusive situations ]]( claude--Protecting children from psychological harm in abusive situations--23e95ec1 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 18 January 2026: <Means>$[[ Protecting children from psychological harm in abusive situations ]]( claude--Protecting children from psychological harm in abusive situations--23e95ec1 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
