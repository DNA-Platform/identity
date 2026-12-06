import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ $Bond Class - New Version v6 ]]</Title>
        <CodeBox
            language="typescript"
        >
            {`${''}class $Bond<T extends $Chemical = any, P = any> {
    get id() { return this._id; }
    private _id: string;
    get chemical() { return this._chemical; }
    private _chemical: T;
    get property() { return this._property; }
    private _property: string;
    get type() { return this._type; }
    private _type?: Type;
    get descriptor() { return this._descriptor; }
    private _descriptor?: PropertyDescriptor;
    get isInitialized() { return this._isInitialized; }
    private _isInitialized: boolean;
    
    get isParent() { return this._isParent; }
    private _isParent = false;
    get isChemical() { return this._isChemical; }
    private _isChemical = false;
    get isMutable() { return this._isMutable; }
    private _isMutable = false;
    get isValue() { return this._isValue; }
    private _isValue = false;
    get isCollective() { return this._isCollective; }
    private _isCollective = false;
    get isSettable() { return this._isSettable; }
    private _isSettable = true;
    get isRequired() { return this._isRequired; }
    private _isRequired = false;
    get isInert() { return this._isInert; }
    private _isInert = false;
    get isProp() { return this._isProp; }
    private _isProp = false;
    get isImplicitlyBound() { return this._isImplicitlyBound; }
    private _isImplicitlyBound = false;
    get isExplicitlyBound() { return this._isExplicitlyBound; }
    private _isExplicitlyBound = false;
    get symbolizer() { return this._symbolizer; }
    private _symbolizer: (value: any) => any = (value) => value;
    
    private _isReactive = true;
    get isReactive() { return this._isInert ? false : this._isReactive; }
    set isReactive(value: boolean) { this._isReactive = value; }
    get isPolled() { return this._isMutable || !this._isSettable; }

    get onGet() { return this._onGet; }
    private _onGet: Event<$Bond<T, P>, P>;

    // Direct access to property value
    get value(): P { return (this._chemical as any)[this._property]; }
    set value(value: P) { (this._chemical as any)[this._property] = value; }

    // Backing field for reactive property
    private _backingField: symbol;
    private _getValue?: () => P;
    private _setValue?: (value: P) => void;

    constructor(property: string, chemical: T) {
        this._chemical = chemical;
        this._property = property;
        this.reset();
        this.configure();
    }

    private reset() {
        this._id = $Bond.getNextBondId(this._chemical, this._property);
        this._backingField = Symbol(\`_\${this._property}\${this._id}\`);
        this._onGet = new Event(this);
        this._isInitialized = false;
        this._isReactive = false;
    }

    freeze() { this._isInert = true; }

    refresh() {
        const value = this.value;
        if (value == null) return;
        
        // Only check value type for refresh
        if (value instanceof $Chemical) {
            this._isChemical = true;
            this._isValue = true;
            this._isMutable = false;
            this._symbolizer = (v) => v;
            if (!this._type) this._type = value.constructor as Type;
        } else if (typeof value === 'object') {
            if (!this._isMutable) {
                this._isMutable = true;
                this._isValue = false;
                this._symbolizer = symbolize;
            }
        }
    }

    deactivate(chemical: $Chemical) {
        if (chemical === chemical.getType().example)
            throw new Error('Examples should not have activated properties');
        this._isReactive = false;
    }

    reactivate(chemical: $Chemical): any {
        if (chemical === chemical.getType().example)
            throw new Error('Examples should not have activated properties');

        if (this._isInitialized) {
            this._isReactive = true;
            return;
        }

        if (this._isParent) {
            console.log(\`Creating \${chemical.getType().name}.\${this._property} as parent\`)
            this._descriptor = {
                get: function() { return chemical.parent; },
                enumerable: true,
                configurable: false,
            };
            Object.defineProperty(chemical, this._property, this._descriptor);
            this._isInitialized = true;
            return;
        }

        const thisBond = this;
        const chemical$: any = chemical;
        const existingDesc = Object.getOwnPropertyDescriptor(chemical$, this._property);
        
        this._getValue = existingDesc?.get ? 
            function() { return existingDesc.get!.call(chemical$); } : 
            function() { return chemical$[thisBond._backingField]; };
        this._setValue = existingDesc?.set ? 
            function(value: P) { existingDesc.set!.call(chemical$, value); } : 
            function(value: P) { chemical$[thisBond._backingField] = value; };
        
        if (!existingDesc?.get) this._setValue(chemical$[this._property]);

        console.log(\`Creating \${chemical.getType().name}.\${this._property}\`)
        this._descriptor = {
            get: function() {
                const value = thisBond._getValue!();
                console.log(\`Getting value \${value} from property \${thisBond._property}\`)
                if (!thisBond._isReactive || !thisBond.isPolled) return value;
                
                const symbol = thisBond._symbolizer(value);
                setTimeout(() => {
                    if (!thisBond._isReactive) return;
                    const currentValue = thisBond._getValue!();
                    const currentSymbol = thisBond._symbolizer(currentValue);
                    if (currentSymbol !== symbol) chemical.update();
                });
                return value;
            },
            set: function(value: P) {
                console.log(\`Setting value \${value} from property \${thisBond._property}\`)
                if (!thisBond._isSettable)
                    throw new Error(\`\${thisBond._property} is not settable\`);
                if (thisBond._isRequired && value == null)
                    throw new Error(\`\${thisBond._property} is required\`);
                
                const previous = thisBond._getValue!();
                thisBond._setValue!(value);
                thisBond.refresh();
                
                if (thisBond._isChemical) {
                    thisBond.checkType(value);
                    if (previous !== value) {
                        if (previous instanceof $Chemical) previous.onUpdate.unbind(chemical);
                        if (value instanceof $Chemical) value.onUpdate.bind(chemical);
                    }
                }

                if (!thisBond._isReactive) return;
                if (thisBond._symbolizer(previous) !== thisBond._symbolizer(value)) {
                    chemical.update();
                }
            },
            enumerable: true,
            configurable: false,
        };
        Object.defineProperty(chemical$, this._property, this._descriptor);

        this._isInitialized = true;
        this._isReactive = true;
    }

    double(chemical: T): $Bond<T, P> {
        const bond = Object.create(this) as $Bond<T, P>;
        bond._id = $Bond.getNextBondId();
        bond._chemical = chemical;
        bond._backingField = Symbol(\`_\${property}\${bond._id}\`);
        bond._isInitialized = false;
        bond._getValue = undefined;
        bond._setValue = undefined;
        bond._descriptor = undefined;
        
        // Copy current value to new chemical if descriptor exists
        if (this._descriptor && this._isInitialized) {
            const chemical$ = chemical as any;
            if (this._getValue) {
                const currentValue = this._getValue();
                chemical$[bond._backingField] = currentValue;
            }
            bond.reactivate(chemical);
        }
        
        return bond;
    }

    equivalent(first: any, second: any) {
        return this._symbolizer(first) === this._symbolizer(second);
    }

    private configure() {
        const prototypes: any[] = [];
        let proto = this._chemical as any;
        while (proto) {
            prototypes.unshift(proto);
            if (proto === $Chemical.prototype) break;
            proto = Object.getPrototypeOf(proto);
        }
        
        for (const prototype of prototypes) {
            this.examine(prototype, prototype === this._chemical ? 'instance' : 'prototype');
        }
    }

    private examine(target: any, mode: 'instance' | 'prototype') {
        if (mode === 'prototype') {
            const decorators = target[decoratorsKey];
            if (!decorators) return;
            
            const parentType = decorators.parent.get(this._property);
            if (parentType) {
                this._type = parentType || $Chemical;
                this._isParent = true;
                this._isChemical = true;
                this._isInert = true;
                this._isSettable = false;
                return;
            }
            
            if (decorators.inert.get(this._property)) this._isInert = true;
            
            const dynamic = decorators.dynamic.get(this._property);
            if (dynamic !== undefined) {
                this._symbolizer = dynamic || symbolize;
                this._isMutable = true;
            }
            
            const $config = decorators.$.get(this._property);
            if ($config) {
                this._type = $config.type;
                this._isProp = this._property.startsWith('$');
                this._isChemical = true;
                this._isRequired = $config.expecting === '!';
                this._isCollective = $config.expecting === '[]';
                
                if (this._isProp) {
                    const chemical$ = this._chemical as any;
                    if (chemical$[this._property.substring(1)] === $Chemical.$set)
                        this._isExplicitlyBound = true;
                    else
                        this._isImplicitlyBound = true;
                }
            }
        }
        
        const descriptor = Object.getOwnPropertyDescriptor(target, this._property);
        if (descriptor?.get && !descriptor.set) {
            this._isSettable = false;
            this._isMutable = true;
            this._symbolizer = symbolize;
        }
        
        const value = descriptor?.get ? undefined : target[this._property];
        if (value == null) return;
        
        if (value instanceof $Chemical) {
            this._isChemical = true;
            this._isValue = true;
            this._isMutable = false;
            this._symbolizer = (v) => v;
            if (!this._type) this._type = value.constructor as Type;
            return;
        }
        
        const valueType = typeof value;
        if (valueType === 'string' || valueType === 'number' || valueType === 'boolean') {
            if (!this._isValue && !this._isMutable) {
                this._isValue = true;
                this._symbolizer = (v) => v;
            }
            return;
        }
        
        if (valueType === 'object') {
            if (!this._isMutable) {
                this._isMutable = true;
                this._isValue = false;
                this._symbolizer = symbolize;
            }
        }
    }

    private checkType(value: any): void {
        if (!this._type || !this._isChemical || value == null) return;
        if (!(value instanceof this._type))
            throw new Error(\`\${this._property} must be an instance of \${this._type.name}\`);
    }

    private static nextBondId = 1;
    private static getNextBondId(chemical: any, property: string): string {
        const typeName = chemical.getType ? chemical.getType().name : chemical.constructor.name;
        return \`\${typeName}[\${$Bond.nextBondId++}].\${property}\`;
    }
}`}
        </CodeBox>
    </Chapter>
);
