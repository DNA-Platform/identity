import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            This wide-ranging conversation centered on the person's investment thesis around TON (The Open Network)
            blockchain and TONX, a Nasdaq-listed digital asset treasury company holding staked TON. The person
            demonstrated deep, independent research into the TON ecosystem and approached the conversation as a
            collaborative stress-test of their existing analytical framework rather than as a request for introductory
            information. The person is a quantitatively trained finance professional and hedge fund co-founder based in
            Tbilisi, Georgia, who holds a position in TONX and has been developing a thesis about TON's potential as the
            native currency layer of Telegram's billion-user platform.
        </Paragraph>
    </Chapter>
);
