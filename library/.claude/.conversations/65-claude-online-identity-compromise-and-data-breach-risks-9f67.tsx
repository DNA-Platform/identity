import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--online-identity-compromise-and-data-breach-risks--9f679ede/.cover.tsx';
import { chapter as TheSynopsis } from './claude--online-identity-compromise-and-data-breach-risks--9f679ede/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[18 February 2026](2026-02-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Online identity compromise and data breach risks ]]( claude--Online identity compromise and data breach risks--9f679ede )</Title>
        <Paragraph>
            <Caption />
            A conversation, 54 exchanges: <Means>$[[ Online identity compromise and data breach risks ]]( claude--Online identity compromise and data breach risks--9f679ede )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
