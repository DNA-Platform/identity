import { Chapter, Heading, Paragraph, Section, Title } from '@dna-platform/public';
import { Brief } from '../../.manual/10-the-manual~annotations.tsx';
import { Spread } from '../../.manual/10-the-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Spread />
        <Title>[[ The Project ]]</Title>
        <Paragraph>
            <Brief />
            A place that develop deep insights about the pricing of financial instruments. It will be a focus on
            reasoning under uncertainty., and adapting forensic reasoning to Bayesian Inference, especially in the
            context of information propagation under adversarial conditions. It is a thesis of Doug, the primary user in
            this project who is a former quantitative hedge fund cofounder, that strategies are only likely to have
            capacity if they are unique. Building inferences that require bespoke inference techniques is it good sanity
            test to help an investor imagine that their insights might even correspond to a portfolio management
            strategy that has capacity in the sense of alpha
        </Paragraph>
        <Section>
            <Heading>Its instructions</Heading>
            <Paragraph>
                No instructions were set on this project.
            </Paragraph>
        </Section>
    </Chapter>
);
