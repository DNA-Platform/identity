import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--eirians-octopus-arms-again--03e5a9ab/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--eirians-octopus-arms-again--03e5a9ab/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--eirians-octopus-arms-again--03e5a9ab/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--eirians-octopus-arms-again--03e5a9ab/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--eirians-octopus-arms-again--03e5a9ab/1-conversation';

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
