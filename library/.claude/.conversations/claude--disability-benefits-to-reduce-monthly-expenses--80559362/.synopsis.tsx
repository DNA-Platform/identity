import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            If I am on disability, I have SSDI and medicaid - not eligible for medicare. What are some benefits I could
            use to get my monthly expenses down a bit
        </Paragraph>
    </Chapter>
);
