import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Find me the original wallpaper for TON that Nikolai wrote. The one on the open network foundation page says
            based on the work of him and it’s a rewrite, but you found me the original before.
        </Paragraph>
    </Chapter>
);
