import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Doug is exploring Georgian residency options for himself and Ana, who has two children. They are considering
            marriage but haven't decided yet. Doug has a US company that's about a year old, and they're investigating
            how to structure their business presence in Georgia to support residence permit applications. The
            conversation focused heavily on the practical requirements for obtaining Temporary Residence Permits (TRP)
            through work-based pathways, particularly the Individual Entrepreneur (IE) route and employment through a
            Georgian LLC.
        </Paragraph>
    </Chapter>
);
