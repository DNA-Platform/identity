import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person is located in Georgia (the country) and is managing side effects from aripiprazole (Abilify),
            specifically akathisia (inner restlessness and inability to sit still) and sleep difficulties. They are
            researching and self-sourcing wellness-related approaches through Georgian pharmacies, where prescription
            enforcement for many substances is loose in practice. They noted they have been able to obtain aripiprazole
            itself over the counter and are looking to do the same for supporting approaches, with the explicit
            understanding that controlled substances like benzodiazepines are not accessible to them through this route.
        </Paragraph>
    </Chapter>
);
