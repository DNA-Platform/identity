import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            This conversation involved an extended, highly technical mathematical collaboration developing a formal
            theory of hallucination in neural population codes. The person is working on computational neuroscience
            theory, likely in a research context, and mentioned having Tatiana Engel (Princeton Neuroscience Institute)
            on their team, working with Jake Reimer on a grant exploring related questions. The person identified their
            alma mater as the University of Chicago, where Jack Cowan did foundational work on neural dynamics.
        </Paragraph>
    </Chapter>
);
