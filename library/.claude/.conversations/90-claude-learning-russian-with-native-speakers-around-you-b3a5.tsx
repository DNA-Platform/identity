import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--learning-russian-with-native-speakers-around-you--b3a59518/.cover.tsx';
import { chapter as TheSynopsis } from './claude--learning-russian-with-native-speakers-around-you--b3a59518/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>March 2026</Part>
        <Dated>
            <Date>[4 March 2026](2026-03-04)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Learning Russian with native speakers around you ]]( claude--Learning Russian with native speakers around you--b3a59518 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 4 exchanges: <Means>$[[ Learning Russian with native speakers around you ]]( claude--Learning Russian with native speakers around you--b3a59518 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
