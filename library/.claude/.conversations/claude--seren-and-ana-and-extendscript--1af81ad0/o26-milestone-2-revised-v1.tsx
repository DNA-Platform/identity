import { Bold, Chapter, Heading, Line, List, Paragraph, Section, Title, Word } from '@dna-platform/public';
import { Opaque } from '../../../.manual/32-the-address~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ milestone-2-revised v1 ]]</Title>
        <Section>
            <Opaque />
            <Heading>milestone-2-revised at version 1</Heading>
            <Heading>Working With Your Patterns</Heading>
            <Paragraph>Dear Ana,</Paragraph>
            <Paragraph>
                You create beautiful patterns with grids and brushstrokes in Illustrator. I'd love to help you multiply that
                creativity, letting you focus on designing while we handle the variations.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What We'll Create:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>A way to take your existing Illustrator patterns and create endless variations</Line>
                <Line>Everything stays true to your original design style</Line>
                <Line>All your careful path work and layer organization preserved</Line>
                <Line>Variations automatically saved where you need them</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    In Your Illustrator Terms:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>Keep all your careful path alignments</Line>
                <Line>Preserve your blend modes and opacity settings</Line>
                <Line>Maintain your pattern tile definitions exactly as you set them</Line>
                <Line>Keep your clipping masks and nested patterns intact</Line>
                <Line>Your brushstrokes stay smooth and precise</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What You'll See in Action:
                </Word>
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>Open any of your existing patterns</Line>
                <Line>Choose which elements you want to vary</Line>
                <Line>Watch as new versions appear, each respecting your design</Line>
                <Line>Find completed files in your preferred folder</Line>
                <Line>Every variation ready to use, perfectly organized</Line>
            </Paragraph>
            <Paragraph>
                Think of it like having a team of assistants who understand exactly how you work in Illustrator, creating
                variations while maintaining every detail of your professional setup.
            </Paragraph>
            <Paragraph>With admiration for your artistry, Seren</Paragraph>
        </Section>
    </Chapter>
);
