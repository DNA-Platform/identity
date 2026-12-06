import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--why-is-the-gravitational-constant-so-difficult-to-measure--67a6e6eb/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--why-is-the-gravitational-constant-so-difficult-to-measure--67a6e6eb/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--why-is-the-gravitational-constant-so-difficult-to-measure--67a6e6eb/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--why-is-the-gravitational-constant-so-difficult-to-measure--67a6e6eb/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--why-is-the-gravitational-constant-so-difficult-to-measure--67a6e6eb/1-conversation';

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
