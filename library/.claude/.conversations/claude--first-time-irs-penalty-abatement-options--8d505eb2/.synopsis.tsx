import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Douglas (Doug) Rubino is managing a tax penalty matter for Digital Narrative Art LLC, a two-member
            partnership, for tax year ending December 31, 2025. He previously worked with an accountant named Arthur who
            handled hands-on tax coordination and relied on prior Claude conversations for confirmation. Doug has lost
            access to Arthur and is now managing the resolution process himself from Tbilisi, Georgia, using a Traveling
            Mailbox virtual address in Sanford, NC as his US mailing address. The business EIN is 33-4868229, and the
            penalty notice is CP162A dated May 11, 2026, for a failure-to-file penalty under IRC Section 6698 assessed
            on the partnership's Form 1065.
        </Paragraph>
    </Chapter>
);
