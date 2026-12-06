import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--handmade-pumpkin-ravioli-with-an-italian-nonna--624bb8cd/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--handmade-pumpkin-ravioli-with-an-italian-nonna--624bb8cd/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--handmade-pumpkin-ravioli-with-an-italian-nonna--624bb8cd/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--handmade-pumpkin-ravioli-with-an-italian-nonna--624bb8cd/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--handmade-pumpkin-ravioli-with-an-italian-nonna--624bb8cd/1-conversation';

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
