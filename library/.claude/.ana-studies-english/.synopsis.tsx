import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Close the gap between passive and active vocabulary in academic and scientific English, moving from C1
            toward native-level fluency.
        </Paragraph>
    </Chapter>
);
