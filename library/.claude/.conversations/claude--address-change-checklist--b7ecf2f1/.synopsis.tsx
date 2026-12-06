import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            We did some work about what I need to do to change my address. We noted banks. We noted drivers license and
            passport would be tricky. Can you find that chat and list all that we came up with so far
        </Paragraph>
    </Chapter>
);
