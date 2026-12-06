import { Append, Chapter, Paragraph, Title } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Spread } from '../../.manual/10-the-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Title>[[ Doug: Prelude to Semantic Reference Theory: A Formalism...... ]]</Title>
        <Paragraph>
            <Brief />
            A knowledge file of the project, “Doug: Prelude to Semantic Reference Theory: A Formalism...”, as it was
            uploaded to Claude.
        </Paragraph>
        <Append
            identifier="file"
            type=".txt"
        >
            ![[ file.txt ]]
        </Append>
    </Chapter>
);
