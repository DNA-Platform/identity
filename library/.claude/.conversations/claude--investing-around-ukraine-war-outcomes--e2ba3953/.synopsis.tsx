import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person asked two interconnected questions: first, what analysts and experts believe it would take to end
            the Russia-Ukraine war or remove Putin from power; and second, how an American investor might express a view
            on war duration through accessible equity investments, including both obvious and non-obvious opportunities.
        </Paragraph>
    </Chapter>
);
