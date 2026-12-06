import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--animated-rotating-and-scaling-rose-svg--a9d87661/.cover.tsx';
import { chapter as TheSynopsis } from './claude--animated-rotating-and-scaling-rose-svg--a9d87661/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2025</Part>
        <Dated>
            <Date>[9 March 2025](2025-03-09)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Animated Rotating and Scaling Rose SVG ]]( claude--Animated Rotating and Scaling Rose SVG--a9d87661 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 28 exchanges: <Means>$[[ Animated Rotating and Scaling Rose SVG ]]( claude--Animated Rotating and Scaling Rose SVG--a9d87661 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
