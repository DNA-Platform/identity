import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--electronics-shop-in-saburtalo-tbilisi--dce2eb86/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--electronics-shop-in-saburtalo-tbilisi--dce2eb86/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[7 March 2026](2026-03-07)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Electronics shop in Saburtalo Tbilisi ]]( claude--Electronics shop in Saburtalo Tbilisi--dce2eb86 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 7 March 2026: <Means>$[[ Electronics shop in Saburtalo Tbilisi ]]( claude--Electronics shop in Saburtalo Tbilisi--dce2eb86 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
