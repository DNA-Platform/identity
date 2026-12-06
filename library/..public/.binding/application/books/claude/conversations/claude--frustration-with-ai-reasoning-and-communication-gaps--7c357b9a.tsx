import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--frustration-with-ai-reasoning-and-communication-gaps--7c357b9a/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--frustration-with-ai-reasoning-and-communication-gaps--7c357b9a/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--frustration-with-ai-reasoning-and-communication-gaps--7c357b9a/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--frustration-with-ai-reasoning-and-communication-gaps--7c357b9a/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--frustration-with-ai-reasoning-and-communication-gaps--7c357b9a/1-conversation';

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
