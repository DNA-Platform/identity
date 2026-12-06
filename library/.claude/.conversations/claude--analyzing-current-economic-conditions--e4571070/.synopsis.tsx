import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            What is the state of economy, inflation employment rate and inflation? Is it bad or good? How do we
            articulate
        </Paragraph>
    </Chapter>
);
