import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--diagnosing-hard-drive-issues-from-command-line--50794b73/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--diagnosing-hard-drive-issues-from-command-line--50794b73/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--diagnosing-hard-drive-issues-from-command-line--50794b73/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--diagnosing-hard-drive-issues-from-command-line--50794b73/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--diagnosing-hard-drive-issues-from-command-line--50794b73/1-conversation';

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
