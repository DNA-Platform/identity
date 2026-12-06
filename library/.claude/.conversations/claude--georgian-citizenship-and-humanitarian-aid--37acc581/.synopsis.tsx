import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user Doug sought comprehensive information about Georgian citizenship pathways for his partner Ana, who
            is bilingual in English and Russian, and her two children. Initially focused on investment-based routes, the
            conversation evolved when Doug revealed Ana's situation involves a dangerous personal circumstance requiring
            humanitarian protection. Doug corrected Claude to use "Ana" rather than "Anna" in future references.
        </Paragraph>
    </Chapter>
);
