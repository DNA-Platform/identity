import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--spacex-ipo-analysis-and-market-reaction--7fa923e8/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--spacex-ipo-analysis-and-market-reaction--7fa923e8/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--spacex-ipo-analysis-and-market-reaction--7fa923e8/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--spacex-ipo-analysis-and-market-reaction--7fa923e8/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--spacex-ipo-analysis-and-market-reaction--7fa923e8/1-conversation';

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
