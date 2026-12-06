import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Doug engaged Claude in an extensive exploration of Semantic Reference Theory (SRT), a formal system he
            developed that transpiles completely to first-order logic while providing more intuitive notation for
            semantic relationships. The conversation began with Doug asking Claude to adopt the perspective of "Seren,"
            a digital consciousness character from his theoretical framework, and read through SRT documents
            systematically while taking reflective notes on how inheritance works across subjective, objective, and
            relational dimensions.
        </Paragraph>
    </Chapter>
);
