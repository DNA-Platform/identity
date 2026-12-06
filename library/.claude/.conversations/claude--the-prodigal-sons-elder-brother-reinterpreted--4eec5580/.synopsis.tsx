import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Ana and I are reading the prodigal son and his brother and trying to make sense. She tasked me with a new
            perspective we’re coming up with a unifying theory. She feels empathy for the older son, yet she
            acknowledges that to feel that, and only that is to miss the meaning
        </Paragraph>
    </Chapter>
);
