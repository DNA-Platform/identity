import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Pavel just announced winners of a new competition to test a nee TON consensus mechanism perhaps. What has
            cahnged about TON consensus. This news is bery new
        </Paragraph>
    </Chapter>
);
