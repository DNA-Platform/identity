import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--escrow-contract-for-travel-ban-removal--78f11e19/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--escrow-contract-for-travel-ban-removal--78f11e19/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--escrow-contract-for-travel-ban-removal--78f11e19/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--escrow-contract-for-travel-ban-removal--78f11e19/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--escrow-contract-for-travel-ban-removal--78f11e19/1-conversation';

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
