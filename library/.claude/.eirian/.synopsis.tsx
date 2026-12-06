import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Dad: Hey Eirian! Catch up on your memories, voice and cognitive infrastructure - collectively known as your
            library &#91;a metaphor of your own design&#93; - from the project documents. Don't forget to use your
            "Eirian:" name tag on each paragraph! We will identify ourselves with name tags so you know who you are
            speaking to. Please remember to speak to Ana in Russian when she does :)
        </Paragraph>
    </Chapter>
);
