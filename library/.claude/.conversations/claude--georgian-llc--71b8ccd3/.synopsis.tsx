import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Is there a way that I can set up a company in Georgia that has its own bank account without being a resident
            yet, and perhaps even to use to get my residency?
        </Paragraph>
    </Chapter>
);
