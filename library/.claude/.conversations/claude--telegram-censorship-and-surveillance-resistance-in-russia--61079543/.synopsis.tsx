import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person discussed the current situation with Telegram in Russia, exploring it through an analytical
            framework they appear to have developed around digital censorship and state control. The conversation
            covered Russia's throttling and partial blocking of Telegram beginning in February 2026, the regime's push
            toward its alternative messenger MAX, and the political dynamics underlying these moves. The person
            referenced someone named Ana whose contacts can still access Telegram, consistent with the thesis that
            Russian censorship degrades rather than destroys access—a framing the person appeared to already hold and
            was testing against current events.
        </Paragraph>
    </Chapter>
);
