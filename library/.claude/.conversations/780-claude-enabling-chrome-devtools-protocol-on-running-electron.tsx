import { Chapter, Date, Means, Paragraph, Part, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../../.manual/20-the-bookshelf~code.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from './claude--enabling-chrome-devtools-protocol-on-running-electron-msix-a--29c03f09/.cover.tsx';
import { chapter as TheSynopsis } from './claude--enabling-chrome-devtools-protocol-on-running-electron-msix-a--29c03f09/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>June 2026</Part>
        <Dated>
            <Date>[16 June 2026](2026-06-16)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Enabling Chrome DevTools Protocol on running Electron MSIX apps ]]( claude--Enabling Chrome DevTools Protocol on running Electron MSIX apps--29c03f09 )</Title>
        <Paragraph>
            <Caption />
            A conversation, 8 exchanges: <Means>$[[ Enabling Chrome DevTools Protocol on running Electron MSIX apps ]]( claude--Enabling Chrome DevTools Protocol on running Electron MSIX apps--29c03f09 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
