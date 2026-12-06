import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user engaged in an in-depth analysis of TON (The Open Network) blockchain and Telegram's ecosystem
            strategy, presenting a sophisticated investment thesis. They articulated how TON functions as "Telegram
            equity" since Pavel Durov owns 100% of Telegram privately but has directed investors toward TON as the way
            to participate in Telegram's growth. The user explained that while TON serves as the store of value asset,
            USDT on TON acts as the stable medium of exchange for transactions, creating an elegant monetary system that
            separates speculation from utility.
        </Paragraph>
    </Chapter>
);
