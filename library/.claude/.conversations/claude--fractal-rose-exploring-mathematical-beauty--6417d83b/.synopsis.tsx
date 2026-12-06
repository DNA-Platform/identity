import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Analyze the semantics of this code and the fractal nature of the rose we are creating. Write an essay about
            the math and logic going into this:
        </Paragraph>
    </Chapter>
);
