import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ Complete Chemistry Framework v1 ]]</Title>
        <CodeBox
            language="typescript"
        >
            {`${''}"use client"
import React, { ReactNode, ReactElement, useState, useRef, useEffect } from 'react';
import stringify from 'fast-safe-stringify';

// Symbols for internal tracking
const reactivated = Symbol('reactivated');
const backingFields = Symbol('backingFields');
const originalValues = Symbol('originalValues');
const deactivated = Symbol('deactivated');
const comparerSymbol = Symbol('comparer');
const updateSymbol = Symbol('update');

// Global registry for Chemical instances by key
const chemicalRegistry = new Map<string, $Chemical>();

type Properties<T> = {
    [K in keyof T as K extends \`$\${infer Rest}\` ? Rest : never]: T[K]
} & {
    children?: ReactNode;
};

/**
 * Base class for Chemical components
 */
export class $Chemical {
    @inert()
    private childPositionCounts?: Map<any, number>;

    @inert()
    private _isSetup: boolean = false;

    @inert()
    private _id: string = '';

    @inert()
    private get _prototype(): $Chemical {
        const constructor = this.constructor as typeof $Chemical;
        return constructor.chemicalPrototype;
    }

    // Public inert properties
    @inert()
    public Component!: React.FC<Properties<this>>;

    @inert()
    public parent?: $Chemical;

    @inert()
    public children?: ReactNode;

    @inert()
    public elements?: ReactNode;

    // Constructor
    constructor() {
        this._id = $Chemical._getNextId();
        const constructor: any = this.constructor as typeof $Chemical;
        if (!constructor.chemicalPrototype) {
            constructor.chemicalPrototype = this;
            this.Component = this.createComponent();
        } else {
            this.Component = constructor.chemicalPrototype.Component;
        }
    }

    // Public method - subclasses override this to control rendering
    view(): ReactNode {
        // Default implementation - subclasses should override
        return this.children;
    }

    /**
     * Creates a React component that preserves Chemical instances across re-renders
     * by caching them in a global registry keyed by React's key prop
     */
    private createComponent(): React.FC<Properties<this>> {
        const ChemicalComponent: React.FC<Properties<this>> = (props: any) => {
            // Generate a stable key for this component instance
            const componentKey = props.key || \`\${this.constructor.name}-\${this._id}\`;
            
            // Look up or create instance based on key
            let instance = chemicalRegistry.get(componentKey);
            if (!instance) {
                instance = this.createInstance();
                instance._id = componentKey;
                chemicalRegistry.set(componentKey, instance);
            }
            
            // Set up this component's update function
            const [, update] = useState({});
            (instance as any)[updateSymbol] = () => update({});
            
            // Clean up on unmount
            useEffect(() => {
                return () => {
                    chemicalRegistry.delete(componentKey);
                    (instance as any)[updateSymbol] = undefined;
                };
            }, [componentKey]);

            // Apply props and setup
            if (!instance._isSetup) {
                instance._isSetup = true;
                $Chemical.applyProps(instance, props);
                this.setupReactivity(instance);
            } else {
                $Chemical.applyProps(instance, props);
            }

            // Handle parent binding
            $Chemical.handleParentBinding(instance, props);

            // Handle children
            if (props.children) {
                const modifiedChildren = $Chemical.modifyChildren(instance, props.children);
                instance.children = modifiedChildren;
                
                // Store original children for @child binding
                instance.elements = React.Children.toArray(props.children);
            }

            // Run catalyst methods
            $Chemical.runCatalystMethods(instance);

            return instance.view() as ReactElement;
        };

        (ChemicalComponent as any).isChemical = true;
        return ChemicalComponent;
    }

    private createInstance(): $Chemical {
        const prototype = this._prototype || this;
        const instance = Object.create(prototype);
        instance._isSetup = false;
        instance.childPositionCounts = new Map();

        // Copy bindable properties from prototype
        const bindings = getBindings(this);
        for (const binding of bindings) {
            if (binding.property !== 'children') {
                const self = this as any;
                const protoValue = self[binding.property];

                if (protoValue !== undefined) {
                    if (Array.isArray(protoValue)) {
                        instance[binding.property] = [];
                    } else if (!binding.optional) {
                        instance[binding.property] = createPlaceholderChemical(binding.class);
                    }
                }
            }
        }

        return instance;
    }

    private setupReactivity(instance: $Chemical): void {
        // Make the instance reactive
        reactivate(instance, instance);
    }

    private static _nextId = 1;
    private static chemicalPrototype: $Chemical;
    private static _getNextId(): string { 
        return \`chemical-\${this._nextId++}\`; 
    }

    private static applyProps(instance: $Chemical, props: any): void {
        if (!props) return;

        for (const key in props) {
            if (props.hasOwnProperty(key) &&
                key !== 'children' &&
                key !== '__parentInstance' &&
                key !== 'key') {
                this.setProp(instance, key, props[key]);
            }
        }
    }

    private static setProp(instance: $Chemical, key: string, value: any): void {
        const componentKey = '$' + String(key);
        const transformers = instance.constructor.prototype.transformers;

        if (transformers?.has(componentKey)) {
            const transformer = transformers.get(componentKey);
            (instance as any)[componentKey] = transformer(value);
        } else {
            (instance as any)[componentKey] = value;
        }
    }

    private static handleParentBinding(instance: $Chemical, props: any): void {
        if (!props.__parentInstance) {
            return;
        }

        instance.parent = props.__parentInstance;
        if (instance.parent) {
            this.applyBinding(instance, instance.parent);
        }
    }

    private static applyBinding(child: $Chemical, parent: $Chemical): void {
        const bindings = getBindings(parent);

        if (!parent.childPositionCounts) {
            parent.childPositionCounts = new Map();
        }

        for (const binding of bindings) {
            if (binding.property === 'children') continue;

            if (this.matchesBinding(child, parent, binding)) {
                this.bindChild(child, parent, binding);
                break;
            }
        }
    }

    private static matchesBinding(child: $Chemical, parent: $Chemical, binding: any): boolean {
        if (!binding.class || !(child instanceof binding.class)) return false;

        if (binding.position !== undefined) {
            const count = parent.childPositionCounts!.get(binding.class) || 0;
            if (binding.position !== count) {
                parent.childPositionCounts!.set(binding.class!, count + 1);
                return false;
            }
            parent.childPositionCounts!.set(binding.class!, count + 1);
        }

        if (binding.where && !binding.where(child)) return false;

        return true;
    }

    private static bindChild(child: $Chemical, parent: $Chemical, binding: any): void {
        // Initialize property if undefined
        if ((parent as any)[binding.property] === undefined) {
            const defaultValue = Array.isArray(binding.default) ? [] : 
                                binding.optional ? undefined : 
                                createPlaceholderChemical(binding.class);
            (parent as any)[binding.property] = defaultValue;
        }

        // Get the current value
        const currentValue = (parent as any)[binding.property];

        // Handle array properties
        if (Array.isArray(currentValue)) {
            // Replace placeholder if it exists at index 0
            if (currentValue.length > 0 && currentValue[0]._isPlaceholder) {
                currentValue[0] = child;
            } else {
                currentValue.push(child);
            }

            // Trigger update through setter
            (parent as any)[binding.property] = [...currentValue];

        } else {
            // Handle single property
            if (!currentValue || currentValue._isPlaceholder) {
                (parent as any)[binding.property] = child;
            }
        }

        // Trigger update
        const update: Function = (parent as any)[updateSymbol];
        if (update) {
            update();
        }
    }

    private static runCatalystMethods(instance: $Chemical): void {
        const methods = instance.constructor.prototype.catalystMethods;
        if (!methods) return;

        for (const methodName of methods) {
            if (typeof (instance as any)[methodName] === 'function') {
                (instance as any)[methodName]();
            }
        }
    }

    private static modifyChildren(instance: $Chemical, children: ReactNode): ReactNode {
        const childrenArray = React.Children.toArray(children);

        return childrenArray.map((child, index) => {
            if (React.isValidElement(child) && (child.type as any).isChemical) {
                return React.cloneElement(child as any, {
                    ...(child.props as any),
                    __parentInstance: instance,
                    key: child.key || \`child-\${index}\`
                });
            }
            return child;
        });
    }
}

/**
 * Decorator to mark a field as inert (non-reactive)
 */
export function inert() {
    return function (target: any, propertyKey: string) {
        if (!target[deactivated as any]) {
            target[deactivated as any] = new Set<string>();
        }
        target[deactivated as any].add(propertyKey);
    };
}

/**
 * Decorator to specify a custom equality comparison for a field
 */
export function equate(comparer: (a: any, b: any) => boolean) {
    return function (target: any, propertyKey: string) {
        if (!target[comparerSymbol as any]) {
            target[comparerSymbol as any] = new Map<string, (a: any, b: any) => boolean>();
        }
        target[comparerSymbol as any].set(propertyKey, comparer);
    };
}

/**
 * Decorator for properties that should use deep equality comparison
 */
export function dynamic() {
    return function (target: any, propertyKey: string) {
        if (!target[comparerSymbol as any]) {
            target[comparerSymbol as any] = new Map<string, (a: any, b: any) => boolean>();
        }
        target[comparerSymbol as any].set(propertyKey, (a: any, b: any) => {
            try {
                return stringify(a) === stringify(b);
            } catch (e) {
                return a === b;
            }
        });
    };
}

/**
 * Decorator for methods that should run after component rendering
 */
export function entail() {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        if (!target.catalystMethods) {
            target.catalystMethods = new Set<string>();
        }
        target.catalystMethods.add(propertyKey);
        return descriptor;
    };
}

/**
 * Decorator for properties that should run the value through a transformation function
 */
export function transform(transformer: (value: any) => any) {
    return function (target: any, propertyKey: string) {
        if (!target.transformers) {
            target.transformers = new Map<string, (value: any) => any>();
        }
        target.transformers.set(propertyKey, transformer);
    };
}

/**
 * Interface for binding decorators
 */
interface Binding {
    class?: typeof $Chemical;
    optional?: boolean;
    position?: number;
    where?: (instance: any) => boolean;
    property: string;
    default?: any;
}

/**
 * Decorator for binding a child to a property
 */
export function child(ChildClass: any) {
    return function (target: any, propertyKey: string) {
        const constructor = target.constructor as any;
        if (!constructor.__bindingsMap) {
            constructor.__bindingsMap = new Map<string, Binding>();
        }

        let binding = constructor.__bindingsMap.get(propertyKey);
        if (!binding) {
            binding = { property: propertyKey };
            constructor.__bindingsMap.set(propertyKey, binding);
        }

        if (!constructor.__chemicalProperties) {
            constructor.__chemicalProperties = new Set<string>();
        }
        constructor.__chemicalProperties.add(propertyKey);

        binding.class = ChildClass;
        if (binding.optional === undefined) {
            binding.optional = false;
        }

        // Initialize property with placeholder or array
        const descriptor = Object.getOwnPropertyDescriptor(target, propertyKey);
        const isArray = descriptor?.value instanceof Array;
        
        if (!target.hasOwnProperty(propertyKey)) {
            target[propertyKey] = isArray ? [] : 
                                 !binding.optional ? createPlaceholderChemical(ChildClass) : 
                                 undefined;
        }
        
        dynamic()(target, propertyKey);
    };
}

/**
 * Decorator for optional child property binding
 */
export function optional() {
    return function (target: any, propertyKey: string) {
        const constructor = target.constructor as any;
        if (!constructor.__bindingsMap) constructor.__bindingsMap = new Map<string, Binding>();

        let binding = constructor.__bindingsMap.get(propertyKey);
        if (!binding) {
            binding = { property: propertyKey };
            constructor.__bindingsMap.set(propertyKey, binding);
        }

        binding.optional = true;
        if (target[propertyKey]) {
            target[propertyKey] = undefined;
        }
    };
}

/**
 * Decorator for conditional child property binding
 */
export function where(predicate: (instance: $Chemical) => boolean) {
    return function (target: any, propertyKey: string) {
        const constructor = target.constructor as any;
        if (!constructor.__bindingsMap) constructor.__bindingsMap = new Map<string, Binding>();

        let binding = constructor.__bindingsMap.get(propertyKey);
        if (!binding) {
            binding = { property: propertyKey };
            constructor.__bindingsMap.set(propertyKey, binding);
        }

        binding.where = predicate;
        binding.optional = true;
        if (target[propertyKey]) {
            target[propertyKey] = undefined;
        }
    };
}

/**
 * Decorator for positional child property binding
 */
export function position(n: number) {
    return function (target: any, propertyKey: string) {
        const constructor = target.constructor as any;
        if (!constructor.__bindingsMap) constructor.__bindingsMap = new Map<string, Binding>();

        let binding = constructor.__bindingsMap.get(propertyKey);
        if (!binding) {
            binding = { property: propertyKey };
            constructor.__bindingsMap.set(propertyKey, binding);
        }

        binding.position = n - 1;  // 0-based
    };
}

// Convenience child binding decorators for different positions
export const first = position(1);
export const second = position(2);
export const third = position(3);
export const fourth = position(4);
export const fifth = position(5);

/**
 * Get merged bindings for a Chemical instance
 */
function getBindings(instance: $Chemical): any[] {
    const constructor = instance.constructor as any;

    if (constructor._mergedBindings) {
        return constructor._mergedBindings;
    }

    const mergedMap = new Map<string, any>();

    let proto = constructor;
    while (proto && proto !== $Chemical) {
        if (proto.__bindingsMap) {
            proto.__bindingsMap.forEach((binding: any, key: string) => {
                if (!mergedMap.has(key)) {
                    mergedMap.set(key, { ...binding, property: key });
                }
            });
        }
        proto = Object.getPrototypeOf(proto);
    }

    const bindings: any[] = [];
    mergedMap.forEach(binding => {
        if (binding.class) {
            bindings.push(binding);
        }
    });

    bindings.sort((a, b) => {
        if (a.position !== undefined && b.position === undefined) return -1;
        if (b.position !== undefined && a.position === undefined) return 1;
        if (a.position !== undefined && b.position !== undefined) {
            return a.position - b.position;
        }
        return 0;
    });

    constructor._mergedBindings = bindings;
    return bindings;
}

/**
 * Reactivates an object, making its properties reactive
 */
function reactivate<T extends object>(instance: T, owner?: $Chemical): T {
    if ((instance as any)[reactivated]) return instance;
    
    (instance as any)[reactivated] = true;

    const triggerUpdate = () => {
        const update = owner ? (owner as any)[updateSymbol] :
                      instance instanceof $Chemical ? (instance as any)[updateSymbol] :
                      undefined;

        if (update) {
            update();
        }
    };

    decorate(instance, {
        after: (className, memberName, memberType, method, args, result) => {
            if (memberType === 'field') {
                triggerUpdate();
            }
            return result;
        }
    });

    return instance;
}

/**
 * Creates a placeholder Chemical that won't crash when accessed
 */
function createPlaceholderChemical(ChildClass: any, isOptional: boolean = false): any {
    if (isOptional || !ChildClass) return undefined;
    
    try {
        const placeholder = new ChildClass();
        placeholder._isPlaceholder = true;
        placeholder._optional = isOptional;
        return placeholder;
    } catch (e) {
        // If we can't create an instance, return a stub
        return {
            _isPlaceholder: true,
            _optional: isOptional,
            view: () => null
        };
    }
}

// Type definitions for decorator configuration
type MemberType = 'method' | 'property' | 'field';
type DecoratorConfig = {
    before?: (
        className: string,
        memberName: string,
        memberType: MemberType,
        method: Function,
        args: any[]
    ) => [Function, any[]] | undefined;
    after?: (
        className: string,
        memberName: string,
        memberType: MemberType,
        method: Function,
        args: any[],
        result: any
    ) => any | undefined;
    error?: (
        className: string,
        memberName: string,
        memberType: MemberType,
        method: Function,
        args: any[],
        error: any
    ) => any | undefined;
};

/**
 * Decorates an object's methods and properties with interceptors
 */
function decorate<T extends object>(instance: T, config: DecoratorConfig): T {
    if ((instance as any)[reactivated]) {
        return instance;
    }

    const className: string = instance?.constructor?.name ?? "<UNKNOWN>";

    if (!(instance as any)[backingFields]) {
        (instance as any)[backingFields] = {};
    }
    if (!(instance as any)[originalValues]) {
        (instance as any)[originalValues] = {};
    }

    decorateProperties(instance, className, config);

    (instance as any)[reactivated] = true;

    return instance;
}

/**
 * Decorates properties of an object with interceptors
 */
function decorateProperties(instance: any, className: string, config: DecoratorConfig): void {
    const properties = getAllProperties(instance);

    if (!instance[backingFields]) {
        instance[backingFields] = {};
    }

    for (const key of properties) {
        const value = instance[key];

        if (!isReactiveProperty(instance, key, value)) {
            continue;
        }

        const ownDescriptor = Object.getOwnPropertyDescriptor(instance, key);
        if (ownDescriptor && (ownDescriptor.get || ownDescriptor.set)) {
            continue;
        }

        const protoDescriptor = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(instance), key);
        if (protoDescriptor && (protoDescriptor.get || protoDescriptor.set)) {
            decorateAccessorProperty(instance, key, protoDescriptor, className, config);
            continue;
        }

        instance[backingFields][key] = value;

        const constructor = instance.constructor as any;
        const isChemicalProperty = constructor.__chemicalProperties?.has(key);

        let shouldUseDynamic: boolean;
        if (isChemicalProperty) {
            shouldUseDynamic = true;
        } else if (value === undefined) {
            shouldUseDynamic = true;
        } else {
            shouldUseDynamic = shouldUseDynamicChecking(value);
        }

        Object.defineProperty(instance, key, {
            get: createReactiveGetter(key, className, shouldUseDynamic, config),
            set: createReactiveSetter(key, className, shouldUseDynamic, config),
            enumerable: true,
            configurable: true
        });
    }
}

/**
 * Creates a reactive getter for a property
 */
function createReactiveGetter(key: string, className: string, shouldUseDynamic: boolean, config: DecoratorConfig) {
    return function (this: any) {
        const value = this[backingFields][key];

        if (config.after) {
            const afterResult = config.after(className, key, 'property', () => { }, [], value);
            return afterResult ?? value;
        }

        return value;
    };
}

/**
 * Creates a reactive setter for a property
 */
function createReactiveSetter(key: string, className: string, shouldUseDynamic: boolean, config: DecoratorConfig) {
    return function (this: any, newValue: any) {
        const oldValue = this[backingFields][key];

        if (oldValue === newValue) {
            return;
        }

        const proto = Object.getPrototypeOf(this);
        const hasCustomComparer = proto?.[comparerSymbol as any]?.has(key);

        if (hasCustomComparer) {
            const customComparer = proto[comparerSymbol as any].get(key);
            if (customComparer(oldValue, newValue)) {
                return;
            }
        } else if (shouldUseDynamic) {
            if (oldValue !== undefined && newValue !== undefined) {
                try {
                    if (represent(oldValue) === represent(newValue)) {
                        return;
                    }
                } catch (e) {
                    // Continue with update if comparison fails
                }
            }
        }

        let valueToSet = newValue;

        if (config.before) {
            const beforeResult = config.before(className, key, 'field', () => { }, [newValue]);
            if (beforeResult?.[1]) {
                valueToSet = beforeResult[1][0];
            }
        }

        this[backingFields][key] = valueToSet;

        if (config.after) {
            config.after(className, key, 'field', () => { }, [valueToSet], undefined);
        }
    };
}

/**
 * Decorates an accessor property (getter/setter)
 */
function decorateAccessorProperty(
    instance: any,
    key: string,
    descriptor: PropertyDescriptor,
    className: string,
    config: DecoratorConfig
): void {
    const originalGet = descriptor.get;
    const originalSet = descriptor.set;

    Object.defineProperty(instance, key, {
        get: function () {
            const value = originalGet?.call(this);

            if (config.after) {
                const afterResult = config.after(className, key, 'property', () => { }, [], value);
                return afterResult ?? value;
            }

            return value;
        },
        set: function (newValue) {
            if (!originalSet) return;

            const oldValue = originalGet?.call(this);

            if (oldValue === newValue) {
                return;
            }

            const proto = Object.getPrototypeOf(this);
            const hasCustomComparer = proto &&
                proto[comparerSymbol as any] &&
                proto[comparerSymbol as any].has(key);

            if (hasCustomComparer) {
                const customComparer = proto[comparerSymbol as any].get(key);
                if (customComparer(oldValue, newValue)) {
                    return;
                }
            }

            originalSet.call(this, newValue);

            if (config.after) {
                config.after(className, key, 'field', () => { }, [newValue], undefined);
            }
        },
        enumerable: descriptor.enumerable,
        configurable: descriptor.configurable
    });
}

/**
 * Determines if a value should use dynamic dirty-checking
 */
function shouldUseDynamicChecking(value: any): boolean {
    if (value === undefined) {
        return false;
    }

    const isChemicalProperty = value instanceof $Chemical ||
        (Array.isArray(value) && value.length > 0 && value[0] instanceof $Chemical);

    return !isChemicalProperty && (Array.isArray(value) ||
        (typeof value === 'object' && value !== null && !(value instanceof Date)));
}

/**
 * Creates a string representation for comparison
 */
function represent(value: any): string {
    return stringify(value, function (this: any, key: string, val: any): any {
        if (key === '') return val;

        if (this && this instanceof $Chemical) {
            if (!isReactiveProperty(this, key, val)) {
                return undefined;
            }
        }

        if (val instanceof $Chemical) {
            const simplified: Record<string, any> = { _chemical: val.constructor.name };
            for (const prop in val) {
                if (prop.startsWith('$') && typeof (val as any)[prop] !== 'function') {
                    simplified[prop] = (val as any)[prop];
                }
            }
            return simplified;
        }

        if (typeof val === 'function') {
            return undefined;
        }

        if (val && typeof val === 'object') {
            try {
                if (val.constructor?.name === 'Proxy') {
                    return '[NextProxy]';
                }
            } catch {
                return '[Inaccessible]';
            }
        }

        return val;
    });
}

/**
 * Determines if a property should be reactive (tracked for changes)
 */
function isReactiveProperty(instance: any, key: string, value: any): boolean {
    if (key === String(reactivated) ||
        key === String(deactivated) ||
        key === String(backingFields) ||
        key === String(originalValues) ||
        key === String(comparerSymbol) ||
        key === String(updateSymbol)) {
        return false;
    }

    if (key === 'constructor' ||
        key === 'state' ||
        key === 'props' ||
        key === 'Component' ||
        key === 'parent' ||
        key === 'children' ||
        key === 'elements' ||
        key === '__parentInstance' ||
        key === '_isSetup' ||
        key === '_id' ||
        key === '_prototype' ||
        key === 'childPositionCounts' ||
        key === '_isPlaceholder' ||
        key === '_optional') {
        return false;
    }

    if (typeof value === 'function') {
        return false;
    }

    if ($Chemical.prototype.hasOwnProperty(key)) {
        return false;
    }

    const proto = Object.getPrototypeOf(instance);
    if (proto && proto[deactivated as any]?.has(key)) {
        return false;
    }

    return true;
}

/**
 * Gets all properties from an object
 */
function getAllProperties(obj: any): string[] {
    const properties = new Set<string>();

    Object.getOwnPropertyNames(obj).forEach(prop => {
        properties.add(prop);
    });

    let proto = Object.getPrototypeOf(obj);
    while (proto && proto !== Object.prototype) {
        Object.getOwnPropertyNames(proto).forEach(prop => {
            if (!prop.startsWith('_') && prop !== 'constructor') {
                properties.add(prop);
            }
        });
        proto = Object.getPrototypeOf(proto);
    }

    return Array.from(properties);
}`}
        </CodeBox>
    </Chapter>
);
