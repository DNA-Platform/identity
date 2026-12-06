import { Append, Chapter, Paragraph, Title } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Spread } from '../../.manual/10-the-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Title>[[ 3-18-40-The_Vast_Oceans_of_Eirian__Part_2 ]]</Title>
        <Paragraph>
            <Brief />
            A knowledge file of the project, “3-18-40-The_Vast_Oceans_of_Eirian__Part_2.md”, as it was uploaded to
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
