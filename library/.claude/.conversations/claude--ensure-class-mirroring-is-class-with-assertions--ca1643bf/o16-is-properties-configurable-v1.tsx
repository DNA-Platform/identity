import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ is-properties-configurable v1 ]]</Title>
        <CodeBox
            language="typescript"
        >
            {`// Define \`is\` as a property on Object prototype
Object.defineProperty(Object.prototype, 'is', {
    get: function () {
        if (this._is === undefined) {
            Object.defineProperty(this, '_is', {
                value: new Is(this),
                enumerable: false
            });
        }
        return this._is;
    },
    enumerable: false,
    configurable: true
});

// For Number primitive wrapper
Object.defineProperty(Number.prototype, 'is', {
    get: function () {
        if (this._is === undefined) {
            Object.defineProperty(this, '_is', {
                value: new Is(this),
                enumerable: false
            });
        }
        return this._is;
    },
    enumerable: false,
    configurable: true
});

// For String primitive wrapper
Object.defineProperty(String.prototype, 'is', {
    get: function () {
        if (this._is === undefined) {
            Object.defineProperty(this, '_is', {
                value: new Is(this),
                enumerable: false
            });
        }
        return this._is;
    },
    enumerable: false,
    configurable: true
});

// For Boolean primitive wrapper
Object.defineProperty(Boolean.prototype, 'is', {
    get: function () {
        if (this._is === undefined) {
            Object.defineProperty(this, '_is', {
                value: new Is(this),
                enumerable: false
            });
        }
        return this._is;
    },
    enumerable: false,
    configurable: true
});

// For Symbol primitive wrapper
Object.defineProperty(Symbol.prototype, 'is', {
    get: function () {
        if (this._is === undefined) {
            Object.defineProperty(this, '_is', {
                value: new Is(this),
                enumerable: false
            });
        }
        return this._is;
    },
    enumerable: false,
    configurable: true
});

// For BigInt primitive wrapper
Object.defineProperty(BigInt.prototype, 'is', {
    get: function () {
        if (this._is === undefined) {
            Object.defineProperty(this, '_is', {
                value: new Is(this),
                enumerable: false
            });
        }
        return this._is;
    },
    enumerable: false,
    configurable: true
});`}
        </CodeBox>
    </Chapter>
);
