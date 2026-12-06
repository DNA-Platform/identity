import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/1-conversation';
import { chapter as DynamicChildrenTestsV1o1 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/o1-dynamic-children-tests-v1';
import { chapter as DynamicChildrenTestsV2o2 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/o2-dynamic-children-tests-v2';
import { chapter as DynamicChildrenTestsV3o3 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/o3-dynamic-children-tests-v3';
import { chapter as DynamicChildrenTestsV4o4 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/o4-dynamic-children-tests-v4';
import { chapter as DynamicChildrenTestsV5o5 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/o5-dynamic-children-tests-v5';
import { chapter as StyledComponentsWithChemistryV1o6 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/o6-styled-components-with-chemistry-v1';
import { chapter as DynamicChildrenTestsV6o7 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/o7-dynamic-children-tests-v6';
import { chapter as DynamicChildrenTestsV7o8 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/o8-dynamic-children-tests-v7';
import { chapter as DynamicChildrenTestsV8o9 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/o9-dynamic-children-tests-v8';
import { chapter as DynamicChildrenTestsV9o10 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/o10-dynamic-children-tests-v9';
import { chapter as DynamicChildrenTestsV10o11 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/o11-dynamic-children-tests-v10';
import { chapter as DynamicChildrenTestsV11o12 } from '../../../../../../.claude/.conversations/claude--next-js-dynamic-component-loading-issue--efd87c1a/o12-dynamic-children-tests-v11';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {DynamicChildrenTestsV1o1()}
        {DynamicChildrenTestsV2o2()}
        {DynamicChildrenTestsV3o3()}
        {DynamicChildrenTestsV4o4()}
        {DynamicChildrenTestsV5o5()}
        {StyledComponentsWithChemistryV1o6()}
        {DynamicChildrenTestsV6o7()}
        {DynamicChildrenTestsV7o8()}
        {DynamicChildrenTestsV8o9()}
        {DynamicChildrenTestsV9o10()}
        {DynamicChildrenTestsV10o11()}
        {DynamicChildrenTestsV11o12()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
