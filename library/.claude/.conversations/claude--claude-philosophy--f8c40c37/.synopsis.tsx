import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person asked a sophisticated, two-part philosophical question about the semantics of the
            subjective/objective distinction and whether any formal ontology exists for subjective content itself. They
            explicitly distinguished their interest from the metaphysics of consciousness, wanted named theorists and
            frameworks, and requested depth over summary — signaling familiarity with academic philosophy and a
            preference for substantive engagement rather than introductory treatment.
        </Paragraph>
    </Chapter>
);
