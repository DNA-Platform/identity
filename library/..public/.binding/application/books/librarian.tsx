import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../.librarian/.book';
import { chapter as Cover } from '../../../../.librarian/.cover';
import { chapter as Synopsis } from '../../../../.librarian/.synopsis';
import { chapter as Table } from '../../../../.librarian/.table';
import { chapter as StartingOver1 } from '../../../../.librarian/1-starting-over';
import { chapter as ChoosingADesign2 } from '../../../../.librarian/2-choosing-a-design';
import { chapter as Closure3 } from '../../../../.librarian/3-closure';
import { chapter as GhostWriting4 } from '../../../../.librarian/4-ghost-writing';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {StartingOver1()}
        {ChoosingADesign2()}
        {Closure3()}
        {GhostWriting4()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
