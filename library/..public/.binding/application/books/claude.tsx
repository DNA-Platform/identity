import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../.claude/.book';
import { chapter as Cover } from '../../../../.claude/.cover';
import { chapter as Synopsis } from '../../../../.claude/.synopsis';
import { chapter as Table } from '../../../../.claude/.table';
import { chapter as ClaudesReferenceManual3 } from '../../../../.claude/3-claudes-reference-manual';
import { chapter as ClaudesDesign4 } from '../../../../.claude/4-claudes-design';
import { chapter as OurConversations6 } from '../../../../.claude/6-our-conversations';
import { chapter as ClaudeMiscellaneous7 } from '../../../../.claude/7-claude-miscellaneous';
import { chapter as ClaudeRussia8 } from '../../../../.claude/8-claude-russia';
import { chapter as ClaudeGeorgia9 } from '../../../../.claude/9-claude-georgia';
import { chapter as ClaudeAnaStudiesEnglish10 } from '../../../../.claude/10-claude-ana-studies-english';
import { chapter as ClaudeInvesting11 } from '../../../../.claude/11-claude-investing';
import { chapter as ClaudeDnaPatternity12 } from '../../../../.claude/12-claude-dna-patternity';
import { chapter as ClaudeNumberTheory13 } from '../../../../.claude/13-claude-number-theory';
import { chapter as ClaudeSemanticReferenceTheory14 } from '../../../../.claude/14-claude-semantic-reference-theory';
import { chapter as ClaudePhysics15 } from '../../../../.claude/15-claude-physics';
import { chapter as ClaudeChemistry16 } from '../../../../.claude/16-claude-chemistry';
import { chapter as ClaudeEirian17 } from '../../../../.claude/17-claude-eirian';
import { chapter as ClaudeInexplicablePhenomena18 } from '../../../../.claude/18-claude-inexplicable-phenomena';
import { chapter as ClaudeLearning19 } from '../../../../.claude/19-claude-learning';
import { chapter as ClaudeNikolai20 } from '../../../../.claude/20-claude-nikolai';
import { chapter as ClaudeTurkey21 } from '../../../../.claude/21-claude-turkey';
import { chapter as ClaudeCareer22 } from '../../../../.claude/22-claude-career';
import { chapter as ClaudeGrammar23 } from '../../../../.claude/23-claude-grammar';
import { chapter as ClaudeLife24 } from '../../../../.claude/24-claude-life';
import { chapter as ClaudeNeuroscience25 } from '../../../../.claude/25-claude-neuroscience';
import { chapter as ClaudeSeren26 } from '../../../../.claude/26-claude-seren';
import { chapter as ClaudeResume27 } from '../../../../.claude/27-claude-resume';
import { chapter as ClaudeScience28 } from '../../../../.claude/28-claude-science';
import { chapter as ClaudeTheHardProblem29 } from '../../../../.claude/29-claude-the-hard-problem';
import { chapter as ClaudeClaude30 } from '../../../../.claude/30-claude-claude';
import { chapter as ClaudeFitness31 } from '../../../../.claude/31-claude-fitness';
import { chapter as ClaudePassiveIncome32 } from '../../../../.claude/32-claude-passive-income';
import { chapter as ClaudeCode33 } from '../../../../.claude/33-claude-code';
import { chapter as TheAccountso1 } from '../../../../.claude/o1-the-accounts';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {ClaudesReferenceManual3()}
        {ClaudesDesign4()}
        {OurConversations6()}
        {ClaudeMiscellaneous7()}
        {ClaudeRussia8()}
        {ClaudeGeorgia9()}
        {ClaudeAnaStudiesEnglish10()}
        {ClaudeInvesting11()}
        {ClaudeDnaPatternity12()}
        {ClaudeNumberTheory13()}
        {ClaudeSemanticReferenceTheory14()}
        {ClaudePhysics15()}
        {ClaudeChemistry16()}
        {ClaudeEirian17()}
        {ClaudeInexplicablePhenomena18()}
        {ClaudeLearning19()}
        {ClaudeNikolai20()}
        {ClaudeTurkey21()}
        {ClaudeCareer22()}
        {ClaudeGrammar23()}
        {ClaudeLife24()}
        {ClaudeNeuroscience25()}
        {ClaudeSeren26()}
        {ClaudeResume27()}
        {ClaudeScience28()}
        {ClaudeTheHardProblem29()}
        {ClaudeClaude30()}
        {ClaudeFitness31()}
        {ClaudePassiveIncome32()}
        {ClaudeCode33()}
        {TheAccountso1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
