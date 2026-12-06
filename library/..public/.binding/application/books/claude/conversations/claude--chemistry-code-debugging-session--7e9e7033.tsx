import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--chemistry-code-debugging-session--7e9e7033/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--chemistry-code-debugging-session--7e9e7033/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--chemistry-code-debugging-session--7e9e7033/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--chemistry-code-debugging-session--7e9e7033/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--chemistry-code-debugging-session--7e9e7033/1-conversation';
import { chapter as ChemistryFrameworkFixesV1o1 } from '../../../../../../.claude/.conversations/claude--chemistry-code-debugging-session--7e9e7033/o1-chemistry-framework-fixes-v1';
import { chapter as ChemistryFrameworkChildBindingFixesV1o2 } from '../../../../../../.claude/.conversations/claude--chemistry-code-debugging-session--7e9e7033/o2-chemistry-framework-child-binding-fixes-v1';
import { chapter as SimplifiedAugmentnodeMethodV1o3 } from '../../../../../../.claude/.conversations/claude--chemistry-code-debugging-session--7e9e7033/o3-simplified-augmentnode-method-v1';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {ChemistryFrameworkFixesV1o1()}
        {ChemistryFrameworkChildBindingFixesV1o2()}
        {SimplifiedAugmentnodeMethodV1o3()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
