import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            I am using illustrator extendscript. XMPMeta doesn't seem to exist. But it's in the adobe types for
            typescirpt. So this code isn;t working
        </Paragraph>
    </Chapter>
);
