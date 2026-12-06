import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/1-conversation';
import { chapter as AdditionalCandidateAxiomsForSemanticReferenceTheoryV1o1 } from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/o1-additional-candidate-axioms-for-semantic-reference-theory-v1';
import { chapter as AdditionalCandidateAxiomsForSemanticReferenceTheoryV2o2 } from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/o2-additional-candidate-axioms-for-semantic-reference-theory-v2';
import { chapter as AdditionalCandidateAxiomsForSemanticReferenceTheoryV3o3 } from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/o3-additional-candidate-axioms-for-semantic-reference-theory-v3';
import { chapter as AdditionalCandidateAxiomsForSemanticReferenceTheoryV4o4 } from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/o4-additional-candidate-axioms-for-semantic-reference-theory-v4';
import { chapter as AdditionalCandidateAxiomsForSemanticReferenceTheoryV5o5 } from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/o5-additional-candidate-axioms-for-semantic-reference-theory-v5';
import { chapter as AdditionalCandidateAxiomsForSemanticReferenceTheoryV6o6 } from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/o6-additional-candidate-axioms-for-semantic-reference-theory-v6';
import { chapter as AdditionalCandidateAxiomsForSemanticReferenceTheoryV7o7 } from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/o7-additional-candidate-axioms-for-semantic-reference-theory-v7';
import { chapter as AdditionalCandidateAxiomsForSemanticReferenceTheoryV8o8 } from '../../../../../../.claude/.conversations/claude--axioms-and-semantic-theory-exploration--0b32d460/o8-additional-candidate-axioms-for-semantic-reference-theory-v8';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {AdditionalCandidateAxiomsForSemanticReferenceTheoryV1o1()}
        {AdditionalCandidateAxiomsForSemanticReferenceTheoryV2o2()}
        {AdditionalCandidateAxiomsForSemanticReferenceTheoryV3o3()}
        {AdditionalCandidateAxiomsForSemanticReferenceTheoryV4o4()}
        {AdditionalCandidateAxiomsForSemanticReferenceTheoryV5o5()}
        {AdditionalCandidateAxiomsForSemanticReferenceTheoryV6o6()}
        {AdditionalCandidateAxiomsForSemanticReferenceTheoryV7o7()}
        {AdditionalCandidateAxiomsForSemanticReferenceTheoryV8o8()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
