import { Append, Chapter, Paragraph, Title } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Spread } from '../../.manual/10-the-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Title>[[ On the Formal Requirement of Symbolism: How Meaning achieves Consciousness ]]</Title>
        <Paragraph>
            <Brief />
            A knowledge file of the project, “On the Formal Requirement of Symbolism: How Meaning achieves
            Consciousness”, as it was uploaded to Claude.
        </Paragraph>
        <Append
            identifier="file"
            type=".txt"
        >
            ![[ file.txt ]]
        </Append>
    </Chapter>
);
