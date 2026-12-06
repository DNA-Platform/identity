import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Hey I need some help doing adobe illustrator scripting in TypeScript. I have been my own framework and I
            want to catch you up. I'm working on managing path points
        </Paragraph>
    </Chapter>
);
