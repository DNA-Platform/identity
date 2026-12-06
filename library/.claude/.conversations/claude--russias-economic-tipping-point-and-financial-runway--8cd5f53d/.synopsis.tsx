import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person engaged Claude in a detailed geopolitical and economic analysis of Russia's financial
            vulnerabilities and their implications for Putin's hold on power. The conversation was analytically
            sophisticated throughout, with the person demonstrating existing familiarity with Russian political economy,
            the Prigozhin mutiny, Roskomnadzor and Telegram's technical architecture, brain drain dynamics, and the
            structure of elite patronage networks. The person asked Claude to synthesize these threads into a coherent
            picture of what economic stress looks like for the Russian regime, what observable indicators would signal
            genuine instability, and what a power transition might actually look like mechanically.
        </Paragraph>
    </Chapter>
);
