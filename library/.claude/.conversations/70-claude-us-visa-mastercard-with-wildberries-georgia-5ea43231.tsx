import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--us-visa-mastercard-with-wildberries-georgia--5ea43231/.cover.tsx';
import { chapter as TheSynopsis } from './claude--us-visa-mastercard-with-wildberries-georgia--5ea43231/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[15 February 2026](2026-02-15)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ US Visa Mastercard with Wildberries Georgia ]]( claude--US Visa Mastercard with Wildberries Georgia--5ea43231 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 6 exchanges: <Means>$[[ US Visa Mastercard with Wildberries Georgia ]]( claude--US Visa Mastercard with Wildberries Georgia--5ea43231 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
