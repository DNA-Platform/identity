import { Bold, Chapter, Emphasis, Heading, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-06-21T13:07:31.928628Z"
        >
            <Origin>019eea4b-18b9-7553-ba2f-bb905771d35d</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Across philosophy and formal theory, has anyone directly addressed the SEMANTICS of the subjective/objective
                distinction — what it means for a statement or representation to be subjective rather than objective, as
                opposed to just the metaphysics of consciousness? And separately, has anyone proposed an ontology or formal
                framework meant to capture whatever can be expressed subjectively — the structure of subjective content
                itself? Please search the web for named theorists and frameworks, and reason it through in depth — this is a
                hard question and I want substance, not a summary.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-21T13:12:07.773420Z"
        >
            <Origin>019eea4b-18b9-7817-ba4c-e605328965bd</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                This is a rich question that sits across philosophy of language, metaethics, philosophy of mind, and
                formal/mathematical work on consciousness. Let me search to pin down named theorists and current frameworks
                before reasoning it through.
            </Paragraph>
            <Action>
                Searched the web for “predicates of personal taste faultless disagreement semantics relativism Lasersohn
                MacFarlane”
            </Action>
            <Paragraph>
                Good — the PPT/relativism literature is well-confirmed. Now the cleanest conceptual analysis of the
                distinction itself.
            </Paragraph>
            <Action>
                Searched the web for “Searle ontological subjectivity epistemic subjectivity objectivity distinction pain
                mind”
            </Action>
            <Paragraph>
                The Searle distinction is solidly confirmed. Now the representational-theory-of-objectivity strand: Nagel,
                Williams, and Wright.
            </Paragraph>
            <Action>
                Searched the web for “Nagel View from Nowhere objectivity perspective Williams absolute conception Crispin
                Wright Truth and Objectivity”
            </Action>
            <Paragraph>
                The objectivity-as-detachment strand is confirmed (Nagel, Williams, Wright). Now the formal frameworks for
                perspectival content — de se / centered worlds.
            </Paragraph>
            <Action>
                Searched the web for “centered worlds de se content Lewis self-ascription properties Perry essential
                indexical formal framework subjective”
            </Action>
            <Paragraph>
                Now Part 2's formal frameworks — starting with IIT's "qualia space" and the geometry of experience.
            </Paragraph>
            <Action>
                Searched the web for “integrated information theory qualia space geometry Balduzzi Tononi structure of
                experience formal”
            </Action>
            <Paragraph>
                IIT's qualia space is confirmed. Now the broader "mathematical consciousness science" / phenomenal
                structuralism program, which generalizes beyond IIT.
            </Paragraph>
            <Action>
                Searched the web for “mathematical structure phenomenal consciousness Kleiner structuralism quality space
                mapping problem formal”
            </Action>
            <Paragraph>
                The contemporary "structural turn" is well-documented. Now the older quality-space tradition that these
                build on — Clark, Gärdenfors, Churchland.
            </Paragraph>
            <Action>
                Searched the web for “Austen Clark sensory quality space Gärdenfors conceptual spaces geometry of thought
                phenomenal structure”
            </Action>
            <Paragraph>
                The quality-space lineage is confirmed. One more for Part 2 — the phenomenological tradition, since Husserl
                literally coined "formal ontology" and the noema is a candidate structure-of-subjective-content.
            </Paragraph>
            <Action>
                Searched the web for “Husserl formal ontology noema intentional content structure phenomenology David
                Woodruff Smith”
            </Action>
            <Paragraph>
                This is a question where the honest answer starts with a disambiguation, because half the difficulty is that
                "subjective" names several different things, and the literatures that take the <Word>
                    <Emphasis />
                    semantics
                </Word> seriously are largely the project of prising them apart. Let me lay out who has addressed the
                meaning of the distinction (Part 1), then who has tried to build an ontology of subjective content itself
                (Part 2), and then where the two projects strain against each other — which is the genuinely hard and
                unresolved part.
            </Paragraph>
            <Heading>Part 1 — The semantics of "subjective" vs. "objective"</Heading>
            <Paragraph>
                The cleanest meta-level analysis is <Word>
                    <Bold />
                    John Searle's
                </Word>, who argues the distinction is systematically ambiguous between an <Word>
                    <Emphasis />
                    epistemic
                </Word> and an <Word>
                    <Emphasis />
                    ontological
                </Word> sense. A claim is epistemically objective if its truth can be settled independently of anybody's
                attitudes or feelings, and epistemically subjective if it cannot — "Van Gogh died in France" versus "Van
                Gogh was a better painter than Gauguin." Cutting across that, an entity is ontologically subjective if its
                existence depends on being experienced by a subject (a pain), and ontologically objective if it does not (a
                mountain). His sharpest semantic point is that these come apart: you can make an epistemically objective
                claim about an ontologically subjective thing, which is why a science of pain is possible — and, he argues,
                relativism's basic error is conflating the ontological subjectivity of <Word>
                    <Emphasis />
                    statement-making
                </Word> with the epistemic subjectivity of <Word>
                    <Emphasis />
                    what gets stated
                </Word>. This is the place to start because it's explicitly about what the words mean rather than about
                consciousness.
            </Paragraph>
            <Paragraph>
                Underneath that sits the <Word>
                    <Bold />
                    Fregean
                </Word> foundation, which is where the semantics of subjectivity first gets pinned to a theory of content.
                In "Der Gedanke" (The Thought), Frege separates the <Word>
                    <Emphasis />
                    objective
                </Word> realm of thoughts/senses — shareable, truth-apt, belonging to no one's mind, his "third realm" —
                from the <Word>
                    <Emphasis />
                    subjective Vorstellung
                </Word>, the private idea or image that is owned by a single consciousness and cannot be handed to another.
                The whole architecture of sense and reference is, among other things, a claim about which features of
                meaning are objective (the thought a sentence expresses) and which are merely subjective (the accompanying
                mental imagery). Frege also flagged the residual puzzle that the first-person "I" seems to involve a
                special, primitive mode of presentation each person has only of themselves — the wrinkle that the entire
                later de se literature inherits.
            </Paragraph>
            <Paragraph>
                A third strand treats objectivity as a gradable property of <Word>
                    <Emphasis />
                    representations
                </Word>, which is squarely semantic/representational rather than metaphysical. This is <Word>
                    <Bold />
                    Thomas Nagel
                </Word> ("The View from Nowhere") and <Word>
                    <Bold />
                    Bernard Williams
                </Word> ("the absolute conception"). For Nagel, we move toward objectivity by a stepwise abstraction away
                from any particular point of view — replacing indexicals like "I," "here," and "now" with neutral
                descriptions, correcting for the contingencies of one's standpoint, and adopting theories that detach the
                world-picture from immediate appearance. The fully detached "view from nowhere" is a regulative limit he
                thinks no subject can literally occupy. Williams's twist is the criterion of self-explanation: the absolute
                conception represents the world independently of any perspective while non-vacuously explaining how the
                various perspectival views of it are possible. On this picture, a representation is <Word>
                    <Emphasis />
                    more objective
                </Word> the more it brackets perspective and the more it can account for its own perspectival appearances —
                a semantic property of conceptions, gradable rather than binary.
            </Paragraph>
            <Paragraph>
                Then there is the strand that most literally answers "what does it mean for a <Word>
                    <Emphasis />
                    statement
                </Word> to be subjective": the contemporary truth-conditional semantics of <Word>
                    <Bold />
                    predicates of personal taste
                </Word> (PPT) — "tasty," "fun," "disgusting." The organizing puzzle is <Word>
                    <Emphasis />
                    faultless disagreement
                </Word>: if I say the crème caramel is delicious and you deny it, we seem to genuinely disagree, yet neither
                of us is at fault. Three families of semantic theory carve this up:
            </Paragraph>
            <Paragraph>
                The <Word>
                    <Emphasis />
                    contextualist
                </Word> line treats taste predicates as carrying a hidden judge argument supplied by context, so "tasty"
                means roughly "tasty-for-x." The <Word>
                    <Emphasis />
                    relativist
                </Word> line — <Word>
                    <Bold />
                    Peter Lasersohn's
                </Word> 2005 "Context Dependence, Disagreement, and Predicates of Personal Taste," <Word>
                    <Bold />
                    Max Kölbel
                </Word> on faultless disagreement, and <Word>
                    <Bold />
                    John MacFarlane's
                </Word> "Assessment Sensitivity: Relative Truth and Its Applications" (2014) — adds a judge or assessor
                parameter to the circumstances of evaluation, so the very same proposition can be true relative to one
                assessor and false relative to another. Lewis's earlier "Index, Context, and Content" supplies the formal
                machinery here, and MacFarlane's assessment-sensitivity is the most developed version: truth is relativized
                not just to a context of use but to a context of <Word>
                    <Emphasis />
                    assessment
                </Word>. The <Word>
                    <Emphasis />
                    expressivist
                </Word> line says the semantic job of "this is tasty" is to express a gustatory attitude rather than to
                describe a fact; there are now hybrid "lightweight expressivist" treatments that bolt an expressive
                component onto a relativist recursive semantics, partly to handle the <Word>
                    <Emphasis />
                    acquaintance requirement
                </Word> (sincerely calling something tasty normally requires having tasted it). Worth flagging, because Doug
                values the deflationary moves: <Word>
                    <Bold />
                    Stojanovic, Kneer
                </Word>, and others argue that contextualism and relativism are, from a purely truth-conditional standpoint,
                close to notational variants — they assign the same truth values across parameter settings, so the dispute
                becomes about disagreement, retraction, and pragmatics rather than about compositional semantics proper.
            </Paragraph>
            <Paragraph>
                This connects directly to metaethics, where the same three options appear as cognitivism vs. relativism vs.
                <Word>
                    <Bold />
                    non-cognitivism/expressivism
                </Word> (Allan Gibbard, Simon Blackburn's quasi-realism). And here the semantics-of-the-subjective hits its
                hardest, most famous problem: the <Word>
                    <Bold />
                    Frege–Geach (embedding) problem
                </Word>. If "lying is wrong" merely expresses disapproval rather than stating a fact, what does the <Word>
                    <Emphasis />
                    antecedent
                </Word> contribute in "if lying is wrong, then getting your brother to lie is wrong," where nothing is being
                asserted or disapproved? Expressivism owes a compositional semantics for how subjective/expressive contents
                embed under negation, conditionals, and propositional attitudes — and the bulk of Gibbard's and Blackburn's
                technical work exists to pay that debt. This is the single best place to see that giving subjective
                discourse a <Word>
                    <Emphasis />
                    semantics
                </Word> (not just a metaphysics) is genuinely difficult.
            </Paragraph>
            <Paragraph>
                Finally, two formal handles worth naming. <Word>
                    <Bold />
                    David Kaplan's
                </Word> "Demonstratives" gives the character/content distinction — character is a function from context to
                content — which is the formal backbone under "subjective" in its <Word>
                    <Emphasis />
                    indexical/perspectival
                </Word> sense and the bridge to Part 2. And <Word>
                    <Bold />
                    Crispin Wright's
                </Word> "Truth and Objectivity" (1992) offers something rare: a pluralist framework for grading how
                objective a whole <Word>
                    <Emphasis />
                    discourse
                </Word> is, via criteria like <Word>
                    <Emphasis />
                    cognitive command
                </Word> (whether disagreement must involve some cognitive shortcoming), <Word>
                    <Emphasis />
                    width of cosmological role
                </Word>, and <Word>
                    <Emphasis />
                    superassertibility
                </Word>. Alongside the <Word>
                    <Bold />
                    response-dependence
                </Word> literature (Mark Johnston, Wright, Philip Pettit, and McDowell's "sensibility theory"), which gives
                a crisp semantic criterion — a concept is subjective/response-dependent if its extension is fixed by
                reference to subjects' responses under specified conditions — this is the closest thing to a general
                semantics of <Word>
                    <Emphasis />
                    what makes a region of discourse count as objective
                </Word>.
            </Paragraph>
            <Heading>Part 2 — An ontology of subjective content itself</Heading>
            <Paragraph>
                Here the field fragments by <Word>
                    <Emphasis />
                    kind
                </Word> of subjective content, and each kind has its own formalism. There is no single accepted "ontology of
                the subjective"; there are several, each strong for one slice.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Self-locating / first-personal (de se) content.
                </Word> This is the most successful formal framework for an irreducibly subjective slice. Building on
                Quine's "centered worlds" and <Word>
                    <Bold />
                    John Perry's
                </Word> "The Problem of the Essential Indexical" (1979), <Word>
                    <Bold />
                    David Lewis
                </Word> ("Attitudes De Dicto and De Se," 1979) proposed that the objects of belief and desire are not
                propositions (sets of worlds) but <Word>
                    <Emphasis />
                    properties
                </Word> — ways an individual might be — and that to believe is to <Word>
                    <Emphasis />
                    self-ascribe
                </Word> a property. Formally this generalizes the possible-worlds model: contents become sets of centered
                worlds, each a possible world plus a designated person-and-time, where the world represents an objective
                situation compatible with the subject's view and the center represents who and when the subject takes
                herself to be. The metaphor is a possible world as a map and a centered world as a map with a "you are here"
                arrow. This is, quite literally, an ontology built to hold whatever is expressible from a first-person
                standpoint but lost in a perspective-free description. The standing critique is <Word>
                    <Bold />
                    Cappelen and Dever's
                </Word> "The Inessential Indexical," which argues the alleged irreducible de se is just another instance of
                Frege's puzzle and carries no special philosophical weight — a live dispute about whether subjective content
                needs its own ontology at all.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Phenomenal/qualitative content — the quality-space tradition.
                </Word> This is the lineage that tries to capture the <Word>
                    <Emphasis />
                    structure
                </Word> of experience. Its root is the old color solid and Quine's notion of a "quality space"; its mature
                philosophical statement is <Word>
                    <Bold />
                    Austen Clark's
                </Word> "Sensory Qualities" (1993), where a quality space is an abstract structure that locates each sensory
                quality by the ways it can discriminably differ from others, reconstructed from similarity/discriminability
                judgments via multidimensional scaling — "like reconstructing the map of a country from a list of the
                distances between its cities." <Word>
                    <Bold />
                    Peter Gärdenfors's
                </Word> "Conceptual Spaces: The Geometry of Thought" (2000) generalizes this: a conceptual space is built
                from quality dimensions with geometric structure, and natural concepts correspond to convex regions — color
                modeled by hue, saturation, brightness, pitch as a curved one-dimensional space, and so on. Paul
                Churchland's state-space/vector account of qualia is the neurocomputational cousin. The boldest version is
                <Word>
                    <Bold />
                    Integrated Information Theory
                </Word>: Balduzzi and Tononi's "Qualia: The Geometry of Integrated Information" (2009) posits a <Word>
                    <Emphasis />
                    qualia space
                </Word> Q with an axis for each possible state of a system, within which the quality of an experience is a
                "shape" — a quale — specified by the informational relationships the system generates, while Φ measures the
                quantity. In IIT 3.0 this becomes the identity claim that an experience just is a maximally irreducible
                conceptual structure, a constellation of concepts in qualia space. Whether that identity is earned is
                exactly what its critics contest, but as a <Word>
                    <Emphasis />
                    formal ontology of phenomenal content
                </Word> it is the most ambitious on offer.
            </Paragraph>
            <Paragraph>
                That ambition has since broadened into an explicit research program — the <Word>
                    <Bold />
                    "structural turn" in consciousness science
                </Word>, associated with <Word>
                    <Bold />
                    Johannes Kleiner
                </Word> and the Association for Mathematical Consciousness Science. The aim is a general definition of what
                a "mathematical structure of conscious experience" is, meant to unify the scattered quality-space,
                qualia-space, and phenomenal-space approaches into a common formal language. Its method is <Word>
                    <Emphasis />
                    structure-preserving maps
                </Word> — isomorphisms or homomorphisms between phenomenal structure and physical/neural structure — and
                <Word>
                    <Bold />
                    Holger Lyre's
                </Word> "neurophenomenal structuralism" pushes the strong line that specific phenomenal experiences are
                strictly relational affairs, with a homomorphic mapping of self-organized neural structures onto phenomenal
                Q-structures. There is even category-theoretic and sheaf-theoretic work aiming at a formal account of
                phenomenal unity. This is the closest thing alive today to a dedicated formal framework for "the structure
                of subjective content."
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Intentional content — the phenomenological lineage.
                </Word> Worth naming separately because <Word>
                    <Bold />
                    Husserl
                </Word> actually coined the term <Word>
                    <Emphasis />
                    formal ontology
                </Word>, and his noesis/noema/horizon apparatus is an account of the structure of intentional (hence
                subjective) content. The noesis is the intentional process; the noema is its ideal content, "the object as
                intended." The analytically-formalized reading — Føllesdal, and <Word>
                    <Bold />
                    David Woodruff Smith and Ronald McIntyre's
                </Word> "Husserl and Intentionality" — treats the noema as a generalized Fregean sense, giving a "semantic,"
                roughly possible-worlds-flavored formal model of intentionality in which objects are "constituted" in
                consciousness via noema and horizon. A different tradition from the quality-space one, aimed at the
                structure of directedness rather than of sensory feel.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Normative/attitudinal content.
                </Word> For evaluative subjectivity there is a genuine formalism in Gibbard's "Thinking How to Live": <Word>
                    <Emphasis />
                    fact-prac worlds
                </Word> (a possible world paired with a complete contingency plan, or "hyperplan"), where a normative
                judgment is modeled set-theoretically as ruling out fact-prac worlds — an apparatus purpose-built to give
                the <Word>
                    <Emphasis />
                    structure
                </Word> of a kind of subjective (planning) content while staying expressivist about its function.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Credal content.
                </Word> And for the precise case of subjective probability, the de Finetti/Ramsey tradition of subjective
                Bayesianism is a fully worked-out formal ontology: credences as coherent degrees of belief, pinned down
                operationally by betting behavior and backed by representation theorems. One narrow kind of subjective
                content, completely formalized.
            </Paragraph>
            <Heading>Where the two projects pull apart — the hard part</Heading>
            <Paragraph>
                Three tensions are worth sitting with, because they're where the substance is and where nothing is settled.
            </Paragraph>
            <Paragraph>
                First, the deepest obstacle to any <Word>
                    <Emphasis />
                    general
                </Word> structural ontology of the subjective is the <Word>
                    <Bold />
                    Newman problem
                </Word> (Russell's old objection, now central to the structuralist turn). Pure structure — relations
                specified only up to isomorphism — is too cheap: it pins down the <Word>
                    <Emphasis />
                    organization
                </Word> of experience while leaving the intrinsic qualitative character underdetermined. So a quality space
                or a Φ-shape can capture how experiences stand to one another (this red nearer that orange than this blue)
                without capturing what redness is <Word>
                    <Emphasis />
                    like
                </Word> at all. Which means the formal frameworks are strongest exactly where subjectivity is <Word>
                    <Emphasis />
                    relational
                </Word> — similarity orderings, self-location, planning, credence — and weakest where it is supposed to be
                <Word>
                    <Emphasis />
                    intrinsic and qualitative
                </Word>. Nagel's point reappears <Word>
                    <Emphasis />
                    inside
                </Word> the formal project: the residue that resists the view from nowhere is the same residue that resists
                structuralization.
            </Paragraph>
            <Paragraph>
                Second, there's an unresolved clash between the two parts. The relativist and expressivist semantics in Part
                1 treat subjective discourse as something <Word>
                    <Emphasis />
                    other
                </Word> than ordinary world-carving propositional content — it expresses attitudes, or is true only relative
                to an assessor. But the centered-worlds and quality-space ontologies in Part 2 do the opposite: they <Word>
                    <Emphasis />
                    re-propositionalize
                </Word> the subjective, modeling it as sets of centered worlds, or points and shapes in a space, i.e. as
                perfectly respectable truth-evaluable structure. So a real question sits underneath both literatures: is
                subjective content best understood as a <Word>
                    <Emphasis />
                    refined kind of truth-apt content
                </Word> (Part 2's bet) or as content that <Word>
                    <Emphasis />
                    isn't
                </Word> truth-evaluable in the standard way at all (the expressivist's bet)? These programs have largely not
                been made to confront each other directly, and they can't both be the whole story.
            </Paragraph>
            <Paragraph>
                Third — and this is why I'd resist any tidy "yes, framework X does it" — no one has a unified ontology
                covering <Word>
                    <Emphasis />
                    everything
                </Word> expressible subjectively. What exists is a set of domain-specific formalisms (de se properties,
                quality spaces, noemata, fact-prac worlds, credence functions), each capturing one band of the spectrum,
                with no agreed account of how they compose into a single structure of subjectivity, or whether they even
                should. The most promising candidate for a <Word>
                    <Emphasis />
                    general
                </Word> such framework is the mathematical-consciousness-science / structuralist program, precisely because
                it's trying to state the unifying notion of "a structure of experience" — but it's also the program that
                runs hardest into the Newman problem, which is to say it's strongest at the ambition and weakest at the
                residue that made the subjective seem distinctive in the first place.
            </Paragraph>
            <Paragraph>
                If you want, I can go deeper on any one node — the Frege–Geach machinery, MacFarlane's
                assessment-sensitivity in detail, the centered-worlds-vs-Cappelen/Dever dispute, or the Newman-problem
                objection to phenomenal structuralism, which I think is the live crux for your second question.
            </Paragraph>
        </Message>
    </Chapter>
);
