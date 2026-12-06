import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--buckwheat-serving-size-and-calories--4d68e6aa/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--buckwheat-serving-size-and-calories--4d68e6aa/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--buckwheat-serving-size-and-calories--4d68e6aa/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--buckwheat-serving-size-and-calories--4d68e6aa/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--buckwheat-serving-size-and-calories--4d68e6aa/1-conversation';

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
