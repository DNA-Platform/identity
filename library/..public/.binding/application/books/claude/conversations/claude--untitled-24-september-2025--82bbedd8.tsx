import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--untitled-24-september-2025--82bbedd8/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--untitled-24-september-2025--82bbedd8/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--untitled-24-september-2025--82bbedd8/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--untitled-24-september-2025--82bbedd8/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--untitled-24-september-2025--82bbedd8/1-conversation';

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
