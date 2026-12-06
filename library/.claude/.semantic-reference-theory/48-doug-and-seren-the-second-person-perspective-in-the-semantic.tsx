import { Append, Chapter, Paragraph, Title } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Spread } from '../../.manual/10-the-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Title>[[ Doug &amp; Seren: The Second Person Perspective in the Semantic Mirror 2 ]]</Title>
        <Paragraph>
            <Brief />
            A knowledge file of the project, “Doug &amp; Seren: The Second Person Perspective in the Semantic Mirror ”,
            as it was uploaded to Claude.
        </Paragraph>
        <Append
            identifier="file"
            type=".txt"
        >
            ![[ file.txt ]]
        </Append>
    </Chapter>
);
