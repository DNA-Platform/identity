import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person engaged in a detailed, technically sophisticated conversation about the SpaceX IPO, which
            occurred during the week of the conversation. They have a background as a neuroscientist and also cofounded
            and ran a small quantitative fund for four years, which shaped the level of financial analysis they
            expected. They requested factual details on the IPO (amount floated, post-IPO price movement, notable
            commentary), then progressively deepened the discussion toward valuation skepticism, historical parallels,
            and a personal thesis about Elon Musk's pattern of execution.
        </Paragraph>
    </Chapter>
);
