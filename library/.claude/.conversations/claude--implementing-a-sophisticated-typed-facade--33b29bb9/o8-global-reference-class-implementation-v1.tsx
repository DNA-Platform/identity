import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ Global Reference Class Implementation v1 ]]</Title>
        <CodeBox
            language="typescript"
        >
            {`${''}class $$ extends $Reference<$> {
    static global<T = any>(): $Reference<T> { return new $Reference<T>("$.global"); }
    static ref<T = any>(expression: string | $Reference): $Reference<T> { return new $Reference<T>(expression); }
    static str(...parts: ($Reference | $Str | string)[]): $StringLiteralReference { return new $StringLiteralReference($str(...parts)); }
    static arr<T = any>(array: ($Reference | T)[]): $ArrayLiteralReference<T> { return new $ArrayLiteralReference(array); }
    static var<T = any>(name: string): $VariableReference<T> { return new $VariableReference<T>(name); }
    static eval(cmd: $Command | $Reference | string, onComplete?: OnCompleteHandler, onError?: OnErrorHandler): void { $eval(cmd, onComplete, onError); }
    static sync(onComplete?: OnCompleteHandler, onError?: OnErrorHandler): void { $sync(onComplete, onError); }
}`}
        </CodeBox>
    </Chapter>
);
