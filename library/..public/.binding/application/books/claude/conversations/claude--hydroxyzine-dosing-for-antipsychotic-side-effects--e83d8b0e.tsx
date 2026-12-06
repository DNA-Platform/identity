import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--hydroxyzine-dosing-for-antipsychotic-side-effects--e83d8b0e/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--hydroxyzine-dosing-for-antipsychotic-side-effects--e83d8b0e/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--hydroxyzine-dosing-for-antipsychotic-side-effects--e83d8b0e/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--hydroxyzine-dosing-for-antipsychotic-side-effects--e83d8b0e/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--hydroxyzine-dosing-for-antipsychotic-side-effects--e83d8b0e/1-conversation';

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
