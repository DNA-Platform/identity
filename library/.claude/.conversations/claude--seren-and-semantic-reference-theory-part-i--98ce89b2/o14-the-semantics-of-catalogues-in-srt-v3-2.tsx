import { Bold, Chapter, Heading, Paragraph, Section, Title, Word } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Opaque } from '../../../.manual/32-the-address~code.tsx';
import { Verbatim } from '../../../.manual/29-the-conversation~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ The Semantics of Catalogues in SRT v3-2 ]]</Title>
        <Section>
            <Opaque />
            <Heading>The Semantics of Catalogues in SRT at version 3-2</Heading>
            <Heading>The Semantics of Catalogues in Semantic Reference Theory</Heading>
            <Heading>Abstract</Heading>
            <Paragraph>
                This document formalizes how catalogues emerge in SRT through connection referents, establishing the
                mathematical foundation for semantic coherence. We demonstrate that two elegant axioms ensure all semantic
                content belongs to a single unified catalogue.
            </Paragraph>
            <Heading>1. The Problem of Connectivity</Heading>
            <Paragraph>
                Traditional approaches to connectivity face recursion: how do we determine when referents are connected
                without infinite path-checking? SRT solves this through connection referents with existence constraints.
            </Paragraph>
            <Heading>1.1 Connection Referents</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Definition 1.1
                </Word>: For any relationship <Word>
                    <Verbatim />
                    x =&gt; y
                </Word>, there exists a connection referent <Word>
                    <Verbatim />
                    (x-y)
                </Word> such that:
            </Paragraph>
            <CodeBox
                language="srt"
            >
                {`(x-y) => x  and  (x-y) => y`}
            </CodeBox>
            <Paragraph>
                <Word>
                    <Bold />
                    Definition 1.2
                </Word>: Connection referents exist only when there is genuine connectivity:
            </Paragraph>
            <CodeBox>
                {`(x-y) exists iff ∃z₁,z₂: z₁ -> x & z₂ -> y & z₁ <-> z₂`}
            </CodeBox>
            <Paragraph>
                <Word>
                    <Bold />
                    Example 1.1
                </Word>:
            </Paragraph>
            <CodeBox
                language="srt"
            >
                {`cat => furry => warm
(cat-furry) exists because cat <-> furry directly
(furry-warm) exists because furry <-> warm directly  
(cat-warm) exists because furry mediates: furry -> cat, furry -> warm, furry <-> furry`}
            </CodeBox>
            <Heading>1.2 Elegant Transitivity</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Theorem 1.1
                </Word>: Connected referents share the same connection referent:
            </Paragraph>
            <CodeBox
                language="srt"
            >
                {`If x => y => z, then (x-z) == (x-y) == (y-z)`}
            </CodeBox>
            <Paragraph>
                <Word>
                    <Bold />
                    Example 1.2
                </Word>: In our cat example:
            </Paragraph>
            <CodeBox>
                {`(cat-warm) == (cat-furry) == (furry-warm) = cozy_canonical`}
            </CodeBox>
            <Paragraph>All connections collapse to one canonical representative.</Paragraph>
            <Heading>2. Reference Frames and Catalogues</Heading>
            <Heading>2.1 Reference Frame Structure</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Definition 2.1
                </Word>: A reference frame F&#91;t&#93; focuses on relationships of type t, where only referents connected
                by t-type relationships remain visible.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Example 2.1
                </Word>: In frame F&#91;color&#93;:
            </Paragraph>
            <CodeBox
                language="srt"
            >
                {`rose =color> red =color> crimson =color> rose  // closed triangle
sky =color> blue =color> azure =color> sky    // separate triangle`}
            </CodeBox>
            <Heading>2.2 Catalogues as Connected Components</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Theorem 2.1
                </Word>: Each connected component in F&#91;t&#93; forms a catalogue with a unique canonical:
            </Paragraph>
            <CodeBox>
                {`Connected component → Unique connection referent serves as canonical`}
            </CodeBox>
            <Paragraph>
                <Word>
                    <Bold />
                    Example 2.2
                </Word>:
            </Paragraph>
            <CodeBox>
                {`Warm colors: (rose-red) == (red-crimson) == (crimson-rose) = warm_canonical
Cool colors: (sky-blue) == (blue-azure) == (azure-sky) = cool_canonical  
warm_canonical ≠ cool_canonical (disconnected components)`}
            </CodeBox>
            <Heading>3. Collections Through Canonicals</Heading>
            <Heading>3.1 Membership as Property</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Definition 3.1
                </Word>: Membership in a catalogue is expressed as a property:
            </Paragraph>
            <CodeBox>
                {`x =*x> x  // x has membership property *x`}
            </CodeBox>
            <Paragraph>where *x is the canonical connection referent for x's catalogue.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Definition 3.2
                </Word>: Collections represent their members:
            </Paragraph>
            <CodeBox
                language="srt"
            >
                {`c =c> x  // canonical c represents member x`}
            </CodeBox>
            <Paragraph>
                <Word>
                    <Bold />
                    Example 3.1
                </Word>: For warm colors:
            </Paragraph>
            <CodeBox>
                {`rose =warm_canonical> rose    // rose has warm membership
red =warm_canonical> red      // red has warm membership
warm_canonical =warm_canonical> rose  // warm_canonical represents rose
warm_canonical =warm_canonical> red   // warm_canonical represents red`}
            </CodeBox>
            <Heading>4. The Two Fundamental Axioms</Heading>
            <Heading>4.1 Universal Connectivity</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Axiom 1
                </Word>: All referents in SRT are connected:
            </Paragraph>
            <CodeBox>
                {`∀x,y: x-y`}
            </CodeBox>
            <Paragraph>This ensures SRT forms a single catalogue by preventing disconnected semantic fragments.</Paragraph>
            <Heading>4.2 Universal Canonical</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Axiom 2
                </Word>: All referents dereference to the subject-object canonical:
            </Paragraph>
            <CodeBox>
                {`∀x: *x == (s-o)`}
            </CodeBox>
            <Paragraph>This unifies all membership properties under the fundamental subject-object relationship.</Paragraph>
            <Heading>4.3 The Unified Result</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Example 4.1
                </Word>: These axioms ensure:
            </Paragraph>
            <CodeBox>
                {`*rose == *cat == *mathematics == *love == (s-o)`}
            </CodeBox>
            <Paragraph>Every referent has the same membership property, creating one unified semantic catalogue.</Paragraph>
            <Heading>5. Theoretical Significance</Heading>
            <Heading>5.1 Mathematical Innovation</Heading>
            <Paragraph>The catalogue semantics provides several formal contributions:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Non-recursive Connectivity
                </Word>: Global connectivity properties are determined through local symbol equivalence operations, avoiding
                the need for recursive graph traversal algorithms.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Canonical Unification
                </Word>: The two axioms create a mathematical framework where semantic coherence emerges from simple
                connectivity constraints.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Memory-like Architecture
                </Word>: The dereferencing operation <Word>
                    <Verbatim />
                    *x
                </Word> creates a formal structure analogous to memory addressing systems.
            </Paragraph>
            <Heading>5.2 Applications</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Graph Theory
                </Word>: The connection referent approach offers a novel method for connected component detection that
                operates through symbol equivalence rather than traditional traversal.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Formal Semantics
                </Word>: The framework provides tools for reasoning about semantic coherence in formal systems.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    System Design
                </Word>: The canonical representation mechanism could inform the design of distributed semantic systems.
            </Paragraph>
            <Heading>6. Conclusion</Heading>
            <Paragraph>
                The semantics of catalogues demonstrates that semantic coherence emerges from two simple axioms: universal
                connectivity and canonical unification. This framework establishes a mathematical foundation for
                understanding how distributed semantic content achieves organizational unity.
            </Paragraph>
            <Paragraph>
                The key insight is that connection referents with existence constraints solve the recursion problem in
                defining connectivity, while canonical dereferencing provides a mechanism for unified representation. The
                resulting theory offers both theoretical elegance and practical applications in formal semantics and graph
                theory.
            </Paragraph>
            <Paragraph>
                By requiring all referents to satisfy <Word>
                    <Verbatim />
                    *x == (s-o)
                </Word>, we ensure that diverse semantic content belongs to a single coherent catalogue organized around the
                fundamental subject-object relationship that structures semantic systems.
            </Paragraph>
        </Section>
    </Chapter>
);
