import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user requested practical conflict resolution strategies for couples experiencing relationship
            difficulties. They specifically wanted techniques that could be implemented relatively easily without
            professional intervention. Claude provided a comprehensive response covering evidence-based approaches from
            couples therapy research, including cool-down periods to manage physiological arousal during heated
            arguments, the speaker-listener technique for improving communication and ensuring both partners feel heard,
            and using "I" statements instead of accusatory language to reduce defensiveness.
        </Paragraph>
    </Chapter>
);
