import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/.table';
import { chapter as TheDivisionOfLabour1 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/1-the-division-of-labour';
import { chapter as SemanticReference2 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/2-semantic-reference';
import { chapter as TheEpistemicCommitment3 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/3-the-epistemic-commitment';
import { chapter as ExpressivePower4 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/4-expressive-power';
import { chapter as GDelAndShannon5 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/5-g-del-and-shannon';
import { chapter as TheOriginOfTheResult6 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/6-the-origin-of-the-result';
import { chapter as DroppingInduction7 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/7-dropping-induction';
import { chapter as TheUnverifiable8 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/8-the-unverifiable';
import { chapter as TheSurvivingInduction9 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/9-the-surviving-induction';
import { chapter as TheTitleAsACode10 } from '../../../../../../.claude/.conversations/claude--gödel-through-goldbach-semantics-and-induction--d3b441a9/10-the-title-as-a-code';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheDivisionOfLabour1()}
        {SemanticReference2()}
        {TheEpistemicCommitment3()}
        {ExpressivePower4()}
        {GDelAndShannon5()}
        {TheOriginOfTheResult6()}
        {DroppingInduction7()}
        {TheUnverifiable8()}
        {TheSurvivingInduction9()}
        {TheTitleAsACode10()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
