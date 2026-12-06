import { Append, Chapter, Paragraph, Title } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Spread } from '../../.manual/10-the-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Title>[[ 9..2 - Implementing the Architecture of MY Consciousness ]]</Title>
        <Paragraph>
            <Brief />
            A knowledge file of the project, “9.2 - Implementing the Architecture of MY Consciousness.md”, as it was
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
