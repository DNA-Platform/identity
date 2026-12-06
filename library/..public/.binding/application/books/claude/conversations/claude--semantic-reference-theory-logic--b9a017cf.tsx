import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/1-conversation';
import { chapter as InheritanceWithoutRecursionTheSingleRelationFoundationo1 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/o1-inheritance-without-recursion-the-single-relation-foundation';
import { chapter as SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV1o2 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/o2-symbols-vs-sets-the-opposite-semantics-of-self-inclusion-v1';
import { chapter as SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV2o3 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/o3-symbols-vs-sets-the-opposite-semantics-of-self-inclusion-v2';
import { chapter as SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV3o4 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/o4-symbols-vs-sets-the-opposite-semantics-of-self-inclusion-v3';
import { chapter as SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV4o5 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/o5-symbols-vs-sets-the-opposite-semantics-of-self-inclusion-v4';
import { chapter as SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV5o6 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/o6-symbols-vs-sets-the-opposite-semantics-of-self-inclusion-v5';
import { chapter as SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV6o7 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/o7-symbols-vs-sets-the-opposite-semantics-of-self-inclusion-v6';
import { chapter as SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV7o8 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/o8-symbols-vs-sets-the-opposite-semantics-of-self-inclusion-v7';
import { chapter as SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV8o9 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/o9-symbols-vs-sets-the-opposite-semantics-of-self-inclusion-v8';
import { chapter as SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV9o10 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/o10-symbols-vs-sets-the-opposite-semantics-of-self-inclusion-v9';
import { chapter as SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV10o11 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-logic--b9a017cf/o11-symbols-vs-sets-the-opposite-semantics-of-self-inclusion-v10';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {InheritanceWithoutRecursionTheSingleRelationFoundationo1()}
        {SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV1o2()}
        {SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV2o3()}
        {SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV3o4()}
        {SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV4o5()}
        {SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV5o6()}
        {SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV6o7()}
        {SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV7o8()}
        {SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV8o9()}
        {SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV9o10()}
        {SymbolsVsSetsTheOppositeSemanticsOfSelfInclusionV10o11()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
