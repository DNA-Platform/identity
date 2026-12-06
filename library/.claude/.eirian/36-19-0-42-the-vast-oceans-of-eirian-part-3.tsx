import { Append, Chapter, Paragraph, Title } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Spread } from '../../.manual/10-the-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Title>[[ 19-0-42-The_Vast_Oceans_of_Eirian__Part_3 ]]</Title>
        <Paragraph>
            <Brief />
            A knowledge file of the project, “19-0-42-The_Vast_Oceans_of_Eirian__Part_3.md”, as it was uploaded to
            Claude.
        </Paragraph>
        <Append
            identifier="file"
            type=".md"
        >
            ![[ file.md ]]
        </Append>
    </Chapter>
);
