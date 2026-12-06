import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--us-visa-mastercard-with-wildberries-georgia--5ea43231/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--us-visa-mastercard-with-wildberries-georgia--5ea43231/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[15 February 2026](2026-02-15)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ US Visa Mastercard with Wildberries Georgia ]]( claude--US Visa Mastercard with Wildberries Georgia--5ea43231 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 15 February 2026: <Means>$[[ US Visa Mastercard with Wildberries Georgia ]]( claude--US Visa Mastercard with Wildberries Georgia--5ea43231 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
