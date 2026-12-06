import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--preparing-custody-case-communication-for-lawyers--e5737827/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--preparing-custody-case-communication-for-lawyers--e5737827/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[18 January 2026](2026-01-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Preparing custody case communication for lawyers ]]( claude--Preparing custody case communication for lawyers--e5737827 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 18 January 2026: <Means>$[[ Preparing custody case communication for lawyers ]]( claude--Preparing custody case communication for lawyers--e5737827 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
