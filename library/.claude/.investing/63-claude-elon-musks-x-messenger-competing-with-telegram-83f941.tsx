import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--elon-musks-x-messenger-competing-with-telegram--83f9413b/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--elon-musks-x-messenger-competing-with-telegram--83f9413b/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[13 April 2026](2026-04-13)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Elon Musk's X messenger competing with Telegram ]]( claude--Elon Musk's X messenger competing with Telegram--83f9413b )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 13 April 2026: <Means>$[[ Elon Musk's X messenger competing with Telegram ]]( claude--Elon Musk's X messenger competing with Telegram--83f9413b )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
