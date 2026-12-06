import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--russian-keyboard-stickers-in-tbilisi--2e947e7f/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--russian-keyboard-stickers-in-tbilisi--2e947e7f/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[31 January 2026](2026-01-31)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Russian keyboard stickers in Tbilisi ]]( claude--Russian keyboard stickers in Tbilisi--2e947e7f )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 31 January 2026: <Means>$[[ Russian keyboard stickers in Tbilisi ]]( claude--Russian keyboard stickers in Tbilisi--2e947e7f )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
