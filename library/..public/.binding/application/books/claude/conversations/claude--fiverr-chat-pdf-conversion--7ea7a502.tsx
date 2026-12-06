import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--fiverr-chat-pdf-conversion--7ea7a502/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--fiverr-chat-pdf-conversion--7ea7a502/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--fiverr-chat-pdf-conversion--7ea7a502/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--fiverr-chat-pdf-conversion--7ea7a502/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--fiverr-chat-pdf-conversion--7ea7a502/1-conversation';
import { chapter as ПерепискаFiverrПроектКартыРанчоV1o1 } from '../../../../../../.claude/.conversations/claude--fiverr-chat-pdf-conversion--7ea7a502/o1-переписка-fiverr-проект-карты-ранчо-v1';
import { chapter as PaloAltoAreaMapWithColorCodedNeighborhoodsV1o2 } from '../../../../../../.claude/.conversations/claude--fiverr-chat-pdf-conversion--7ea7a502/o2-palo-alto-area-map-with-color-coded-neighborhoods-v1';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {ПерепискаFiverrПроектКартыРанчоV1o1()}
        {PaloAltoAreaMapWithColorCodedNeighborhoodsV1o2()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
