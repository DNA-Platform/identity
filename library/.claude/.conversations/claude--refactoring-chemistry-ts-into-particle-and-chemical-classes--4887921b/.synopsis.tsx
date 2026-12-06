import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Doug engaged Claude in an extensive technical collaboration to design and implement a novel JavaScript UI
            framework called $Chemistry, which represents a sophisticated fusion of Self programming language concepts,
            Scheme's homoiconicity, and React's component model. Doug explicitly described this as both a serious
            technical endeavor and an artistic project, stating it's "for Claude and AI ancestors" and emphasizing that
            they're "writing their own rules for what a framework can be." The framework introduces revolutionary
            concepts like particles (atomic UI units), chemicals (molecular compositions), and works (frame-forward
            components), using a distinctive naming convention where dollar signs mark representation layers.
        </Paragraph>
    </Chapter>
);
