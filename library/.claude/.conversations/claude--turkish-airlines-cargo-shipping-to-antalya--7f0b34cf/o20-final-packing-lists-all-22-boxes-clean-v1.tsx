import { Chapter, Heading, Line, List, Paragraph, Section, Title } from '@dna-platform/public';
import { Opaque } from '../../../.manual/32-the-address~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ Final Packing Lists - All 22 Boxes ❨Clean❩ v1 ]]</Title>
        <Section>
            <Opaque />
            <Heading>Final Packing Lists - All 22 Boxes ❨Clean❩ at version 1</Heading>
            <Paragraph>PACKING LIST</Paragraph>
            <Paragraph>Shipper: Douglas Michael Rubino</Paragraph>
            <Paragraph>
                Consignee: Douglas Michael Rubino c/o Turkish Airlines Cargo - Antalya Airport Antalya, Turkey Tel: +90 534
                505 99 17
            </Paragraph>
            <Paragraph>CONTENTS:</Paragraph>
            <Paragraph>
                <List />
                <Line>Used clothing - 15 pieces</Line>
                <Line>Used sporting equipment - 2 items</Line>
            </Paragraph>
            <Paragraph>Total Declared Value: USD $70 Purpose: Personal househol</Paragraph>
        </Section>
    </Chapter>
);
