import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person lives in Tbilisi, Georgia (the country) and is renting an apartment from a colleague named
            Zuka/Zura Chinchaladze, who works at GPI Holding (a major Georgian insurance company under Vienna Insurance
            Group) and studied at Nottingham Trent University in the UK. The person noticed artwork on the apartment
            walls signed "Zura" and wanted to determine whether their landlord might be an artist, prompted partly by a
            "digital creator" tag on his Facebook profile.
        </Paragraph>
    </Chapter>
);
