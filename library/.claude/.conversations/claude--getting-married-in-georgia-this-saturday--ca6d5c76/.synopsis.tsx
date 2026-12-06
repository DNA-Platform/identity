import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user and their fiancé Ana are in Tbilisi, Georgia seeking to get married quickly, initially hoping for a
            Saturday ceremony but ultimately planning for Friday administrative registration. The user is American and
            Ana is Russian with children who would attend the ceremony. They have apostilled documents ready for
            marriage registration. Claude conducted extensive web research to provide detailed guidance on Georgia's
            marriage registration process, clarifying the differences between ceremonial and administrative options at
            the House of Justice.
        </Paragraph>
    </Chapter>
);
