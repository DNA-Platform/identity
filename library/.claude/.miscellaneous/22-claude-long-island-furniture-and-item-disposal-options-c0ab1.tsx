import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--long-island-furniture-and-item-disposal-options--c0ab111e/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--long-island-furniture-and-item-disposal-options--c0ab111e/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[5 November 2025](2025-11-05)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Long Island furniture and item disposal options ]]( claude--Long Island furniture and item disposal options--c0ab111e )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 5 November 2025: <Means>$[[ Long Island furniture and item disposal options ]]( claude--Long Island furniture and item disposal options--c0ab111e )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
