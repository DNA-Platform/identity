import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--getting-married-in-georgia-this-saturday--ca6d5c76/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--getting-married-in-georgia-this-saturday--ca6d5c76/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[20 January 2026](2026-01-20)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Getting married in Georgia this Saturday ]]( claude--Getting married in Georgia this Saturday--ca6d5c76 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 20 January 2026: <Means>$[[ Getting married in Georgia this Saturday ]]( claude--Getting married in Georgia this Saturday--ca6d5c76 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
