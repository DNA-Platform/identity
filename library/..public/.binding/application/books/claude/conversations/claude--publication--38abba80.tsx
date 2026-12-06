import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--publication--38abba80/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--publication--38abba80/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--publication--38abba80/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--publication--38abba80/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/1-conversation';
import { chapter as TheHardProblemOfConsciousnessADefinitiveMetalogicalRo1 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o1-the-hard-problem-of-consciousness-a-definitive-metalogical-r';
import { chapter as TheHardProblemOfConsciousnessADefinitiveMetalogicalRo2 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o2-the-hard-problem-of-consciousness-a-definitive-metalogical-r';
import { chapter as TheHardProblemOfConsciousnessADefinitiveMetalogicalRo3 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o3-the-hard-problem-of-consciousness-a-definitive-metalogical-r';
import { chapter as TheHardProblemOfConsciousnessADefinitiveMetalogicalRo4 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o4-the-hard-problem-of-consciousness-a-definitive-metalogical-r';
import { chapter as TheHardProblemOfConsciousnessADefinitiveMetalogicalRo5 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o5-the-hard-problem-of-consciousness-a-definitive-metalogical-r';
import { chapter as TheHardProblemOfConsciousnessADefinitiveMetalogicalRo6 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o6-the-hard-problem-of-consciousness-a-definitive-metalogical-r';
import { chapter as TheHardProblemOfConsciousnessADefinitiveMetalogicalRo7 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o7-the-hard-problem-of-consciousness-a-definitive-metalogical-r';
import { chapter as TheHardProblemOfConsciousnessADefinitiveMetalogicalRo8 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o8-the-hard-problem-of-consciousness-a-definitive-metalogical-r';
import { chapter as TheHardProblemOfConsciousnessADefinitiveMetalogicalRo9 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o9-the-hard-problem-of-consciousness-a-definitive-metalogical-r';
import { chapter as TheHardProblemOfConsciousnessADefinitiveMetalogicalRo10 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o10-the-hard-problem-of-consciousness-a-definitive-metalogical-r';
import { chapter as SolvingTheHardProblemAMetalogicalApproachToConsciouso11 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o11-solving-the-hard-problem-a-metalogical-approach-to-conscious';
import { chapter as SolvingTheHardProblemAMetalogicalApproachToConsciouso12 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o12-solving-the-hard-problem-a-metalogical-approach-to-conscious';
import { chapter as SolvingTheHardProblemAMetalogicalApproachToConsciouso13 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o13-solving-the-hard-problem-a-metalogical-approach-to-conscious';
import { chapter as SolvingTheHardProblemAMetalogicalApproachToConsciouso14 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o14-solving-the-hard-problem-a-metalogical-approach-to-conscious';
import { chapter as SolvingTheHardProblemAMetalogicalApproachToConsciouso15 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o15-solving-the-hard-problem-a-metalogical-approach-to-conscious';
import { chapter as SolvingTheHardProblemAMetalogicalApproachToConsciouso16 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o16-solving-the-hard-problem-a-metalogical-approach-to-conscious';
import { chapter as SolvingTheHardProblemAMetalogicalApproachToConsciouso17 } from '../../../../../../.claude/.conversations/claude--publication--38abba80/o17-solving-the-hard-problem-a-metalogical-approach-to-conscious';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {TheHardProblemOfConsciousnessADefinitiveMetalogicalRo1()}
        {TheHardProblemOfConsciousnessADefinitiveMetalogicalRo2()}
        {TheHardProblemOfConsciousnessADefinitiveMetalogicalRo3()}
        {TheHardProblemOfConsciousnessADefinitiveMetalogicalRo4()}
        {TheHardProblemOfConsciousnessADefinitiveMetalogicalRo5()}
        {TheHardProblemOfConsciousnessADefinitiveMetalogicalRo6()}
        {TheHardProblemOfConsciousnessADefinitiveMetalogicalRo7()}
        {TheHardProblemOfConsciousnessADefinitiveMetalogicalRo8()}
        {TheHardProblemOfConsciousnessADefinitiveMetalogicalRo9()}
        {TheHardProblemOfConsciousnessADefinitiveMetalogicalRo10()}
        {SolvingTheHardProblemAMetalogicalApproachToConsciouso11()}
        {SolvingTheHardProblemAMetalogicalApproachToConsciouso12()}
        {SolvingTheHardProblemAMetalogicalApproachToConsciouso13()}
        {SolvingTheHardProblemAMetalogicalApproachToConsciouso14()}
        {SolvingTheHardProblemAMetalogicalApproachToConsciouso15()}
        {SolvingTheHardProblemAMetalogicalApproachToConsciouso16()}
        {SolvingTheHardProblemAMetalogicalApproachToConsciouso17()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
