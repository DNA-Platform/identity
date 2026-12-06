import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--formalism-authorship-and-axiom-analysis--20b704e8/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--formalism-authorship-and-axiom-analysis--20b704e8/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--formalism-authorship-and-axiom-analysis--20b704e8/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--formalism-authorship-and-axiom-analysis--20b704e8/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--formalism-authorship-and-axiom-analysis--20b704e8/1-conversation';
import { chapter as SemanticReferenceTheoryFormalFoundationsV1o1 } from '../../../../../../.claude/.conversations/claude--formalism-authorship-and-axiom-analysis--20b704e8/o1-semantic-reference-theory-formal-foundations-v1';
import { chapter as TheArchitectureOfSubjectiveExperienceSymbolsLiteralsAo2 } from '../../../../../../.claude/.conversations/claude--formalism-authorship-and-axiom-analysis--20b704e8/o2-the-architecture-of-subjective-experience-symbols-literals-a';
import { chapter as TheArchitectureOfSubjectiveExperienceSymbolsLiteralsAo3 } from '../../../../../../.claude/.conversations/claude--formalism-authorship-and-axiom-analysis--20b704e8/o3-the-architecture-of-subjective-experience-symbols-literals-a';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {SemanticReferenceTheoryFormalFoundationsV1o1()}
        {TheArchitectureOfSubjectiveExperienceSymbolsLiteralsAo2()}
        {TheArchitectureOfSubjectiveExperienceSymbolsLiteralsAo3()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
