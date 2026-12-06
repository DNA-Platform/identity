import { $ } from '@dna-platform/chemistry';
import { opened } from '../../opened';
import $Book from '../../../../../.claude/.manual/.book';
import { chapter as Cover } from '../../../../../.claude/.manual/.cover';
import { chapter as Synopsis } from '../../../../../.claude/.manual/.synopsis';
import { chapter as Table } from '../../../../../.claude/.manual/.table';
import { chapter as TheActionAndTheResult1 } from '../../../../../.claude/.manual/1-the-action-and-the-result';
import { chapter as TheArtifactAndTheAttachment2 } from '../../../../../.claude/.manual/2-the-artifact-and-the-attachment';
import { chapter as TheProject3 } from '../../../../../.claude/.manual/3-the-project';
import { chapter as ThePage4 } from '../../../../../.claude/.manual/4-the-page';
import { chapter as ThePane5 } from '../../../../../.claude/.manual/5-the-pane';
import { chapter as TheImportedConversation6 } from '../../../../../.claude/.manual/6-the-imported-conversation';
import { chapter as TheAccount7 } from '../../../../../.claude/.manual/7-the-account';
import { chapter as TheOrigin8 } from '../../../../../.claude/.manual/8-the-origin';
import { chapter as TheConversationsPage9 } from '../../../../../.claude/.manual/9-the-conversations-page';
import { chapter as TheProjectsPage10 } from '../../../../../.claude/.manual/10-the-projects-page';
import { chapter as TheAnnotatedConversation11 } from '../../../../../.claude/.manual/11-the-annotated-conversation';
import { chapter as HowWeReadAConversation12 } from '../../../../../.claude/.manual/12-how-we-read-a-conversation';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheActionAndTheResult1()}
        {TheArtifactAndTheAttachment2()}
        {TheProject3()}
        {ThePage4()}
        {ThePane5()}
        {TheImportedConversation6()}
        {TheAccount7()}
        {TheOrigin8()}
        {TheConversationsPage9()}
        {TheProjectsPage10()}
        {TheAnnotatedConversation11()}
        {HowWeReadAConversation12()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
