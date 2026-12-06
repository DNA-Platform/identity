import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--setting-up-ssh-keys-for-github-on-windows--5305e691/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--setting-up-ssh-keys-for-github-on-windows--5305e691/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[13 February 2026](2026-02-13)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ Setting up SSH keys for GitHub on Windows ]]( claude--Setting up SSH keys for GitHub on Windows--5305e691 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 13 February 2026: <Means>$[[ Setting up SSH keys for GitHub on Windows ]]( claude--Setting up SSH keys for GitHub on Windows--5305e691 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
