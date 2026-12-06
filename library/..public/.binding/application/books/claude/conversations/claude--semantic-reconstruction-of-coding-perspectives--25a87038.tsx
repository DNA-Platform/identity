import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--semantic-reconstruction-of-coding-perspectives--25a87038/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--semantic-reconstruction-of-coding-perspectives--25a87038/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--semantic-reconstruction-of-coding-perspectives--25a87038/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--semantic-reconstruction-of-coding-perspectives--25a87038/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--semantic-reconstruction-of-coding-perspectives--25a87038/1-conversation';
import { chapter as ElementcollectionImplementationV1o1 } from '../../../../../../.claude/.conversations/claude--semantic-reconstruction-of-coding-perspectives--25a87038/o1-elementcollection-implementation-v1';
import { chapter as ElementImplementationV1o2 } from '../../../../../../.claude/.conversations/claude--semantic-reconstruction-of-coding-perspectives--25a87038/o2-element-implementation-v1';
import { chapter as ElementImplementationV2o3 } from '../../../../../../.claude/.conversations/claude--semantic-reconstruction-of-coding-perspectives--25a87038/o3-element-implementation-v2';
import { chapter as ElementImplementationV3o4 } from '../../../../../../.claude/.conversations/claude--semantic-reconstruction-of-coding-perspectives--25a87038/o4-element-implementation-v3';
import { chapter as ElementImplementationV4o5 } from '../../../../../../.claude/.conversations/claude--semantic-reconstruction-of-coding-perspectives--25a87038/o5-element-implementation-v4';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {ElementcollectionImplementationV1o1()}
        {ElementImplementationV1o2()}
        {ElementImplementationV2o3()}
        {ElementImplementationV3o4()}
        {ElementImplementationV4o5()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
