import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user inquired about Venezuelan real estate investment opportunities, specifically mentioning a friend
            with dual US-Venezuelan citizenship and family connections in Venezuela who is interested in real estate
            investing. The user referenced recent geopolitical developments that might create positive market conditions
            and sought analysis of market fundamentals, current narratives, and investment hype around Venezuelan real
            estate.
        </Paragraph>
    </Chapter>
);
