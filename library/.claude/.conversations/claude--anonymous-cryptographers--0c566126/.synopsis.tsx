import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user engaged in an extensive theoretical discussion about potential connections between anonymous
            cryptocurrency creators and Nikolai Durov, co-founder of Telegram. The user, who cofounded a cryptocurrency
            hedge fund and has experience as a theorist in science, was introduced to Nikolai's significance by Ana, a
            Russian linguistics champion who understood Nikolai's legendary status in Russian academic circles from his
            International Mathematical Olympiad achievements. The user learned Bitcoin fundamentals from a string
            theorist colleague who taught it through algebraic curves, providing deep mathematical context for
            understanding cryptographic protocols.
        </Paragraph>
    </Chapter>
);
