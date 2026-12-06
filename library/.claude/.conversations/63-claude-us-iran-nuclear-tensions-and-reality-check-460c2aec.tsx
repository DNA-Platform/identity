import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--us-iran-nuclear-tensions-and-reality-check--460c2aec/.cover.tsx';
import { chapter as TheSynopsis } from './claude--us-iran-nuclear-tensions-and-reality-check--460c2aec/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>February 2026</Part>
        <Dated>
            <Date>[18 February 2026](2026-02-18)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ US-Iran nuclear tensions and reality check ]]( claude--US-Iran nuclear tensions and reality check--460c2aec )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ US-Iran nuclear tensions and reality check ]]( claude--US-Iran nuclear tensions and reality check--460c2aec )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
