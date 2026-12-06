import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/.table';
import { chapter as ThreeReaders1 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/1-three-readers';
import { chapter as TheScopeOfThePaper2 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/2-the-scope-of-the-paper';
import { chapter as TheFourCases3 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/3-the-four-cases';
import { chapter as ProofCapacity4 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/4-proof-capacity';
import { chapter as NoPointwiseLowerBounds5 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/5-no-pointwise-lower-bounds';
import { chapter as TheTitle6 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/6-the-title';
import { chapter as WhatGDelAccomplished7 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/7-what-g-del-accomplished';
import { chapter as TheNotations8 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/8-the-notations';
import { chapter as TheType9 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/9-the-type';
import { chapter as ThePairRepresentation10 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/10-the-pair-representation';
import { chapter as WhatGcRepresents11 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/11-what-gc-represents';
import { chapter as MemoryExhaustion12 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-the-paper--c42597f2/12-memory-exhaustion';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {ThreeReaders1()}
        {TheScopeOfThePaper2()}
        {TheFourCases3()}
        {ProofCapacity4()}
        {NoPointwiseLowerBounds5()}
        {TheTitle6()}
        {WhatGDelAccomplished7()}
        {TheNotations8()}
        {TheType9()}
        {ThePairRepresentation10()}
        {WhatGcRepresents11()}
        {MemoryExhaustion12()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
