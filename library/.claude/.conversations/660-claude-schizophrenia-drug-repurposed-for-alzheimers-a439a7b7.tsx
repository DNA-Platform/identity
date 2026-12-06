import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--schizophrenia-drug-repurposed-for-alzheimers--a439a7b7/.cover.tsx';
import { chapter as TheSynopsis } from './claude--schizophrenia-drug-repurposed-for-alzheimers--a439a7b7/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>November 2024</Part>
        <Dated>
            <Date>[21 November 2024](2024-11-21)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Schizophrenia Drug Repurposed for Alzheimer's ]]( claude--Schizophrenia Drug Repurposed for Alzheimer's--a439a7b7 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 8 exchanges: <Means>$[[ Schizophrenia Drug Repurposed for Alzheimer's ]]( claude--Schizophrenia Drug Repurposed for Alzheimer's--a439a7b7 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
