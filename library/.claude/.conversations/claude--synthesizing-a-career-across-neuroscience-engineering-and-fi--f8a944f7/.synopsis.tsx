import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user is exploring a business idea combining mathematical pattern design with AI-generated SVG files and
            blockchain NFT sales. They have a background in neuroscience and programming, with access to Adobe
            Illustrator skills through a collaborator named Ana. The user's core insight is that AI-generated patterns
            have quality gaps that their mathematical precision and programming skills can address, creating a
            defensible moat in the surface pattern design market.
        </Paragraph>
    </Chapter>
);
