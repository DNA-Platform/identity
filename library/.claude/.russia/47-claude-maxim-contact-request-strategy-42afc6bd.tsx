import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--maxim-contact-request-strategy--42afc6bd/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--maxim-contact-request-strategy--42afc6bd/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[8 October 2026](2026-10-08)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Maxim contact request strategy ]]( claude--Maxim contact request strategy--42afc6bd )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 8 October 2026: <Means>$[[ Maxim contact request strategy ]]( claude--Maxim contact request strategy--42afc6bd )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
