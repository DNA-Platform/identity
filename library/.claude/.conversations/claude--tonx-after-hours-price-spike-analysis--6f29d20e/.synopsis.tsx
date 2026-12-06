import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Take a look at this TONX price series is it actually projecting that big increase? There’s a reason for it
            because Pavel said that Telegram is going to be taking a bigger role in TON as part of their make TON great
            again camp campaign. But I just wanna make sure I’m reading that right can you check after hours trading on
            TONX right now?
        </Paragraph>
    </Chapter>
);
