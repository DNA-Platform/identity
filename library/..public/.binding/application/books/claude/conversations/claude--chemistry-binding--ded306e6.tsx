import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--chemistry-binding--ded306e6/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--chemistry-binding--ded306e6/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--chemistry-binding--ded306e6/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--chemistry-binding--ded306e6/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--chemistry-binding--ded306e6/1-conversation';
import { chapter as ChemistryFrameworkADevelopersPerspectiveV1o1 } from '../../../../../../.claude/.conversations/claude--chemistry-binding--ded306e6/o1-chemistry-framework-a-developers-perspective-v1';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {ChemistryFrameworkADevelopersPerspectiveV1o1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
