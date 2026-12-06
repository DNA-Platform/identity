import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user explored a destructive pattern in couple conflicts where one partner responds to relatively minor
            issues with disproportionately severe reactions, effectively invalidating their own legitimate grievances.
            The conversation began with the user asking about this phenomenon in general terms, then evolved into a
            detailed analysis of their specific situation involving a partner facing a custody case with real legal
            deadlines. The user sought both theoretical understanding and practical strategies for managing an
            escalating dynamic where necessary conversations about court proceedings trigger extreme responses from
            their partner, including threats to return to a dangerous situation rather than address the legal matters.
        </Paragraph>
    </Chapter>
);
