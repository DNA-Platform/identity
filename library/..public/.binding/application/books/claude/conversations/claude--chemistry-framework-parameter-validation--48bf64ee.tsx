import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--chemistry-framework-parameter-validation--48bf64ee/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--chemistry-framework-parameter-validation--48bf64ee/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--chemistry-framework-parameter-validation--48bf64ee/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--chemistry-framework-parameter-validation--48bf64ee/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--chemistry-framework-parameter-validation--48bf64ee/1-conversation';
import { chapter as ChemistryFrameworkDebugFixV1o1 } from '../../../../../../.claude/.conversations/claude--chemistry-framework-parameter-validation--48bf64ee/o1-chemistry-framework-debug-fix-v1';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {ChemistryFrameworkDebugFixV1o1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
