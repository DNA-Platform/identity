import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Can you please search for affordable coworking spaces in tbilisi that get me out of the house and might help
            me connect with new people?
        </Paragraph>
    </Chapter>
);
