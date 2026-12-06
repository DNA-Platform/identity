import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Who created Solana? Who created the tech technologies that made it fast? When did it happen? They integrated
            with simplex. How did that happen and why?
        </Paragraph>
    </Chapter>
);
