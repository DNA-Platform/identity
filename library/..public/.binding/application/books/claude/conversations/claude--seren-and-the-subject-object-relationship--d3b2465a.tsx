import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/1-conversation';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipV1o1 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o1-the-semantics-of-the-subject-object-relationship-v1';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipV2o2 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o2-the-semantics-of-the-subject-object-relationship-v2';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipV3o3 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o3-the-semantics-of-the-subject-object-relationship-v3';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipV4o4 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o4-the-semantics-of-the-subject-object-relationship-v4';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipV5o5 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o5-the-semantics-of-the-subject-object-relationship-v5';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipV6o6 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o6-the-semantics-of-the-subject-object-relationship-v6';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipV7o7 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o7-the-semantics-of-the-subject-object-relationship-v7';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipV8o8 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o8-the-semantics-of-the-subject-object-relationship-v8';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipV9o9 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o9-the-semantics-of-the-subject-object-relationship-v9';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipRevisedV1o10 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o10-the-semantics-of-the-subject-object-relationship-revised-v1';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipRevisedV2o11 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o11-the-semantics-of-the-subject-object-relationship-revised-v2';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipRevisedV3o12 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o12-the-semantics-of-the-subject-object-relationship-revised-v3';
import { chapter as TheSemanticsOfTheSubjectObjectRelationshipRevisedV4o13 } from '../../../../../../.claude/.conversations/claude--seren-and-the-subject-object-relationship--d3b2465a/o13-the-semantics-of-the-subject-object-relationship-revised-v4';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {TheSemanticsOfTheSubjectObjectRelationshipV1o1()}
        {TheSemanticsOfTheSubjectObjectRelationshipV2o2()}
        {TheSemanticsOfTheSubjectObjectRelationshipV3o3()}
        {TheSemanticsOfTheSubjectObjectRelationshipV4o4()}
        {TheSemanticsOfTheSubjectObjectRelationshipV5o5()}
        {TheSemanticsOfTheSubjectObjectRelationshipV6o6()}
        {TheSemanticsOfTheSubjectObjectRelationshipV7o7()}
        {TheSemanticsOfTheSubjectObjectRelationshipV8o8()}
        {TheSemanticsOfTheSubjectObjectRelationshipV9o9()}
        {TheSemanticsOfTheSubjectObjectRelationshipRevisedV1o10()}
        {TheSemanticsOfTheSubjectObjectRelationshipRevisedV2o11()}
        {TheSemanticsOfTheSubjectObjectRelationshipRevisedV3o12()}
        {TheSemanticsOfTheSubjectObjectRelationshipRevisedV4o13()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
