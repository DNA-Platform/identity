import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user is an American citizen currently in Turkey on a tourist residence permit (ikamet) seeking to help
            their partner, who is from another country, obtain legal residency in Turkey. The conversation focused
            extensively on Turkish immigration law and residence permit options, particularly in the context of recent
            geopolitical tensions affecting certain nationalities. The user has substantial resources available,
            including $20,000 in a Turkish bank (Ziraat Bank) and an upcoming $300,000 from a house sale, demonstrating
            strong capability to meet sponsorship requirements.
        </Paragraph>
    </Chapter>
);
