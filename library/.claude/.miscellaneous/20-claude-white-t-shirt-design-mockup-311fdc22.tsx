import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--white-t-shirt-design-mockup--311fdc22/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--white-t-shirt-design-mockup--311fdc22/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[27 October 2025](2025-10-27)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ White t-shirt design mockup ]]( claude--White t-shirt design mockup--311fdc22 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 27 October 2025: <Means>$[[ White t-shirt design mockup ]]( claude--White t-shirt design mockup--311fdc22 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
