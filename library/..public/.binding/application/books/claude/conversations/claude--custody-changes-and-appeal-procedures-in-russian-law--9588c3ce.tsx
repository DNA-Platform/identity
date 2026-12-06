import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--custody-changes-and-appeal-procedures-in-russian-law--9588c3ce/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--custody-changes-and-appeal-procedures-in-russian-law--9588c3ce/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--custody-changes-and-appeal-procedures-in-russian-law--9588c3ce/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--custody-changes-and-appeal-procedures-in-russian-law--9588c3ce/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--custody-changes-and-appeal-procedures-in-russian-law--9588c3ce/1-conversation';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
