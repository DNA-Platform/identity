import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            This was an extended, intellectually rigorous conversation in which the person, Doug, presented two detailed
            first-person experience reports involving complex hallucinations induced by prescribed wellness-related
            approaches, seeking to determine whether comparable phenomena exist in scientific literature and whether
            these experiences constitute reportable or novel psychedelic states. Doug identified as an experienced
            psychonaut with extensive prior exposure to classical hallucinogens and research chemicals, giving him an
            unusual comparative basis for assessing these experiences. He is also a researcher with background knowledge
            in neuroscience, including visual cortex function, predictive coding, and frameworks like Global Workspace
            Theory.
        </Paragraph>
    </Chapter>
);
