import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--refactoring-chemistry-ts-into-particle-and-chemical-classes--4887921b/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--refactoring-chemistry-ts-into-particle-and-chemical-classes--4887921b/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--refactoring-chemistry-ts-into-particle-and-chemical-classes--4887921b/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--refactoring-chemistry-ts-into-particle-and-chemical-classes--4887921b/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--refactoring-chemistry-ts-into-particle-and-chemical-classes--4887921b/1-conversation';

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
