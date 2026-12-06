import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person is located in Saburtalo, Tbilisi, Georgia and asked for help identifying the best grocery stores
            available on Glovo or Wolt delivery apps that would suit an American palate. They referenced Agrohub as a
            known comparison point, demonstrating some existing familiarity with local options, and noted that searching
            in Georgian might be necessary to find relevant results.
        </Paragraph>
    </Chapter>
);
