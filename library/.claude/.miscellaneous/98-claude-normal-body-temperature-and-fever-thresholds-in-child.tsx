import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--normal-body-temperature-and-fever-thresholds-in-children--0f928900/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--normal-body-temperature-and-fever-thresholds-in-children--0f928900/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[26 February 2026](2026-02-26)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Normal body temperature and fever thresholds in children ]]( claude--Normal body temperature and fever thresholds in children--0f928900 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 26 February 2026: <Means>$[[ Normal body temperature and fever thresholds in children ]]( claude--Normal body temperature and fever thresholds in children--0f928900 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
