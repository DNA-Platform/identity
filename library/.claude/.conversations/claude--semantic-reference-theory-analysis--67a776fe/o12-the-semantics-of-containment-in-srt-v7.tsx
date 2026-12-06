import { Bold, Chapter, Heading, Line, List, Paragraph, Section, Title, Word } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Opaque } from '../../../.manual/32-the-address~code.tsx';
import { Verbatim } from '../../../.manual/29-the-conversation~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ The Semantics of Containment in SRT v7 ]]</Title>
        <Section>
            <Opaque />
            <Heading>The Semantics of Containment in SRT at version 7</Heading>
            <Heading>The Semantics of Containment: A Primitive Form of Representation</Heading>
            <Heading>Abstract</Heading>
            <Paragraph>
                We present containment as a fundamental form of representation in Semantic Reference Theory (SRT), showing
                how containers naturally enforce non-self-containment through the semantic structure of representation
                rather than through arbitrary axioms. We demonstrate that the relationship <Word>
                    <Verbatim />
                    container =contains&gt; element
                </Word> serves as the primitive from which various collection types (sets, lists, bags) inherit their
                specific semantic properties. Most remarkably, we prove that Russell's Paradox cannot arise in this
                framework because self-containment would require a container to be identical to its own relationship type—a
                semantic impossibility in SRT's representation structure.
            </Paragraph>
            <Heading>1. The Container as Primitive</Heading>
            <Heading>1.1 Basic Definition</Heading>
            <Paragraph>
                In SRT, we introduce the container as an objective form that relates to its elements through containment:
            </Paragraph>
            <CodeBox
                language="srt"
            >
                {`container =contains> x
container =contains> y
container =contains> z`}
            </CodeBox>
            <Paragraph>
                Where <Word>
                    <Verbatim />
                    contains -&gt; represents
                </Word>, establishing that containment is a specialized form of representation designed for multiplicity.
            </Paragraph>
            <Heading>1.2 Canonical Notation</Heading>
            <Paragraph>The canonical form of a container uses set notation with parenthetical symbolization:</Paragraph>
            <CodeBox>
                {`({x, y, z}) =({x, y, z})> {x, y, z}
@ =@> ({x, y, z})`}
            </CodeBox>
            <Paragraph>
                Here <Word>
                    <Verbatim />
                    (&#123;x, y, z&#125;)
                </Word> serves as the symbol for the container <Word>
                    <Verbatim />
                    &#123;x, y, z&#125;
                </Word>, making it a representative in the current frame @.
            </Paragraph>
            <Heading>1.3 Synthetic Membership</Heading>
            <Paragraph>For literals that cannot serve as subjects, we define a synthetic inverse:</Paragraph>
            <CodeBox
                language="srt"
            >
                {`x =|in> container  :=  container =contains> x`}
            </CodeBox>
            <Paragraph>
                This allows us to express membership from the element's perspective even when the element is literal
                (objective only).
            </Paragraph>
            <Heading>2. The Impossibility of Self-Containment</Heading>
            <Heading>2.1 The Semantic Proof</Heading>
            <Paragraph>Consider a container c that allegedly contains itself:</Paragraph>
            <CodeBox>
                {`c == {x, y, z, c}`}
            </CodeBox>
            <Paragraph>For this to express containment, we would need:</Paragraph>
            <CodeBox
                language="srt"
            >
                {`c =contains> c`}
            </CodeBox>
            <Paragraph>However, this could only work if we had:</Paragraph>
            <CodeBox
                language="srt"
            >
                {`c =c> c`}
            </CodeBox>
            <Paragraph>But for representation in SRT:</Paragraph>
            <CodeBox
                language="srt"
            >
                {`x =x> y requires x != y`}
            </CodeBox>
            <Paragraph>
                When x == y, the relationship <Word>
                    <Verbatim />
                    x =x&gt; x
                </Word> expresses a property (self-relationship), not representation.
            </Paragraph>
            <Paragraph>
                Therefore: <Word>
                    <Verbatim />
                    c =c&gt; c
                </Word> cannot express containment—it expresses a property of c.
            </Paragraph>
            <Heading>2.2 The Deep Structure</Heading>
            <Paragraph>This proof reveals that:</Paragraph>
            <Paragraph>
                <List />
                <Line>Self-containment would require a container to BE its own relationship type</Line>
                <Line>Representation requires distinction between representer and represented</Line>
                <Line>Properties (self-relationships) are fundamentally different from representation</Line>
                <Line>Russell's Paradox cannot arise because the semantic structure prevents it</Line>
            </Paragraph>
            <Heading>3. Alternative Semantic Forms</Heading>
            <Heading>3.1 The Collection Form</Heading>
            <CodeBox
                language="srt"
            >
                {`collection =collects> x`}
            </CodeBox>
            <Paragraph>
                <Word>
                    <Bold />
                    Advantages
                </Word>: Familiar terminology <Word>
                    <Bold />
                    Disadvantages
                </Word>: The verb "collects" implies agency—as if the collection actively gathers its elements
            </Paragraph>
            <Heading>3. Alternative Semantic Forms</Heading>
            <Heading>3.1 The Collection Form</Heading>
            <CodeBox
                language="srt"
            >
                {`collection =collects> x`}
            </CodeBox>
            <Paragraph>
                <Word>
                    <Bold />
                    Advantages
                </Word>: Familiar terminology <Word>
                    <Bold />
                    Disadvantages
                </Word>: The verb "collects" implies agency—as if the collection actively gathers its elements
            </Paragraph>
            <Heading>3.2 The Container Form</Heading>
            <CodeBox
                language="srt"
            >
                {`container =contains> x`}
            </CodeBox>
            <Paragraph>
                <Word>
                    <Bold />
                    Advantages
                </Word>: Purely structural with no implied agency, natural conjugation (container/contains/contained),
                allows complex inheritance patterns <Word>
                    <Bold />
                    Disadvantages
                </Word>: May sound less mathematical than "set" or "collection"
            </Paragraph>
            <Heading>3.3 The Set Form</Heading>
            <CodeBox
                language="srt"
            >
                {`set =sets> x`}
            </CodeBox>
            <Paragraph>
                <Word>
                    <Bold />
                    Advantages
                </Word>: Connects to the programming concept of "setting" values, carries mathematical connotations <Word>
                    <Bold />
                    Disadvantages
                </Word>: The term "set" implies uniqueness constraints that may not apply to all containers
            </Paragraph>
            <Heading>3.4 Why Container Works Best</Heading>
            <Paragraph>The term "container" succeeds because:</Paragraph>
            <Paragraph>
                <List />
                <Line>It's purely structural (no implied agency)</Line>
                <Line>It naturally conjugates: container/contains/contained</Line>
                <Line>It allows inheritance for complex patterns (ordered, multi-element, typed)</Line>
                <Line>It's semantically neutral about implementation</Line>
            </Paragraph>
            <Heading>4. Inheritance and Specialization</Heading>
            <Heading>4.1 Ordered Containers with Indexed Relationships</Heading>
            <Paragraph>
                For ordered collections like &#123;x, x, y, z, y&#125;, we use a "next" referent n to create indexed
                positions. The first element x appears at the base position through the relationship c =c&gt; x. The second
                x appears at the next position through c =(c,n)&gt; x, where (c,n) inherits from c through (c,n) -&gt; c.
                The first y appears at position two through c =((c,n),n)&gt; y with ((c,n),n) -&gt; (c,n). The element z
                appears at position three through c =(((c,n),n),n)&gt; z with (((c,n),n),n) -&gt; ((c,n),n). Finally, the
                second y appears at position four through c =((((c,n),n),n),n)&gt; y with ((((c,n),n),n),n) -&gt;
                (((c,n),n),n).
            </Paragraph>
            <CodeBox
                language="srt"
            >
                {`c =c> x
c =(c,n)> x  & (c,n) -> c
c =((c,n),n)> y & ((c,n),n) -> (c,n)
c =(((c,n),n),n)> z & (((c,n),n),n) -> ((c,n),n)
c =((((c,n),n),n),n)> y & ((((c,n),n),n),n) -> (((c,n),n),n)`}
            </CodeBox>
            <Paragraph>
                The relationships form a chain through inheritance where each position inherits from the previous, the same
                element can appear at multiple positions, and the structure naturally expresses ordering and multiplicity.
                This elegant construction shows how complex data structures emerge from simple inheritance patterns. The
                "next" concept allows us to build positional semantics without external indexing.
            </Paragraph>
            <Heading>4.2 Set as Unique Container</Heading>
            <Paragraph>
                Sets inherit from container but add a crucial constraint through their relational form. The verb "sets"
                connects naturally to the programming concept of setting a variable - when we say <Word>
                    <Verbatim />
                    set =sets&gt; x
                </Word>, we're establishing a definitive assignment, much like setting a variable's value in code.
            </Paragraph>
            <Paragraph>For a set containing &#123;x, y, z&#125;, we express this as:</Paragraph>
            <CodeBox
                language="srt"
            >
                {`set -> container
set =sets> x & (set,x) == set
set =sets> y & (set,y) == set
set =sets> z & (set,z) == set`}
            </CodeBox>
            <Paragraph>
                The constraint <Word>
                    <Verbatim />
                    (set,x) == set
                </Word> means that set IS the most specific relationship to x. This creates natural uniqueness - since each
                element can have only one most specific relationship with the set, duplicates are impossible.
            </Paragraph>
            <Paragraph>
                For a particular set instance s inheriting from the set type, the pattern becomes even more elegant:
            </Paragraph>
            <CodeBox
                language="srt"
            >
                {`s -> set
s =s> x & (s,x) == s
s =s> y & (s,y) == s
s =s> z & (s,z) == s`}
            </CodeBox>
            <Paragraph>
                Here, the specific set s uses itself as the relationship type to its elements. The beauty of this
                construction is that s simultaneously serves as:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>The container (the objective form)</Line>
                <Line>The relationship type (the relational form)</Line>
                <Line>The most specific connection to each element</Line>
            </Paragraph>
            <Paragraph>
                This triple role means that asking "x =|in&gt; s?" reduces to checking whether <Word>
                    <Verbatim />
                    s =s&gt; x
                </Word> holds. The set doesn't just contain its elements - it IS the definitive relationship to them,
                creating a semantic structure where membership and identity intertwine. The inheritance from container
                provides the basic containment structure, while the canonical relationship constraint ensures the unique,
                definitive nature that makes a set a set.
            </Paragraph>
            <Heading>5. The Beauty of Semantic Emergence</Heading>
            <Heading>5.1 No Arbitrary Axioms</Heading>
            <Paragraph>Traditional set theory requires axioms like:</Paragraph>
            <Paragraph>
                <List />
                <Line>Foundation: No set contains itself</Line>
                <Line>Pairing: Sets exist containing given elements</Line>
                <Line>Union: Sets can be combined</Line>
            </Paragraph>
            <Paragraph>In SRT's containment semantics, these emerge naturally:</Paragraph>
            <Paragraph>
                <List />
                <Line>Non-self-containment: Falls out of representation semantics</Line>
                <Line>Element containment: Direct from container =contains&gt; x</Line>
                <Line>Union: Containers can contain containers</Line>
            </Paragraph>
            <Heading>5.2 The Beauty of Semantic Constraints</Heading>
            <Paragraph>
                By grounding set theory in representation semantics, we see that the complex indexed relationships of
                ordered containers (with their inheritance chains) are precisely what sets eliminate through their canonical
                constraint. The set's requirement that (set, x) == set prevents the elaborate position-tracking that ordered
                containers use, forcing uniqueness as a natural consequence of semantic structure.
            </Paragraph>
            <Heading>6. Theoretical Implications</Heading>
            <Heading>6.1 Representation vs Containment</Heading>
            <Paragraph>
                While <Word>
                    <Verbatim />
                    contains -&gt; represents
                </Word>, containment is specialized for:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>Multiple simultaneous relationships</Line>
                <Line>Preservation of element identity</Line>
                <Line>Structural rather than symbolic relationships</Line>
            </Paragraph>
            <Heading>6.2 The Computational Perspective</Heading>
            <Paragraph>Containers in SRT map naturally to computational structures:</Paragraph>
            <Paragraph>
                <List />
                <Line>Sets: Hash tables with uniqueness</Line>
                <Line>Lists: Arrays with ordering</Line>
                <Line>Bags: Multisets with counting</Line>
                <Line>Trees: Nested containers</Line>
            </Paragraph>
            <Heading>6.3 The Philosophical Achievement</Heading>
            <Paragraph>By grounding set theory in representation semantics, we:</Paragraph>
            <Paragraph>
                <List />
                <Line>Eliminate paradoxes through meaning structure</Line>
                <Line>Unify mathematical and linguistic concepts</Line>
                <Line>Show that logical constraints emerge from semantic necessity</Line>
            </Paragraph>
            <Heading>7. Conclusion</Heading>
            <Paragraph>
                The semantics of containment reveals that containers are not arbitrary mathematical constructs but
                fundamental semantic objects that emerge from the structure of representation itself. The impossibility of
                self-containment isn't a rule we impose but a consequence of what it means to represent. This suggests a new
                foundation for mathematics where paradoxes dissolve through proper semantic understanding rather than
                through restrictive axioms.
            </Paragraph>
            <Paragraph>
                The choice of "container" as our primitive term reflects its semantic neutrality and natural conjugation
                patterns. From this single relationship type, we can derive sets, lists, bags, and all manner of collections
                through inheritance and specialization. The beauty lies not in the austerity of the term but in its semantic
                completeness—a container does exactly what it claims: it contains, nothing more, nothing less.
            </Paragraph>
        </Section>
    </Chapter>
);
