import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--bengal-cats-giardia-and-tritrichomonas-co-infection-treatmen--62c5a076/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--bengal-cats-giardia-and-tritrichomonas-co-infection-treatmen--62c5a076/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[1 July 2026](2026-07-01)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Bengal cat's giardia and tritrichomonas co-infection treatment ]]( claude--Bengal cat's giardia and tritrichomonas co-infection treatment--62c5a076 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 1 July 2026: <Means>$[[ Bengal cat's giardia and tritrichomonas co-infection treatment ]]( claude--Bengal cat's giardia and tritrichomonas co-infection treatment--62c5a076 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
