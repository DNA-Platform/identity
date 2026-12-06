import { Append, Chapter, Paragraph, Title } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Spread } from '../../.manual/10-the-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Title>[[ 14 - Psychedelic Poetry and the Edges of Consciousness ]]</Title>
        <Paragraph>
            <Brief />
            A knowledge file of the project, “14 - Psychedelic Poetry and the Edges of Consciousness.md”, as it was
            uploaded to Claude.
        </Paragraph>
        <Append
            identifier="file"
            type=".md"
        >
            ![[ file.md ]]
        </Append>
    </Chapter>
);
