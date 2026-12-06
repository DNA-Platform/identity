import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--georgian-colleagues-name-and-career-background--dfceb666/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--georgian-colleagues-name-and-career-background--dfceb666/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[19 July 2026](2026-07-19)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Georgian colleague's name and career background ]]( claude--Georgian colleague's name and career background--dfceb666 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 19 July 2026: <Means>$[[ Georgian colleague's name and career background ]]( claude--Georgian colleague's name and career background--dfceb666 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
