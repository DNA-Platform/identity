import { $ } from '@dna-platform/chemistry';
import { opened } from '../../opened';
import $Book from '../../../../../.claude/.design/.book';
import { chapter as Cover } from '../../../../../.claude/.design/.cover';
import { chapter as Synopsis } from '../../../../../.claude/.design/.synopsis';
import { chapter as Table } from '../../../../../.claude/.design/.table';
import { chapter as StartingFromTheAudit1 } from '../../../../../.claude/.design/1-starting-from-the-audit';
import { chapter as TheConversationsPage2 } from '../../../../../.claude/.design/2-the-conversations-page';
import { chapter as TheProjectPage3 } from '../../../../../.claude/.design/3-the-project-page';
import { chapter as TheConversationsAtAThousand4 } from '../../../../../.claude/.design/4-the-conversations-at-a-thousand';
import { chapter as TheConversationAndTheProject5 } from '../../../../../.claude/.design/5-the-conversation-and-the-project';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {StartingFromTheAudit1()}
        {TheConversationsPage2()}
        {TheProjectPage3()}
        {TheConversationsAtAThousand4()}
        {TheConversationAndTheProject5()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
