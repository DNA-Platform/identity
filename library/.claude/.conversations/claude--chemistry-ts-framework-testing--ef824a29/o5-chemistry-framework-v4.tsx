import { Chapter, Heading, Section, Title } from '@dna-platform/public';
import { Opaque } from '../../../.manual/32-the-address~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ chemistry-framework v4 ]]</Title>
        <Section>
            <Opaque />
            <Heading>chemistry-framework at version 4</Heading>
        </Section>
    </Chapter>
);
