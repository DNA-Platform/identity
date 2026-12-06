import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user is a hedge fund co-founder who recently arrived in Batumi, Georgia with Ana after experiencing
            flight delays in Istanbul. They're staying temporarily while dealing with personal circumstances that
            required them to leave their previous location in Turkey. The user is currently recovering from foot surgery
            and relies heavily on delivery services and apps for daily needs. They sought comprehensive guidance on
            navigating Georgia's service ecosystem, particularly focusing on food delivery, transportation, grocery
            shopping, and general e-commerce options.
        </Paragraph>
    </Chapter>
);
