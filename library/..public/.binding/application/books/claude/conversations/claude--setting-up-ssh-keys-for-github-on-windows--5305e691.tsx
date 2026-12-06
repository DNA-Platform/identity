import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--setting-up-ssh-keys-for-github-on-windows--5305e691/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--setting-up-ssh-keys-for-github-on-windows--5305e691/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--setting-up-ssh-keys-for-github-on-windows--5305e691/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--setting-up-ssh-keys-for-github-on-windows--5305e691/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--setting-up-ssh-keys-for-github-on-windows--5305e691/1-conversation';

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
