import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--finding-saba-pharmacy-in-tbilisi-for-foreign-medications--e77d354e/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--finding-saba-pharmacy-in-tbilisi-for-foreign-medications--e77d354e/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--finding-saba-pharmacy-in-tbilisi-for-foreign-medications--e77d354e/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--finding-saba-pharmacy-in-tbilisi-for-foreign-medications--e77d354e/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--finding-saba-pharmacy-in-tbilisi-for-foreign-medications--e77d354e/1-conversation';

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
