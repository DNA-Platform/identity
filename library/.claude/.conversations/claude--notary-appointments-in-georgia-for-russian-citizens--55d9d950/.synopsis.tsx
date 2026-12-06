import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user sought urgent assistance for their fiancée Ana, who needs notary services in Batumi, Georgia on
            Monday for time-sensitive legal matters involving power of attorney documents. Ana needs to complete four
            specific notarial acts: revoking power of attorney from current legal representatives, granting power of
            attorney to new representatives, and granting extended power of attorney to her mother and sister. The user
            emphasized this is an emergency situation requiring immediate scheduling.
        </Paragraph>
    </Chapter>
);
