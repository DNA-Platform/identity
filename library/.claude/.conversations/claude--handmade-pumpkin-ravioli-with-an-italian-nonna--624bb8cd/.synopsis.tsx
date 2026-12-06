import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            What sort of meal would you learn in a cooking class from an elderly Italian woman who doesn’t speak English
            that is an authentic Italian food maybe we make our own pasta what’s the dish?
        </Paragraph>
    </Chapter>
);
