import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            I will sjow you the SVG and image in a minute, but do a play by play semantic breakdown of what's going on
            in this chat:
        </Paragraph>
    </Chapter>
);
