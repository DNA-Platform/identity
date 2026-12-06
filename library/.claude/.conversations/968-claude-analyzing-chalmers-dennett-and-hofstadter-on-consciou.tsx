import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--analyzing-chalmers-dennett-and-hofstadter-on-consciousness-a--586e07a1/.cover.tsx';
import { chapter as TheSynopsis } from './claude--analyzing-chalmers-dennett-and-hofstadter-on-consciousness-a--586e07a1/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>May 2026</Part>
        <Dated>
            <Date>[28 May 2026](2026-05-28)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Analyzing Chalmers, Dennett, and Hofstadter on consciousness and ontology ]]( claude--Analyzing Chalmers, Dennett, and Hofstadter on consciousness and ontology--586e07a1 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 92 exchanges: <Means>$[[ Analyzing Chalmers, Dennett, and Hofstadter on consciousness and ontology ]]( claude--Analyzing Chalmers, Dennett, and Hofstadter on consciousness and ontology--586e07a1 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
