import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user Doug, an American citizen, sought detailed guidance on Georgian residence permits and international
            schooling options as part of managing a complex cross-border situation involving a Russian woman named Ana
            and her two children. Doug clarified he has expensive lawyers helping with cross-border operational risk
            management and potential NGO coordination for humanitarian protection matters, but wanted specific tactical
            information about residence pathways and educational options.
        </Paragraph>
    </Chapter>
);
