import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--npm-run-ahk-setup-seems-to-work-okay--f6cc388b/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--npm-run-ahk-setup-seems-to-work-okay--f6cc388b/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--npm-run-ahk-setup-seems-to-work-okay--f6cc388b/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--npm-run-ahk-setup-seems-to-work-okay--f6cc388b/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--npm-run-ahk-setup-seems-to-work-okay--f6cc388b/1-conversation';
import { chapter as EnhancedEnvironmentSetupScriptV1o1 } from '../../../../../../.claude/.conversations/claude--npm-run-ahk-setup-seems-to-work-okay--f6cc388b/o1-enhanced-environment-setup-script-v1';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {EnhancedEnvironmentSetupScriptV1o1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
