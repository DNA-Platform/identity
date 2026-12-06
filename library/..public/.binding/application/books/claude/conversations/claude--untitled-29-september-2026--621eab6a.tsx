import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--untitled-29-september-2026--621eab6a/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--untitled-29-september-2026--621eab6a/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--untitled-29-september-2026--621eab6a/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--untitled-29-september-2026--621eab6a/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--untitled-29-september-2026--621eab6a/1-conversation';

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
