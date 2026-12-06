import { $ } from '@dna-platform/chemistry';
import { opened } from '../../opened';
import $Book from '../../../../../.claude/.life/.book';
import { chapter as Cover } from '../../../../../.claude/.life/.cover';
import { chapter as Synopsis } from '../../../../../.claude/.life/.synopsis';
import { chapter as Table } from '../../../../../.claude/.life/.table';
import { chapter as TheProject1 } from '../../../../../.claude/.life/1-the-project';
import { chapter as ClaudeRebuildingRoutineAfterAnkleSurgery91ffb1322 } from '../../../../../.claude/.life/2-claude-rebuilding-routine-after-ankle-surgery-91ffb132';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheProject1()}
        {ClaudeRebuildingRoutineAfterAnkleSurgery91ffb1322()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
