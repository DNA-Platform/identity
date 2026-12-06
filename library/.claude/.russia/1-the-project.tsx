import { Chapter, Heading, Paragraph, Section, Title } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Spread } from '../../.manual/10-the-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Title>[[ The Project ]]</Title>
        <Paragraph>
            <Brief />
            Questions about Russia. Russian law. Russian government. Russian media. When a great nation is under
            authoritarian control, one cannot use the same decision tree or priors that they were in America or in an
            ethical society to make decisions. So this is a project due to develop those processes in a way that’s
            isolated from the rest of the account, so it has room to be different
        </Paragraph>
        <Section>
            <Heading>Its instructions</Heading>
            <Paragraph>
                No instructions were set on this project.
            </Paragraph>
        </Section>
    </Chapter>
);
