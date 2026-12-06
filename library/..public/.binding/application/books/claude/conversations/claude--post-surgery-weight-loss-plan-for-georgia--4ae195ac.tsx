import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--post-surgery-weight-loss-plan-for-georgia--4ae195ac/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--post-surgery-weight-loss-plan-for-georgia--4ae195ac/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--post-surgery-weight-loss-plan-for-georgia--4ae195ac/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--post-surgery-weight-loss-plan-for-georgia--4ae195ac/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--post-surgery-weight-loss-plan-for-georgia--4ae195ac/1-conversation';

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
