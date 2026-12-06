import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person asked about the reduced public visibility of Melania Trump and Ivanka Trump, noting that both
            women seem to have largely disappeared from public life compared to Trump's first term. Claude used web
            search tools to provide current, sourced information on both figures.
        </Paragraph>
    </Chapter>
);
