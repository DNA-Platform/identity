import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user is planning a family relocation from Batumi, Georgia and needs to coordinate the timing with their
            children's school year end. They have two children and are seeking enrollment in private schools in Batumi
            that offer Russian education with strong English language programs, specifically looking for schools that
            accept midyear transfers. The conversation focused on determining conservative end dates for the school year
            to plan their departure timing.
        </Paragraph>
    </Chapter>
);
