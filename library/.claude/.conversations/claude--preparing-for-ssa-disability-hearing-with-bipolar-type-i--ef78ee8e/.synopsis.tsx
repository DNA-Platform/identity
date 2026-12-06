import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person is preparing for an SSA Administrative Law Judge (ALJ) disability hearing scheduled for the
            following day, represented by Binder &amp; Binder law firm. They have a strong academic and professional
            background including published research in a major neuroscience journal and co-ownership of a quantitative
            hedge fund, but have struggled to maintain consistent employment due to personal health circumstances. The
            conversation began with Claude researching SSA disability processes, ALJ hearing structure, the SSA Blue
            Book listing criteria, vocational expert testimony, and Binder &amp; Binder's background, providing a
            thorough briefing before document work began.
        </Paragraph>
    </Chapter>
);
