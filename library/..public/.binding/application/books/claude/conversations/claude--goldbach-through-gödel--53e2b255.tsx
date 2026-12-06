import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/.table';
import { chapter as ThePermission1 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/1-the-permission';
import { chapter as TrueButUnprovable2 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/2-true-but-unprovable';
import { chapter as Certainty3 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/3-certainty';
import { chapter as TheInfiniteProof4 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/4-the-infinite-proof';
import { chapter as TheSentenceAndTheBelief5 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/5-the-sentence-and-the-belief';
import { chapter as GDelSCorner6 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/6-g-del-s-corner';
import { chapter as DeriveAndAdopt7 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/7-derive-and-adopt';
import { chapter as TheSettledSentence8 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/8-the-settled-sentence';
import { chapter as TheHingeConjecture9 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/9-the-hinge-conjecture';
import { chapter as TheCircleOfThePrimes10 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/10-the-circle-of-the-primes';
import { chapter as ThePhantomInCoordinates11 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/11-the-phantom-in-coordinates';
import { chapter as TheFindingOfAnAxiom12 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/12-the-finding-of-an-axiom';
import { chapter as TheShapeOfThePhantomProof13 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/13-the-shape-of-the-phantom-proof';
import { chapter as TheAxiomArgument14 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/14-the-axiom-argument';
import { chapter as TheCircularArithmetic15 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/15-the-circular-arithmetic';
import { chapter as ProofOfLengthZero16 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/16-proof-of-length-zero';
import { chapter as TheSymmetricSet17 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/17-the-symmetric-set';
import { chapter as TheEssentialArgument18 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/18-the-essential-argument';
import { chapter as TheDePolignacIdentity19 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/19-the-de-polignac-identity';
import { chapter as TheStandingOfTheResult20 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/20-the-standing-of-the-result';
import { chapter as TheTwoZeros21 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/21-the-two-zeros';
import { chapter as TheEnlightenedArithmetic22 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/22-the-enlightened-arithmetic';
import { chapter as TheRepresentableObject23 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/23-the-representable-object';
import { chapter as TheCircularReasoningThesis24 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/24-the-circular-reasoning-thesis';
import { chapter as TheLiftedArithmetization25 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/25-the-lifted-arithmetization';
import { chapter as TheZeroSemanticsOfFol26 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/26-the-zero-semantics-of-fol';
import { chapter as TheCenterAxiom27 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/27-the-center-axiom';
import { chapter as TheOneAxiom28 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/28-the-one-axiom';
import { chapter as TheMirrorAtTheHorizon29 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/29-the-mirror-at-the-horizon';
import { chapter as TheStandardReading30 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/30-the-standard-reading';
import { chapter as TheMedium31 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/31-the-medium';
import { chapter as TheTwoSieves32 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/32-the-two-sieves';
import { chapter as SomethingToPicture33 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/33-something-to-picture';
import { chapter as TheIdentityElement34 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/34-the-identity-element';
import { chapter as TheTwoDrafts35 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/35-the-two-drafts';
import { chapter as TheCircleProof36 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/36-the-circle-proof';
import { chapter as TheGeometricPrecedent37 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/37-the-geometric-precedent';
import { chapter as TheQuantityContradiction38 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/38-the-quantity-contradiction';
import { chapter as TheFlatnessBelief39 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/39-the-flatness-belief';
import { chapter as TheSurvivingSentence40 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/40-the-surviving-sentence';
import { chapter as TheSixMovements41 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/41-the-six-movements';
import { chapter as TheResolution42 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/42-the-resolution';
import { chapter as TheTwoSemanticsOfZero43 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/43-the-two-semantics-of-zero';
import { chapter as TheFormalCore44 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/44-the-formal-core';
import { chapter as MathematicalRelativity45 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/45-mathematical-relativity';
import { chapter as TheObjectiveBias46 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/46-the-objective-bias';
import { chapter as TheLexicon47 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/47-the-lexicon';
import { chapter as TheSubjectOfPhysics48 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/48-the-subject-of-physics';
import { chapter as ThePointOfTheFictions49 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/49-the-point-of-the-fictions';
import { chapter as TheArtOfReinterpretation50 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/50-the-art-of-reinterpretation';
import { chapter as RepresentationAndMaterialism51 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/51-representation-and-materialism';
import { chapter as ThePaperSFlow52 } from '../../../../../../.claude/.conversations/claude--goldbach-through-gödel--53e2b255/52-the-paper-s-flow';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {ThePermission1()}
        {TrueButUnprovable2()}
        {Certainty3()}
        {TheInfiniteProof4()}
        {TheSentenceAndTheBelief5()}
        {GDelSCorner6()}
        {DeriveAndAdopt7()}
        {TheSettledSentence8()}
        {TheHingeConjecture9()}
        {TheCircleOfThePrimes10()}
        {ThePhantomInCoordinates11()}
        {TheFindingOfAnAxiom12()}
        {TheShapeOfThePhantomProof13()}
        {TheAxiomArgument14()}
        {TheCircularArithmetic15()}
        {ProofOfLengthZero16()}
        {TheSymmetricSet17()}
        {TheEssentialArgument18()}
        {TheDePolignacIdentity19()}
        {TheStandingOfTheResult20()}
        {TheTwoZeros21()}
        {TheEnlightenedArithmetic22()}
        {TheRepresentableObject23()}
        {TheCircularReasoningThesis24()}
        {TheLiftedArithmetization25()}
        {TheZeroSemanticsOfFol26()}
        {TheCenterAxiom27()}
        {TheOneAxiom28()}
        {TheMirrorAtTheHorizon29()}
        {TheStandardReading30()}
        {TheMedium31()}
        {TheTwoSieves32()}
        {SomethingToPicture33()}
        {TheIdentityElement34()}
        {TheTwoDrafts35()}
        {TheCircleProof36()}
        {TheGeometricPrecedent37()}
        {TheQuantityContradiction38()}
        {TheFlatnessBelief39()}
        {TheSurvivingSentence40()}
        {TheSixMovements41()}
        {TheResolution42()}
        {TheTwoSemanticsOfZero43()}
        {TheFormalCore44()}
        {MathematicalRelativity45()}
        {TheObjectiveBias46()}
        {TheLexicon47()}
        {TheSubjectOfPhysics48()}
        {ThePointOfTheFictions49()}
        {TheArtOfReinterpretation50()}
        {RepresentationAndMaterialism51()}
        {ThePaperSFlow52()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
