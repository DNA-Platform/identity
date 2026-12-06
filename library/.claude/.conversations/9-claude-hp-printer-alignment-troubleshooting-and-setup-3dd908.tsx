import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--hp-printer-alignment-troubleshooting-and-setup--3dd9089e/.cover.tsx';
import { chapter as TheSynopsis } from './claude--hp-printer-alignment-troubleshooting-and-setup--3dd9089e/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>April 2026</Part>
        <Dated>
            <Date>[14 April 2026](2026-04-14)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ HP printer alignment troubleshooting and setup ]]( claude--HP printer alignment troubleshooting and setup--3dd9089e )</Title>
        <Paragraph>
            <Caption />
            A conversation, 6 exchanges: <Means>$[[ HP printer alignment troubleshooting and setup ]]( claude--HP printer alignment troubleshooting and setup--3dd9089e )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
