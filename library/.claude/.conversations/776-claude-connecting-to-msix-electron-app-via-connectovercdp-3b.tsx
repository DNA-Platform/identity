import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--connecting-to-msix-electron-app-via-connectovercdp--3bc9029a/.cover.tsx';
import { chapter as TheSynopsis } from './claude--connecting-to-msix-electron-app-via-connectovercdp--3bc9029a/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>June 2026</Part>
        <Dated>
            <Date>[16 June 2026](2026-06-16)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Connecting to MSIX Electron app via connectOverCDP ]]( claude--Connecting to MSIX Electron app via connectOverCDP--3bc9029a )</Title>
        <Paragraph>
            <Caption />
            A conversation, 2 exchanges: <Means>$[[ Connecting to MSIX Electron app via connectOverCDP ]]( claude--Connecting to MSIX Electron app via connectOverCDP--3bc9029a )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
