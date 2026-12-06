import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--write-it-in-a-new-editable-document--3762e1b9/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--write-it-in-a-new-editable-document--3762e1b9/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--write-it-in-a-new-editable-document--3762e1b9/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--write-it-in-a-new-editable-document--3762e1b9/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--write-it-in-a-new-editable-document--3762e1b9/1-conversation';
import { chapter as CompleteChemistryFrameworkV1o1 } from '../../../../../../.claude/.conversations/claude--write-it-in-a-new-editable-document--3762e1b9/o1-complete-chemistry-framework-v1';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {CompleteChemistryFrameworkV1o1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
