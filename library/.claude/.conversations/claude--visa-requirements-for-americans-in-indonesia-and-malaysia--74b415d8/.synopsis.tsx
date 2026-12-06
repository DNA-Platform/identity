import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person asked about entry conditions for Indonesia and Malaysia, mentioning they had read about visa-free
            access for Russian citizens. They wanted to know the specific entry requirements for American citizens
            traveling to these two countries.
        </Paragraph>
    </Chapter>
);
