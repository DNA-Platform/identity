import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--tethers-technical-origins-and-cryptography-mystery--42e15967/.cover.tsx';
import { chapter as TheSynopsis } from './claude--tethers-technical-origins-and-cryptography-mystery--42e15967/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>January 2026</Part>
        <Dated>
            <Date>[30 January 2026](2026-01-30)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Tether's technical origins and cryptography mystery ]]( claude--Tether's technical origins and cryptography mystery--42e15967 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 52 exchanges: <Means>$[[ Tether's technical origins and cryptography mystery ]]( claude--Tether's technical origins and cryptography mystery--42e15967 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
