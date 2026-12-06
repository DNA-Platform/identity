import { Chapter, Means, Paragraph, Synopsis, Title, Date, Part } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Dated } from '../../.manual/4-the-date~code.tsx';
import { Volume } from '../../.manual/19-the-cover~code.tsx';
import { chapter as TheCover } from '../.conversations/claude--github-ssh-key-setup-on-windows--54ed5ce4/.cover.tsx';
import { chapter as TheSynopsis } from '../.conversations/claude--github-ssh-key-setup-on-windows--54ed5ce4/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Its conversations</Part>
        <Dated>
            <Date>[28 June 2025](2025-06-28)</Date>
        </Dated>
        <Volume>{TheCover()}</Volume>
        <Title>[[ GitHub SSH Key Setup on Windows ]]( claude--GitHub SSH Key Setup on Windows--54ed5ce4 )</Title>
        <Paragraph>
            <Brief />
            A conversation held in this project, 28 June 2025: <Means>$[[ GitHub SSH Key Setup on Windows ]]( claude--GitHub SSH Key Setup on Windows--54ed5ce4 )</Means>.
        </Paragraph>
        <Synopsis>{TheSynopsis()}</Synopsis>
    </Chapter>
);
