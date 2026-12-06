import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user is managing a complex international relocation from Turkey to Georgia while dealing with urgent
            veterinary needs for two cats, one requiring immediate treatment for a chronic condition. They are
            coordinating this move with Ana and children, while managing personal mobility limitations from recent
            surgery. The conversation focused on researching KIVI veterinary clinic in Tbilisi as a potential treatment
            facility, which Claude found to be a multi-departmental veterinary institute with specialists in neurology,
            orthopedics, oncology, and other fields, receiving strong reviews from international clients for
            evidence-based medicine approaches.
        </Paragraph>
    </Chapter>
);
