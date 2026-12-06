import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            I have moved to Georgia. But I am right now on Long Island, New York, with a bunch of belongings. They are
            spread out in 13 large boxes and bins. What are my options?
        </Paragraph>
    </Chapter>
);
