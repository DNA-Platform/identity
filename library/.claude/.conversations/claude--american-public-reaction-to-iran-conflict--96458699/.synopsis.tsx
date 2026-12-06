import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person engaged Claude in a wide-ranging, analytically driven discussion about the current geopolitical
            situation involving the United States, Iran, and broader foreign policy instability under the Trump
            administration. The conversation began with the person expressing genuine shock at unfolding events and
            seeking to understand how the American public and international community were actually reacting —
            explicitly not interested in Trump's own claims, but in measurable, real-world signals. Claude provided
            layered analysis covering polling data, market indicators (S&amp;P 500 performance, oil prices, bond
            markets), international government responses, and protest activity across ideological lines.
        </Paragraph>
    </Chapter>
);
