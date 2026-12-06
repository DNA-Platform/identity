import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user Doug sought detailed information about Georgian residency requirements for a Russian woman named
            Ana and her two children (ages 8 and 10) who are planning to relocate from Russia to Georgia. Doug is a US
            citizen considering marriage to Ana and wanted to understand the legal pathways for establishing residency,
            particularly focusing on whether the children's father's consent would be required and if school enrollment
            was a prerequisite for residency applications.
        </Paragraph>
    </Chapter>
);
