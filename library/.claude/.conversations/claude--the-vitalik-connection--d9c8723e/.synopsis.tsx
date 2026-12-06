import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user discussed their cryptocurrency investment strategy, specifically focusing on TON (The Open Network)
            and Monad (MON) tokens. They emphasized that their TON knowledge comes from having a custodial wallet on
            Telegram and credited the insights to "Nikola's version" rather than their own analysis. The user described
            what they believe is "the investment opportunity of a lifetime," noting that TON's Believers Fund raised $3
            billion with coins locked for extended periods, demonstrating serious investor conviction in the long-term
            vision.
        </Paragraph>
    </Chapter>
);
