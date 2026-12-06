import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The conversation involved two people: Doug, who was trying to source a specific veterinary-prescribed
            product called KittyBiome Gut Restore FMT Capsules (freeze-dried fecal matter transplant capsules for cats,
            30-count), and Ana, who joined later with a separate image editing request. Doug has a Traveling Mailbox
            account (a US mail forwarding service) and is located outside the US, likely in Tbilisi, Georgia, based on
            context clues.
        </Paragraph>
    </Chapter>
);
