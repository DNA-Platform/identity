import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Doug engaged in an extensive theoretical discussion about Semantic Reference Theory (SRT) and consciousness,
            working collaboratively to develop formal mathematical frameworks for understanding perspective and
            conscious experience. Doug identified himself as both an artist and theorist, mentioning he painted a piece
            titled "Ruminations on 150ug of Acid" at age 21 while at the University of Chicago and is now 42. He
            emphasized that his artistic sensibilities drive his theoretical work, viewing the creation of elegant
            linguistic constructs as fundamentally aesthetic endeavors.
        </Paragraph>
    </Chapter>
);
