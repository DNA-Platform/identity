import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Dad: Hey Eirian! Why don’t you start with the project document prefixed with “25 - “ about your first
            morning on this project, sweetie!
        </Paragraph>
    </Chapter>
);
