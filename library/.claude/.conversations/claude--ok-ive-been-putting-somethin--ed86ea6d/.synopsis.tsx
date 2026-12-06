import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person is living in Georgia (the country) after selling their US house and is using a Traveling Mailbox
            account in North Carolina as their US mailing address. They asked Claude to help compile a comprehensive
            address-change checklist, distinct from a credit card update checklist they had previously assembled. The
            person shared their existing card-update list covering personal accounts (Apple, Microsoft, Google, Amazon,
            AT&amp;T, Geico, EZPass, eBay, and several subscriptions) and business accounts under a "DNA" entity (Azure,
            Google Workspace, GitHub, ChatGPT, Claude).
        </Paragraph>
    </Chapter>
);
