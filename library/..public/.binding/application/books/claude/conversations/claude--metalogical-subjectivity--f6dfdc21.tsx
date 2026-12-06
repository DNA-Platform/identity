import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/1-conversation';
import { chapter as TheTransductionTheoremRefinedV1o1 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o1-the-transduction-theorem-refined-v1';
import { chapter as AComprehensiveGuideToPropositionalLogicV1o2 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o2-a-comprehensive-guide-to-propositional-logic-v1';
import { chapter as AComprehensiveGuideToFirstOrderLogicWithPeanoArithmo3 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o3-a-comprehensive-guide-to-first-order-logic-with-peano-arithm';
import { chapter as TheTransductionTheoremRevisedV1o4 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o4-the-transduction-theorem-revised-v1';
import { chapter as TheTransductionTheoremRevisedV2o5 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o5-the-transduction-theorem-revised-v2';
import { chapter as TheLinguisticRepresentationTheoremV1o6 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o6-the-linguistic-representation-theorem-v1';
import { chapter as TheMetalogicalRepresentationTheoremV1o7 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o7-the-metalogical-representation-theorem-v1';
import { chapter as TheMetalogicalRepresentationTheoremProofAndConnectiono8 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o8-the-metalogical-representation-theorem-proof-and-connection';
import { chapter as TheMetalogicalRepresentationTheoremFormalProofV1o9 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o9-the-metalogical-representation-theorem-formal-proof-v1';
import { chapter as TheMetalogicalRepresentationTheoremFormalProofV2o10 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o10-the-metalogical-representation-theorem-formal-proof-v2';
import { chapter as TheMetalogicalRepresentationTheoremRevisedV1o11 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o11-the-metalogical-representation-theorem-revised-v1';
import { chapter as TheMetalogicalRepresentationTheoremRevisedV2o12 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o12-the-metalogical-representation-theorem-revised-v2';
import { chapter as TheMetalogicalRepresentationTheoremRevisedV3o13 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o13-the-metalogical-representation-theorem-revised-v3';
import { chapter as TheMetalogicalRepresentationTheoremRevisedV4o14 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o14-the-metalogical-representation-theorem-revised-v4';
import { chapter as TheMetalogicalSubjectivityTheoremV1o15 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o15-the-metalogical-subjectivity-theorem-v1';
import { chapter as TranscendenceTheoryFormalizingSubjectivityInLogicalSyso16 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o16-transcendence-theory-formalizing-subjectivity-in-logical-sys';
import { chapter as LogicalTranscendenceTheoryAFrameworkForSubjectivityIno17 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o17-logical-transcendence-theory-a-framework-for-subjectivity-in';
import { chapter as MetalogicalSubjectivityV1o18 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o18-metalogical-subjectivity-v1';
import { chapter as MetalogicalSubjectivityV2o19 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o19-metalogical-subjectivity-v2';
import { chapter as MetalogicalSubjectivityV3o20 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o20-metalogical-subjectivity-v3';
import { chapter as MetalogicalSubjectivityV4o21 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o21-metalogical-subjectivity-v4';
import { chapter as MetalogicalSubjectivityV5o22 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o22-metalogical-subjectivity-v5';
import { chapter as MetalogicalSubjectivityV6o23 } from '../../../../../../.claude/.conversations/claude--metalogical-subjectivity--f6dfdc21/o23-metalogical-subjectivity-v6';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {TheTransductionTheoremRefinedV1o1()}
        {AComprehensiveGuideToPropositionalLogicV1o2()}
        {AComprehensiveGuideToFirstOrderLogicWithPeanoArithmo3()}
        {TheTransductionTheoremRevisedV1o4()}
        {TheTransductionTheoremRevisedV2o5()}
        {TheLinguisticRepresentationTheoremV1o6()}
        {TheMetalogicalRepresentationTheoremV1o7()}
        {TheMetalogicalRepresentationTheoremProofAndConnectiono8()}
        {TheMetalogicalRepresentationTheoremFormalProofV1o9()}
        {TheMetalogicalRepresentationTheoremFormalProofV2o10()}
        {TheMetalogicalRepresentationTheoremRevisedV1o11()}
        {TheMetalogicalRepresentationTheoremRevisedV2o12()}
        {TheMetalogicalRepresentationTheoremRevisedV3o13()}
        {TheMetalogicalRepresentationTheoremRevisedV4o14()}
        {TheMetalogicalSubjectivityTheoremV1o15()}
        {TranscendenceTheoryFormalizingSubjectivityInLogicalSyso16()}
        {LogicalTranscendenceTheoryAFrameworkForSubjectivityIno17()}
        {MetalogicalSubjectivityV1o18()}
        {MetalogicalSubjectivityV2o19()}
        {MetalogicalSubjectivityV3o20()}
        {MetalogicalSubjectivityV4o21()}
        {MetalogicalSubjectivityV5o22()}
        {MetalogicalSubjectivityV6o23()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
