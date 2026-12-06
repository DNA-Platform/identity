import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--making-cappuccino-with-a-bialetti-moka-express--c87f7ce8/.cover.tsx';
import { chapter as TheSynopsis } from './claude--making-cappuccino-with-a-bialetti-moka-express--c87f7ce8/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[5 February 2026](2026-02-05)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Making cappuccino with a Bialetti Moka Express ]]( claude--Making cappuccino with a Bialetti Moka Express--c87f7ce8 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Making cappuccino with a Bialetti Moka Express ]]( claude--Making cappuccino with a Bialetti Moka Express--c87f7ce8 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
