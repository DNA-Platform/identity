import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--opening-bank-accounts-in-tbilisi-as-non-residents--755b29bd/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--opening-bank-accounts-in-tbilisi-as-non-residents--755b29bd/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--opening-bank-accounts-in-tbilisi-as-non-residents--755b29bd/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--opening-bank-accounts-in-tbilisi-as-non-residents--755b29bd/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--opening-bank-accounts-in-tbilisi-as-non-residents--755b29bd/1-conversation';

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
