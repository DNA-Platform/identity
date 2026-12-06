import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user is planning to get married in Tbilisi, Georgia and needed guidance on document preparation and
            marriage registration services. Both parties are divorced with apostilled divorce certificates already in
            hand, requiring notarized Georgian translations of their passports and divorce documents, plus witness
            arrangements for the ceremony at the House of Justice. The user specifically wanted an all-in-one service
            rather than handling translations independently, with plans to complete everything on a Monday.
        </Paragraph>
    </Chapter>
);
