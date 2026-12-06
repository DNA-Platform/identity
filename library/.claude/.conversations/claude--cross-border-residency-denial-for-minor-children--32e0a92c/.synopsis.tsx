import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            This is a research task. Is there any precedent in the country of Georgia, so you can expand this to other
            countries if you can’t find the examples there, where in a cross border risk context, a mother has valid
            documents, but one of her children who is under 18 cannot get them renewed, and the country denies residency
            to the child, even though the mother can maintain her valid residency
        </Paragraph>
    </Chapter>
);
