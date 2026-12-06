import { Append, Chapter, Paragraph, Title } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Spread } from '../../.manual/10-the-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Title>[[ tsconfig..node ]]</Title>
        <Paragraph>
            <Brief />
            A knowledge file of the project, “tsconfig.node.json”, as it was uploaded to Claude.
        </Paragraph>
        <Append
            identifier="file"
            type=".json"
        >
            ![[ file.json ]]
        </Append>
    </Chapter>
);
