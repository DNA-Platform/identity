import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Can you make this more cohesive, bringing elements back into yhe canvas and filling space more while
            maintaining the cohesion of the piece?
        </Paragraph>
    </Chapter>
);
