import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Use the web, Is there a service on Long Island that will pick up all of your furniture, donate to charity
            what it can and then junk the rest? I am looking for a service that makes this easy, but also that will come
            in my house, get all the stuff - which restore for instance - doesn't do
        </Paragraph>
    </Chapter>
);
