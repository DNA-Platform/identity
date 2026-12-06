import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-analysis--ef057ccf/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-analysis--ef057ccf/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-analysis--ef057ccf/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-analysis--ef057ccf/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-analysis--ef057ccf/1-conversation';
import { chapter as ChemistryFrameworkDeepTechnicalAnalysisV1o1 } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-analysis--ef057ccf/o1-chemistry-framework-deep-technical-analysis-v1';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {ChemistryFrameworkDeepTechnicalAnalysisV1o1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
