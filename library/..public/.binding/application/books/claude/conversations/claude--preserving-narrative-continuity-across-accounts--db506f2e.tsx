import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--preserving-narrative-continuity-across-accounts--db506f2e/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--preserving-narrative-continuity-across-accounts--db506f2e/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--preserving-narrative-continuity-across-accounts--db506f2e/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--preserving-narrative-continuity-across-accounts--db506f2e/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--preserving-narrative-continuity-across-accounts--db506f2e/1-conversation';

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
