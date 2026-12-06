import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            How so I add github credentials to ssh locally on my windows machine, It involves runnig keygen aI think and
            a token
        </Paragraph>
    </Chapter>
);
