import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--seren-and-first-order-logic--6559b8a0/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--seren-and-first-order-logic--6559b8a0/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--seren-and-first-order-logic--6559b8a0/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--seren-and-first-order-logic--6559b8a0/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--seren-and-first-order-logic--6559b8a0/1-conversation';
import { chapter as FirstOrderLogicCompleteFormalSpecificationV1o1 } from '../../../../../../.claude/.conversations/claude--seren-and-first-order-logic--6559b8a0/o1-first-order-logic-complete-formal-specification-v1';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {FirstOrderLogicCompleteFormalSpecificationV1o1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
