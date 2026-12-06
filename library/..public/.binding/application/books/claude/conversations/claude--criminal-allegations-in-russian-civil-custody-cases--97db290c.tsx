import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--criminal-allegations-in-russian-civil-custody-cases--97db290c/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--criminal-allegations-in-russian-civil-custody-cases--97db290c/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--criminal-allegations-in-russian-civil-custody-cases--97db290c/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--criminal-allegations-in-russian-civil-custody-cases--97db290c/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--criminal-allegations-in-russian-civil-custody-cases--97db290c/1-conversation';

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
