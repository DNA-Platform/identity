import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--rewriting-ahk-1-1-taskbar-code-for-robustness--4d364f51/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--rewriting-ahk-1-1-taskbar-code-for-robustness--4d364f51/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--rewriting-ahk-1-1-taskbar-code-for-robustness--4d364f51/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--rewriting-ahk-1-1-taskbar-code-for-robustness--4d364f51/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--rewriting-ahk-1-1-taskbar-code-for-robustness--4d364f51/1-conversation';
import { chapter as TaskbarAhkImprovedWindowsTaskbarAutomationLibraryV1o1 } from '../../../../../../.claude/.conversations/claude--rewriting-ahk-1-1-taskbar-code-for-robustness--4d364f51/o1-taskbar-ahk-improved-windows-taskbar-automation-library-v1';
import { chapter as TaskbartestAhkTestSuiteForTaskbarLibraryV1o2 } from '../../../../../../.claude/.conversations/claude--rewriting-ahk-1-1-taskbar-code-for-robustness--4d364f51/o2-taskbartest-ahk-test-suite-for-taskbar-library-v1';
import { chapter as TaskbarmanualtestAhkManualTestingScriptV1o3 } from '../../../../../../.claude/.conversations/claude--rewriting-ahk-1-1-taskbar-code-for-robustness--4d364f51/o3-taskbarmanualtest-ahk-manual-testing-script-v1';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {TaskbarAhkImprovedWindowsTaskbarAutomationLibraryV1o1()}
        {TaskbartestAhkTestSuiteForTaskbarLibraryV1o2()}
        {TaskbarmanualtestAhkManualTestingScriptV1o3()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
