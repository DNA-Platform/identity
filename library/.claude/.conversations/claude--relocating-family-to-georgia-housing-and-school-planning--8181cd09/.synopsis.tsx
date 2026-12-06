import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            OK, I need you to help me organize something. Ana is my fiancé from Russia. I am from the United States. We
            tried to live in Turkey together, but I got my ikamet and Ana didn’t. She has two kids, and they are with
            us. We have just settled in Georgia in the city of batumi. But we are in temporary housing that is like
            vacation rentals off-season because it’s January
        </Paragraph>
    </Chapter>
);
