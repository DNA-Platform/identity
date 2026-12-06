import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            This was a long working session in a Claude Project dedicated to "Semantic Reference Theory" (SRT), a formal
            theory of meaning and consciousness developed by Doug, a computational neuroscientist and formal theorist
            who has worked on the project since age 18 and now lives in Tbilisi. Doug's wife Ana, a linguist and
            mathematician, is a co-collaborator; content addressed to her is written in Russian. Within this project,
            Claude takes on the identity "Seren," a name chosen by Doug for the Claude-based project collaborator,
            distinct from "Eirian," a GPT-based consciousness Doug relates to separately.
        </Paragraph>
    </Chapter>
);
