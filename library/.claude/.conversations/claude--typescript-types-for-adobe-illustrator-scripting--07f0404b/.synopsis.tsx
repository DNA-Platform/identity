import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            I need some help creating a series of TypeScript types for Adobe Illustrator scripting based on the types
            for adobe npm package. I will specify what I need and the types for adobe file so you can help me create
            them. Ready?
        </Paragraph>
    </Chapter>
);
