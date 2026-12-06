import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user is the creator of Chemistry, a sophisticated reactive micro-framework built on React that brings
            classical object-oriented programming patterns to component development. They revealed they are not a
            traditional frontend developer but rather someone with deep computer science and programming language theory
            background, with expertise in C and early TypeScript adoption. They have experience running software teams
            and architecting low-level fixes, and this represents their first personal React project. The user is
            building Chemistry as infrastructure to present their formal semantic theory work, specifically Semantic
            Reference Theory (SRT) and a broader theory of consciousness based on Gödelian self-reference.
        </Paragraph>
    </Chapter>
);
