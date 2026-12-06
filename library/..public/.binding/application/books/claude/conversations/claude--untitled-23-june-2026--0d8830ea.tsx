import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--untitled-23-june-2026--0d8830ea/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--untitled-23-june-2026--0d8830ea/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--untitled-23-june-2026--0d8830ea/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--untitled-23-june-2026--0d8830ea/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--untitled-23-june-2026--0d8830ea/1-conversation';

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
