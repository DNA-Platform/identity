import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Okay, I am shipping personal effects which include art and their big pieces of art but they’re also my
            personal art from New York to Tbilisi. I am being asked how much money to declare. How does one imagine
            declaring money where they’re shipping like 20 boxes and paintings all told but it’s all personal effects or
            personally made art.
        </Paragraph>
    </Chapter>
);
