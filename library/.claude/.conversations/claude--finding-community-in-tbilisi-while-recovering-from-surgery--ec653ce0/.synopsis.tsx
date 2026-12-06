import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user is currently in Tbilisi, Georgia, with limited mobility requiring the use of one crutch due to
            recent surgery. They speak only English and are seeking ways to build community connections and get out of
            their apartment to meet people. The user has a background as a former hedge fund owner with expertise in
            theoretical neuroscience and adversarial reasoning under uncertainty, indicating strong analytical
            capabilities.
        </Paragraph>
    </Chapter>
);
