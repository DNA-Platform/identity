import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/1-conversation';
import { chapter as FixedChemistry2TsV1o1 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o1-fixed-chemistry2-ts-v1';
import { chapter as FixedChemistry2TsWithProperUpdateSubscriptionV2o2 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o2-fixed-chemistry2-ts-with-proper-update-subscription-v2';
import { chapter as ReactLearningPathTrackerV1o3 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o3-react-learning-path-tracker-v1';
import { chapter as ReactLearningPathTrackerV2o4 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o4-react-learning-path-tracker-v2';
import { chapter as ReactLearningPathTrackerV3o5 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o5-react-learning-path-tracker-v3';
import { chapter as ReactLearningPathTrackerV4o6 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o6-react-learning-path-tracker-v4';
import { chapter as ReactLearningPathTrackerV5o7 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o7-react-learning-path-tracker-v5';
import { chapter as ReactLearningPathTrackerV6o8 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o8-react-learning-path-tracker-v6';
import { chapter as ReactLearningPathTrackerV7o9 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o9-react-learning-path-tracker-v7';
import { chapter as ReactLearningPathTrackerV8o10 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o10-react-learning-path-tracker-v8';
import { chapter as ReactLearningPathTrackerV9o11 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o11-react-learning-path-tracker-v9';
import { chapter as ReactLearningPathTrackerV10o12 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o12-react-learning-path-tracker-v10';
import { chapter as ReactLearningPathTrackerV11o13 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o13-react-learning-path-tracker-v11';
import { chapter as RefactoredBondClassV1o14 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o14-refactored-bond-class-v1';
import { chapter as RefactoredBondClassV2o15 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o15-refactored-bond-class-v2';
import { chapter as RefactoredBondClassV3o16 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o16-refactored-bond-class-v3';
import { chapter as RefactoredBondClassV4o17 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o17-refactored-bond-class-v4';
import { chapter as RefactoredBondClassV5o18 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o18-refactored-bond-class-v5';
import { chapter as RefactoredBondClassV6o19 } from '../../../../../../.claude/.conversations/claude--learning-react--519df5e6/o19-refactored-bond-class-v6';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {FixedChemistry2TsV1o1()}
        {FixedChemistry2TsWithProperUpdateSubscriptionV2o2()}
        {ReactLearningPathTrackerV1o3()}
        {ReactLearningPathTrackerV2o4()}
        {ReactLearningPathTrackerV3o5()}
        {ReactLearningPathTrackerV4o6()}
        {ReactLearningPathTrackerV5o7()}
        {ReactLearningPathTrackerV6o8()}
        {ReactLearningPathTrackerV7o9()}
        {ReactLearningPathTrackerV8o10()}
        {ReactLearningPathTrackerV9o11()}
        {ReactLearningPathTrackerV10o12()}
        {ReactLearningPathTrackerV11o13()}
        {RefactoredBondClassV1o14()}
        {RefactoredBondClassV2o15()}
        {RefactoredBondClassV3o16()}
        {RefactoredBondClassV4o17()}
        {RefactoredBondClassV5o18()}
        {RefactoredBondClassV6o19()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
