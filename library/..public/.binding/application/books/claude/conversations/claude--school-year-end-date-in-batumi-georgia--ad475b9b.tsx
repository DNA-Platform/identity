import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--school-year-end-date-in-batumi-georgia--ad475b9b/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--school-year-end-date-in-batumi-georgia--ad475b9b/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--school-year-end-date-in-batumi-georgia--ad475b9b/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--school-year-end-date-in-batumi-georgia--ad475b9b/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--school-year-end-date-in-batumi-georgia--ad475b9b/1-conversation';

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
