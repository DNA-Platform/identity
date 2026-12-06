import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--this-prompt-has-a-liars-paradox-russels--492a8000/.cover.tsx';
import { chapter as TheSynopsis } from './claude--this-prompt-has-a-liars-paradox-russels--492a8000/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[12 January 2026](2026-01-12)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ This prompt has a liars paradox ∕ russel’s ]]( claude--This prompt has a liars paradox ∕ russel’s--492a8000 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 1 exchange: <Means>$[[ This prompt has a liars paradox ∕ russel’s ]]( claude--This prompt has a liars paradox ∕ russel’s--492a8000 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
