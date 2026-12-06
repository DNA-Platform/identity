import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user requested a comprehensive risk assessment for a digital evidence recovery plan involving activating
            a SIM card to access WhatsApp chat history. This appears to be part of a legal case where the user is
            working with someone named Katya to potentially recover deleted conversations that may contain important
            evidence. The SIM card in question is registered under the name of an opposing party (Maxim), creating
            significant security concerns.
        </Paragraph>
    </Chapter>
);
