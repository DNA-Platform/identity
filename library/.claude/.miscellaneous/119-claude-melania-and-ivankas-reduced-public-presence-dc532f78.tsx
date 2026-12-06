import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--melania-and-ivankas-reduced-public-presence--dc532f78/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--melania-and-ivankas-reduced-public-presence--dc532f78/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[2 April 2026](2026-04-02)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Melania and Ivanka's reduced public presence ]]( claude--Melania and Ivanka's reduced public presence--dc532f78 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 2 April 2026: <Means>$[[ Melania and Ivanka's reduced public presence ]]( claude--Melania and Ivanka's reduced public presence--dc532f78 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
