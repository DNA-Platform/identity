import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--stablecoin-architecture-origins-and-tethers-conceptual-linea--fea3a58f/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--stablecoin-architecture-origins-and-tethers-conceptual-linea--fea3a58f/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--stablecoin-architecture-origins-and-tethers-conceptual-linea--fea3a58f/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--stablecoin-architecture-origins-and-tethers-conceptual-linea--fea3a58f/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--stablecoin-architecture-origins-and-tethers-conceptual-linea--fea3a58f/1-conversation';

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
