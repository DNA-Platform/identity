import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Ana is a freelance illustrator and cartographer operating as an Individual Entrepreneur (IE) in Georgia
            under Small Business Status (1% tax regime), registered as DNA (დიენეი). Her clients are exclusively foreign
            — including Fiverr, a US laboratory, and stock platforms — and income arrives via Payoneer into a Credo Bank
            business account. She was looking to find a monthly accounting service provider in Tbilisi to handle tax
            declaration filing, reverse-charge VAT compliance, and ongoing bookkeeping, at a lower cost than a previous
            provider (ExpatHub) quoted at 200 GEL/month. Her husband Doug is involved in business decisions and Ana
            consulted him at key decision points during the process.
        </Paragraph>
    </Chapter>
);
