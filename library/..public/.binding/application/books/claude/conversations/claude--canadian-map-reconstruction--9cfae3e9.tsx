import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--canadian-map-reconstruction--9cfae3e9/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--canadian-map-reconstruction--9cfae3e9/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--canadian-map-reconstruction--9cfae3e9/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--canadian-map-reconstruction--9cfae3e9/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--canadian-map-reconstruction--9cfae3e9/1-conversation';
import { chapter as ОбъединеннаяКартаСевернойОнтариоV1o1 } from '../../../../../../.claude/.conversations/claude--canadian-map-reconstruction--9cfae3e9/o1-объединенная-карта-северной-онтарио-v1';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {ОбъединеннаяКартаСевернойОнтариоV1o1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
