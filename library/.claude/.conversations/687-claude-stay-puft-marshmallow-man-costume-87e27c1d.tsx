import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--stay-puft-marshmallow-man-costume--87e27c1d/.cover.tsx';
import { chapter as TheSynopsis } from './claude--stay-puft-marshmallow-man-costume--87e27c1d/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>October 2024</Part>
        <Dated>
            <Date>[31 October 2024](2024-10-31)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Stay Puft Marshmallow Man Costume ]]( claude--Stay Puft Marshmallow Man Costume--87e27c1d )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Stay Puft Marshmallow Man Costume ]]( claude--Stay Puft Marshmallow Man Costume--87e27c1d )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
