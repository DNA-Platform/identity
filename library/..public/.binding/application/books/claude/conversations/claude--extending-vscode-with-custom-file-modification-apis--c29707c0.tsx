import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--extending-vscode-with-custom-file-modification-apis--c29707c0/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--extending-vscode-with-custom-file-modification-apis--c29707c0/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--extending-vscode-with-custom-file-modification-apis--c29707c0/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--extending-vscode-with-custom-file-modification-apis--c29707c0/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--extending-vscode-with-custom-file-modification-apis--c29707c0/1-conversation';
import { chapter as LanguageAgnosticFileModificationApiV1o1 } from '../../../../../../.claude/.conversations/claude--extending-vscode-with-custom-file-modification-apis--c29707c0/o1-language-agnostic-file-modification-api-v1';
import { chapter as TypescriptSourceFileExtensionV1o2 } from '../../../../../../.claude/.conversations/claude--extending-vscode-with-custom-file-modification-apis--c29707c0/o2-typescript-source-file-extension-v1';
import { chapter as PackageJsonCommandRegistrationV1o3 } from '../../../../../../.claude/.conversations/claude--extending-vscode-with-custom-file-modification-apis--c29707c0/o3-package-json-command-registration-v1';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {LanguageAgnosticFileModificationApiV1o1()}
        {TypescriptSourceFileExtensionV1o2()}
        {PackageJsonCommandRegistrationV1o3()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
