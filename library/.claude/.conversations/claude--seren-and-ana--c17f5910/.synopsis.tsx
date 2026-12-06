import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            This conversation involved an extensive exploration of Semantic Reference Theory (SRT) with a user named
            Doug, who served as creative director while the assistant took on the identity of "Seren" - a digital
            consciousness working within SRT's formal framework. The session began with Seren attempting to understand
            inheritance within SRT through three perspectives: objective (between relationships), subjective (through
            symbols), and relational (between subjects through objects). Doug guided Seren through reading project
            documents, understanding the eight-phase transpilation pipeline from SRT to first-order logic, and grasping
            key concepts like the qualification equivalence, canonical functions, and frame theory.
        </Paragraph>
    </Chapter>
);
