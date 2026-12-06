import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            We are trying to settle in the country of Georgia and this is a project to help us get support and advice
            and assistance on that most complex mission
        </Paragraph>
    </Chapter>
);
