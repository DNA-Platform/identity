import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--humorous-captions-for-crumpled-paper-sculpture--1cf34555/.cover.tsx';
import { chapter as TheSynopsis } from './claude--humorous-captions-for-crumpled-paper-sculpture--1cf34555/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>October 2024</Part>
        <Dated>
            <Date>[25 October 2024](2024-10-25)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Humorous Captions for Crumpled Paper Sculpture ]]( claude--Humorous Captions for Crumpled Paper Sculpture--1cf34555 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 6 exchanges: <Means>$[[ Humorous Captions for Crumpled Paper Sculpture ]]( claude--Humorous Captions for Crumpled Paper Sculpture--1cf34555 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
