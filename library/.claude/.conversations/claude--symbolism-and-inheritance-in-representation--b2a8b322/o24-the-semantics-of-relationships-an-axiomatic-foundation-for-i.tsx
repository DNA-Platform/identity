import { Bold, Chapter, Heading, Line, List, Paragraph, Section, Title, Word } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Opaque } from '../../../.manual/32-the-address~code.tsx';
import { Verbatim } from '../../../.manual/29-the-conversation~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ The Semantics of Relationships: An Axiomatic Foundation for Inheritance v2 ]]</Title>
        <Section>
            <Opaque />
            <Heading>The Semantics of Relationships: An Axiomatic Foundation for Inheritance at version 2</Heading>
            <Heading>The Semantics of Relationships: An Axiomatic Foundation for Inheritance</Heading>
            <Heading>Purpose</Heading>
            <Paragraph>
                Semantic Reference Theory takes relationships as its fundamental subject - not merely as connections between
                things, but as semantic objects worthy of study in their own right. These three axioms establish how
                relationships themselves relate, creating the foundation for inheritance without presupposing what
                inheritance means. Through these constraints, we discover that relationships naturally organize into
                hierarchies of meaning, from the universal to the particular, giving SRT its semantic structure.
            </Paragraph>
            <Heading>The Three Foundational Axioms</Heading>
            <Heading>Axiom 1: Expressing Relationships</Heading>
            <CodeBox
                language="srt"
            >
                {`${''}E[r]: A[x,y,t]: x =t> y =|> x =r> y`}
            </CodeBox>
            <Paragraph>
                <Word>
                    <Bold />
                    Semantic meaning
                </Word>: There exists a referent <Word>
                    <Verbatim />
                    r
                </Word> that represents relationship itself - the pure concept of relating. All referents that express
                relationships inherit from it, making <Word>
                    <Verbatim />
                    r
                </Word> the universal ancestor of every relationship type. This establishes that relationships are semantic
                objects within SRT's domain.
            </Paragraph>
            <Heading>Axiom 2: Specifying Relationships</Heading>
            <CodeBox
                language="srt"
            >
                {`${''}A[x,y]:E[s]: x =s> y :&: A(t: s != t & x =t> y):A[x',y']: x' =s> y' =|> x' =t> y'`}
            </CodeBox>
            <Paragraph>
                <Word>
                    <Bold />
                    Semantic meaning
                </Word>: Every pair has a canonical relationship - a most specific way they relate that implies all other
                relationships between them. This canonical relationship is complete: any other pair sharing it must share
                all the relationships of the original pair.
            </Paragraph>
            <Heading>Axiom 3: Generalizing Relationships</Heading>
            <CodeBox
                language="srt"
            >
                {`${''}A{s,t}: s != t & A[x,y]: x =s> y =|> x =t> y =|> !A[x,y]: x =t> y =|> x =s> y`}
            </CodeBox>
            <Paragraph>
                <Word>
                    <Bold />
                    Semantic meaning
                </Word>: Relationships generalize in one direction only - if every s-relationship is also a t-relationship,
                then t is more general than s, and the reverse cannot hold. This creates the semantic hierarchy from
                specific to general.
            </Paragraph>
            <Heading>The Specification Theorem: Uniqueness of Most Specific Relationships</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Statement
                </Word>: For any x, y, t where <Word>
                    <Verbatim />
                    x =t&gt; y
                </Word>, the referent s guaranteed by Axiom 2 (Specifying Relationships) is unique.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Semantic Purpose
                </Word>: This theorem justifies denoting the most specific relationship between x and y as <Word>
                    <Verbatim />
                    (x,y)
                </Word> - a canonical specification that becomes fundamental to SRT's symbolic apparatus. The uniqueness
                ensures we can speak definitively about THE way x and y most specifically relate.
            </Paragraph>
            <Heading>Formal Proof</Heading>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Given
                    </Word>: For fixed x, y, t ``<Word>
                        <Verbatim />
                         x =t&gt; y 
                    </Word>``
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        By Axiom 2
                    </Word>: A most specific container exists ``<Word>
                        <Verbatim />
                         E&#91;s&#93;: A&#91;u,v&#93;: u =t&gt; v =|&gt; u =s&gt; v 
                    </Word>``
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Assume
                    </Word>: Another distinct container exists ``<Word>
                        <Verbatim />
                         E&#91;r&#93;: r != s &amp; A&#91;u,v&#93;: u =t&gt; v =|&gt; u =r&gt; v 
                    </Word>``
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Consequence
                    </Word>: Every t-relationship appears in both ``<Word>
                        <Verbatim />
                         A&#91;u,v&#93;: u =t&gt; v =|&gt; u =s&gt; v &amp; u =r&gt; v 
                    </Word>``
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Key Lemma
                    </Word>: The containers relate identical pairs ``<Word>
                        <Verbatim />
                         A&#91;u,v&#93;: u =s&gt; v &lt;|=|&gt; u =r&gt; v 
                    </Word>``
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Forward proof
                    </Word> of (5): Assume <Word>
                        <Verbatim />
                        u =s&gt; v
                    </Word>
                </Line>
                <Paragraph>
                    <List />
                    <Line>
                        <Word>
                            <Bold />
                            If
                        </Word> <Word>
                            <Verbatim />
                            u =t&gt; v
                        </Word>: Then <Word>
                            <Verbatim />
                            u =r&gt; v
                        </Word> by (3)
                    </Line>
                    <Line>
                        <Word>
                            <Bold />
                            If
                        </Word> <Word>
                            <Verbatim />
                            u !=t&gt; v
                        </Word>: Then <Word>
                            <Verbatim />
                            u !=s&gt; v
                        </Word> by contrapositive of (2)
                    </Line>
                    <Line>The second case contradicts our assumption</Line>
                    <Line>
                        <Word>
                            <Bold />
                            Therefore
                        </Word>: <Word>
                            <Verbatim />
                            u =s&gt; v =|&gt; u =r&gt; v
                        </Word>
                    </Line>
                </Paragraph>
                <Line>
                    <Word>
                        <Bold />
                        Reverse proof
                    </Word>: By symmetry ``<Word>
                        <Verbatim />
                         u =r&gt; v =|&gt; u =s&gt; v 
                    </Word>``
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Establishing mutual implication
                    </Word>: ``<Word>
                        <Verbatim />
                         A&#91;u,v&#93;: u =s&gt; v =|&gt; u =r&gt; v &amp; A&#91;u,v&#93;: u =r&gt; v =|&gt; u =s&gt; v 
                    </Word>``
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Applying Axiom 3
                    </Word>: Since <Word>
                        <Verbatim />
                        s != r
                    </Word> ``<Word>
                        <Verbatim />
                         A&#91;u,v&#93;: u =s&gt; v =|&gt; u =r&gt; v =|&gt; !A&#91;u,v&#93;: u =r&gt; v =|&gt; u =s&gt; v 
                    </Word>``
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Contradiction emerges
                    </Word>: ``<Word>
                        <Verbatim />
                         A&#91;u,v&#93;: u =r&gt; v =|&gt; u =s&gt; v      &#91;from (8)&#93; !A&#91;u,v&#93;: u =r&gt; v =|&gt; u =s&gt; v     &#91;from (9)&#93; 
                    </Word>``
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Resolution
                    </Word>: The assumption <Word>
                        <Verbatim />
                        r != s
                    </Word> creates contradiction ``<Word>
                        <Verbatim />
                         r == s 
                    </Word>``
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    QED
                </Word>: The most specific relationship between any two referents is unique.
            </Paragraph>
            <Heading>Semantic Achievement</Heading>
            <Heading>The Emergence of Inheritance</Heading>
            <Paragraph>
                Through these axioms, inheritance emerges as a natural relationship between relationship types. We can now
                formally define:
            </Paragraph>
            <CodeBox
                language="srt"
            >
                {`${''}s -> t := A[x,y]: x =s> y =|> x =t> y`}
            </CodeBox>
            <Paragraph>
                The axioms guarantee this inheritance relation has exactly the properties we need: it flows from specific to
                general, never creates cycles, and grounds out in unique most-specific relationships.
            </Paragraph>
            <Heading>Canonical Representation</Heading>
            <Paragraph>
                The uniqueness theorem justifies our notation <Word>
                    <Verbatim />
                    (x,y)
                </Word> for the most specific relationship between x and y. This becomes the foundation for SRT's
                representation functions - we can speak definitively about THE way x and y most specifically relate, not
                just one of several ways.
            </Paragraph>
            <Heading>Semantic Grounding</Heading>
            <Paragraph>
                These axioms reveal that relationships aren't just arbitrary connections but form natural hierarchies of
                meaning. Some ways of relating are more general (like the universal <Word>
                    <Verbatim />
                    r
                </Word>), others more specific (like each unique <Word>
                    <Verbatim />
                    (x,y)
                </Word>). This specificity hierarchy IS the structure of semantic meaning.
            </Paragraph>
            <Heading>Self-Reference and Properties</Heading>
            <Paragraph>
                The framework immediately explains properties as self-relationships. When <Word>
                    <Verbatim />
                    x =p&gt; x
                </Word>, we can investigate <Word>
                    <Verbatim />
                    (x,x)
                </Word> - the most specific way x relates to itself. Properties emerge from self-reference, grounded in the
                same inheritance structure that organizes all relationships.
            </Paragraph>
            <Heading>Computational Reality</Heading>
            <Paragraph>
                In a finite catalogue with N referents, these axioms create a finite, computable structure with at most N³
                relationships. The existence and uniqueness of most-specific relationships means a runtime can find them
                through exhaustive search, even though FOL cannot express this exhaustion directly.
            </Paragraph>
            <Heading>Conclusion</Heading>
            <Paragraph>
                These three axioms—Expressing, Specifying, and Generalizing Relationships—establish the semantic foundation
                of SRT. By showing that relationships can be expressed through a universal referent, specified to exact
                boundaries, and generalized into hierarchies, we reveal that relationships themselves are the architecture
                of meaning. The Specification Theorem proves that every relationship has a unique most-specific form,
                justifying our notation <Word>
                    <Verbatim />
                    (x,y)
                </Word> and enabling precise semantic representation. The title "The Semantics of Relationships" captures
                this core insight: in SRT, understanding how relationships relate to each other IS understanding semantics
                itself. Relationships aren't tools we use to build meaning—they ARE meaning, organized through patterns of
                inheritance from the most specific to the most general.
            </Paragraph>
        </Section>
    </Chapter>
);
