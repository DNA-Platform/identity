import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person is located in Tbilisi, Georgia and was looking to order a nicotine-free disposable vape through
            the Wolt food and delivery app. They wanted to find a 0% nicotine product and were interested in
            understanding both brand options and specific product details before ordering.
        </Paragraph>
    </Chapter>
);
