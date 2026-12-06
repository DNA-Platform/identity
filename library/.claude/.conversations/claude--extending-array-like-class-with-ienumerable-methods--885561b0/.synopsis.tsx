import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            I need to add a few methods to this class. It shares similarities with C IEnumerable, the extension methods.
        </Paragraph>
    </Chapter>
);
