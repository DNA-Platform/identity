import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--untitled-28-october-2025--d9f3c5cc/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--untitled-28-october-2025--d9f3c5cc/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--untitled-28-october-2025--d9f3c5cc/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--untitled-28-october-2025--d9f3c5cc/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--untitled-28-october-2025--d9f3c5cc/1-conversation';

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
