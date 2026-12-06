import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/1-conversation';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro1 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o1-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro2 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o2-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro3 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o3-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro4 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o4-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro5 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o5-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro6 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o6-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro7 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o7-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro8 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o8-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro9 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o9-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro10 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o10-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro11 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o11-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro12 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o12-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro13 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o13-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro14 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o14-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro15 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o15-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro16 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o16-semantic-reference-theory-transpiled-syntax-and-formal-theor';
import { chapter as SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro17 } from '../../../../../../.claude/.conversations/claude--semantic-reference-theory-documentation--b2566ccc/o17-semantic-reference-theory-transpiled-syntax-and-formal-theor';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro1()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro2()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro3()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro4()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro5()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro6()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro7()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro8()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro9()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro10()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro11()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro12()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro13()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro14()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro15()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro16()}
        {SemanticReferenceTheoryTranspiledSyntaxAndFormalTheoro17()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
