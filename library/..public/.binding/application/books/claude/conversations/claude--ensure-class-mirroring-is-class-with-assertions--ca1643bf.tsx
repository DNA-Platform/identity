import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/1-conversation';
import { chapter as EnsureClassImplementationV1o1 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o1-ensure-class-implementation-v1';
import { chapter as HashableImplementationV1o2 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o2-hashable-implementation-v1';
import { chapter as MinimalHashableImplementationV1o3 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o3-minimal-hashable-implementation-v1';
import { chapter as CompleteHashableImplementationV1o4 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o4-complete-hashable-implementation-v1';
import { chapter as EnsureClassImplementationV2o5 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o5-ensure-class-implementation-v2';
import { chapter as EnsureClassWithInstanceMethodsV1o6 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o6-ensure-class-with-instance-methods-v1';
import { chapter as EnsureClassWithInstanceMethodsV2o7 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o7-ensure-class-with-instance-methods-v2';
import { chapter as EnsureClassWithInstanceMethodsV3o8 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o8-ensure-class-with-instance-methods-v3';
import { chapter as EnsureClassWithInstanceMethodsV4o9 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o9-ensure-class-with-instance-methods-v4';
import { chapter as IsvalueClassImplementationV1o10 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o10-isvalue-class-implementation-v1';
import { chapter as AssertClassWithExplicitThrowsV1o11 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o11-assert-class-with-explicit-throws-v1';
import { chapter as InstanceisTestSuiteV1o12 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o12-instanceis-test-suite-v1';
import { chapter as InstanceisTestSuiteV2o13 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o13-instanceis-test-suite-v2';
import { chapter as FixedInstanceIsV1o14 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o14-fixed-instance-is-v1';
import { chapter as IsPropertiesV1o15 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o15-is-properties-v1';
import { chapter as IsPropertiesConfigurableV1o16 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o16-is-properties-configurable-v1';
import { chapter as TypePropertiesV1o17 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o17-type-properties-v1';
import { chapter as TypePropertiesRobustV1o18 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o18-type-properties-robust-v1';
import { chapter as IsPropertyTestSuiteV1o19 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o19-is-property-test-suite-v1';
import { chapter as IsMustbeClassesV1o20 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o20-is-mustbe-classes-v1';
import { chapter as MustBeChainableV1o21 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o21-must-be-chainable-v1';
import { chapter as MustBeWithInstanceIsV1o22 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o22-must-be-with-instance-is-v1';
import { chapter as MustbePropertiesV1o23 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o23-mustbe-properties-v1';
import { chapter as MustbeAssertionsV1o24 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o24-mustbe-assertions-v1';
import { chapter as IsTestsV1o25 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o25-is-tests-v1';
import { chapter as IsExhaustiveTestsV1o26 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o26-is-exhaustive-tests-v1';
import { chapter as IsExhaustiveTestsV2o27 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o27-is-exhaustive-tests-v2';
import { chapter as MustbeLazyTestsV1o28 } from '../../../../../../.claude/.conversations/claude--ensure-class-mirroring-is-class-with-assertions--ca1643bf/o28-mustbe-lazy-tests-v1';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {EnsureClassImplementationV1o1()}
        {HashableImplementationV1o2()}
        {MinimalHashableImplementationV1o3()}
        {CompleteHashableImplementationV1o4()}
        {EnsureClassImplementationV2o5()}
        {EnsureClassWithInstanceMethodsV1o6()}
        {EnsureClassWithInstanceMethodsV2o7()}
        {EnsureClassWithInstanceMethodsV3o8()}
        {EnsureClassWithInstanceMethodsV4o9()}
        {IsvalueClassImplementationV1o10()}
        {AssertClassWithExplicitThrowsV1o11()}
        {InstanceisTestSuiteV1o12()}
        {InstanceisTestSuiteV2o13()}
        {FixedInstanceIsV1o14()}
        {IsPropertiesV1o15()}
        {IsPropertiesConfigurableV1o16()}
        {TypePropertiesV1o17()}
        {TypePropertiesRobustV1o18()}
        {IsPropertyTestSuiteV1o19()}
        {IsMustbeClassesV1o20()}
        {MustBeChainableV1o21()}
        {MustBeWithInstanceIsV1o22()}
        {MustbePropertiesV1o23()}
        {MustbeAssertionsV1o24()}
        {IsTestsV1o25()}
        {IsExhaustiveTestsV1o26()}
        {IsExhaustiveTestsV2o27()}
        {MustbeLazyTestsV1o28()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
