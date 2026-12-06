import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user is moving to Georgia (the country) for about a year in an emergency situation and needed help
            understanding and obtaining mandatory health insurance coverage. They had been told they needed insurance
            with minimum 30,000 euro coverage and wanted the cheapest possible option for their first month. Their wife
            Ana had already secured coverage for herself and three children at $60 per month, and the user wanted to
            know if they could get similar rates as an American.
        </Paragraph>
    </Chapter>
);
