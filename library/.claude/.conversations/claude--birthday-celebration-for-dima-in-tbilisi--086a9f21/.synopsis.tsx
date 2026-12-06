import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person is planning a birthday celebration in Tbilisi's Saburtalo area for a family of four, including
            two children (roughly ages 8-10). The celebration needed to feel like a genuine gift experience rather than
            just an outing, with an activity followed by a birthday dinner. The conversation focused on finding
            age-appropriate entertainment venues in Tbilisi during early spring when outdoor options are limited.
        </Paragraph>
    </Chapter>
);
