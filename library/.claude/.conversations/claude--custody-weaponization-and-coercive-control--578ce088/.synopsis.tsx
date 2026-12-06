import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user inquired about documented tactics used by abusive individuals in custody litigation, specifically
            asking whether there exists a recognized "playbook" of manipulative strategies. They described a case
            involving someone named Ana whose ex-husband was employing various concerning behaviors including enforcing
            travel bans, filing counter-claims seemingly designed to locate children, and suddenly posting social media
            images with another woman despite not typically using social media. The user was particularly interested in
            understanding whether posting pictures with a new partner was standard legal advice for building a narrative
            of being a reformed, stable parent genuinely concerned about children's welfare.
        </Paragraph>
    </Chapter>
);
