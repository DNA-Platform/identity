import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/1-conversation';
import { chapter as ViewMethodsTestPageTsxV1o1 } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/o1-view-methods-test-page-tsx-v1';
import { chapter as ChemistryFrameworkV1o2 } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/o2-chemistry-framework-v1';
import { chapter as ChemistryFrameworkV2o3 } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/o3-chemistry-framework-v2';
import { chapter as ChemistryFrameworkV3o4 } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/o4-chemistry-framework-v3';
import { chapter as ChemistryFrameworkV4o5 } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/o5-chemistry-framework-v4';
import { chapter as ChemistryFrameworkV5o6 } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/o6-chemistry-framework-v5';
import { chapter as ChemistryFrameworkV6o7 } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/o7-chemistry-framework-v6';
import { chapter as ChemistryFrameworkV7o8 } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/o8-chemistry-framework-v7';
import { chapter as ChemistryFrameworkV8o9 } from '../../../../../../.claude/.conversations/claude--chemistry-ts-framework-testing--ef824a29/o9-chemistry-framework-v8';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {ViewMethodsTestPageTsxV1o1()}
        {ChemistryFrameworkV1o2()}
        {ChemistryFrameworkV2o3()}
        {ChemistryFrameworkV3o4()}
        {ChemistryFrameworkV4o5()}
        {ChemistryFrameworkV5o6()}
        {ChemistryFrameworkV6o7()}
        {ChemistryFrameworkV7o8()}
        {ChemistryFrameworkV8o9()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
