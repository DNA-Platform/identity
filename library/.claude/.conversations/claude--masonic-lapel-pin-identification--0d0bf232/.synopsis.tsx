import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user shared photos of items from their grandfather's collection, seeking identification and valuation
            assistance. Their grandfather was a jeweler who accumulated gemstones, cameos, and various collectibles. The
            conversation began with a Masonic lapel pin featuring the classic Square and Compasses with the letter "G"
            in gold on a dark brown/maroon enamel background. Claude identified it as a standard Freemason membership
            pin typically worn on jacket lapels.
        </Paragraph>
    </Chapter>
);
