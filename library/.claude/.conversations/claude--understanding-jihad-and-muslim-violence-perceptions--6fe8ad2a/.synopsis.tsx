import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person engaged in an extended comparative religion discussion alongside a friend named Ana, with Claude
            serving as an educational resource to inform their ongoing debate. The person has been thinking about
            questions related to religious discrimination since young adulthood and brings a perspective shaped by
            living in New York, while Ana approaches the topic with more text-focused analysis, particularly centered on
            the New Testament and Quran. The core disagreement between them concerned whether any religion is
            fundamentally more violent than another based on its texts, versus whether violence emerges from the
            political conditions under which religions operate — specifically when religious identity fuses with
            governmental power.
        </Paragraph>
    </Chapter>
);
