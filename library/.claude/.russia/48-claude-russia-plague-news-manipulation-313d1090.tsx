import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--russia-plague-news-manipulation--313d1090/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--russia-plague-news-manipulation--313d1090/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[6 October 2026](2026-10-06)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Russia plague news manipulation ]]( claude--Russia plague news manipulation--313d1090 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 6 October 2026: <Means>$[[ Russia plague news manipulation ]]( claude--Russia plague news manipulation--313d1090 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
