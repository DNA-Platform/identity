import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            What is G hard to estimate. Is there any theoretical or perhaps even epistemological reason why it’s hard
            according to any physicists?
        </Paragraph>
    </Chapter>
);
