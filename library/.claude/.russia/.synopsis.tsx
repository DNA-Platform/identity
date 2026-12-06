import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Questions about Russia. Russian law. Russian government. Russian media. When a great nation is under
            authoritarian control, one cannot use the same decision tree or priors that they were in America or in an
            ethical society to make decisions. So this is a project due to develop those processes in a way that’s
            isolated from the rest of the account, so it has room to be different
        </Paragraph>
    </Chapter>
);
