import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person is actively tracking the TON blockchain ecosystem with sophisticated investment exposure,
            including a position in TONX (a TON-per-share accumulation vehicle) and tsTON liquid staking tokens yielding
            approximately 18% APY. The conversation centered on understanding the economic implications of Pavel Durov's
            announcement of TON's Catchain 2.0 upgrade — specifically a 6x increase in block rate already live as of
            April 2026, and a forthcoming 6x transaction fee reduction as Step 2 of the "Make TON Great Again" (MTONGA)
            roadmap.
        </Paragraph>
    </Chapter>
);
