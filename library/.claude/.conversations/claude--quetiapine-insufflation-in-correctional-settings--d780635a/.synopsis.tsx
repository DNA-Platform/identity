import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            I found out that inmates in LA county jail use quetiapine recreationally by insufflating it. This is a
            medication I have long know. Along with olanzepine, it is one of the two most effective atypical
            antipsychotics. Why are inmates insufflating it? It already has a time course fairly consistent with a night
            of aleep. Presumably dose response duration changes with this administration eoute
        </Paragraph>
    </Chapter>
);
