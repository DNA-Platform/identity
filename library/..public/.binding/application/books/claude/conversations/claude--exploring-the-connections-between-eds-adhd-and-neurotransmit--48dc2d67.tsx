import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--exploring-the-connections-between-eds-adhd-and-neurotransmit--48dc2d67/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--exploring-the-connections-between-eds-adhd-and-neurotransmit--48dc2d67/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--exploring-the-connections-between-eds-adhd-and-neurotransmit--48dc2d67/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--exploring-the-connections-between-eds-adhd-and-neurotransmit--48dc2d67/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--exploring-the-connections-between-eds-adhd-and-neurotransmit--48dc2d67/1-conversation';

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
