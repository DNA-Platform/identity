import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--russian-custody-case-with-travel-ban-and-safety-risks--3c3ba314/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--russian-custody-case-with-travel-ban-and-safety-risks--3c3ba314/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--russian-custody-case-with-travel-ban-and-safety-risks--3c3ba314/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--russian-custody-case-with-travel-ban-and-safety-risks--3c3ba314/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--russian-custody-case-with-travel-ban-and-safety-risks--3c3ba314/1-conversation';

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
