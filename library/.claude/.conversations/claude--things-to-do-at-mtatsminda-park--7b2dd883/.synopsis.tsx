import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person asked about fun activities at the top of the Tbilisi funicular, referred to as "Blee see"
            (Tbilisi) in their message. Claude identified this as Mtatsminda Park and provided an overview of
            attractions there, including the Ferris wheel with panoramic city views, the historic Restaurant Funicular,
            amusement rides, ridge walking trails, and the Pantheon at the middle station. Claude recommended going up
            in the evening to catch sunset and city lights.
        </Paragraph>
    </Chapter>
);
