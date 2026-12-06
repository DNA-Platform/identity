import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            SRT expresses the idea of an ontology. It certainly must. And it would seem that referential relationships
            necessarily express ontological distinctions
        </Paragraph>
    </Chapter>
);
