import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Does valium have the same prescription status as lorazepam or alprazolam in georgian pharmacies
        </Paragraph>
    </Chapter>
);
