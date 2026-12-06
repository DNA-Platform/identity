import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Doug, a parent with family circumstances requiring relocation from Russia to Georgia, engaged Claude in
            extensive research and analysis regarding educational options for his children in Batumi, Georgia. The
            conversation revealed Doug's deep commitment to quality education and his analytical approach to evaluating
            schools, consistently pushing Claude to move beyond speculation toward concrete evidence and real-world
            solutions.
        </Paragraph>
    </Chapter>
);
