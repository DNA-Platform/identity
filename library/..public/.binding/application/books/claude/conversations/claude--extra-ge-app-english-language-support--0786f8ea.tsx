import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--extra-ge-app-english-language-support--0786f8ea/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--extra-ge-app-english-language-support--0786f8ea/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--extra-ge-app-english-language-support--0786f8ea/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--extra-ge-app-english-language-support--0786f8ea/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--extra-ge-app-english-language-support--0786f8ea/1-conversation';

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
