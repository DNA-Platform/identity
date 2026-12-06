import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ $BondOrchestrator Class v4 ]]</Title>
        <CodeBox
            language="typescript"
        >
            {`${''}class $BondOrchestrator<T extends $Chemical> {
    private _chemical: T;
    private _bondConstructor?: Function;
    private _parameters: { rest: boolean }[] = [];
    private _lastProps?: any;
    private _lastProcessedChildren?: ReactNode;
    private _lastArgs?: any[];
    
    constructor(chemical: T) {
        this._chemical = chemical;
        const name = chemical.getType().name;
        this._bondConstructor = (chemical as any)[name];
        this.parseBondConstructor();
    }
    
    bond(props: any): any {
        // Cache to avoid reprocessing identical props
        if (props === this._lastProps) {
            return this._lastProps;
        }
        
        let children = props.children;
        let args: any[] = [];
        
        // Only process children if they changed or first time
        if (!this._lastProps || props.children !== this._lastProps.children) {
            [children, args] = this.process(props.children);
            this._lastProcessedChildren = children;
            this._lastArgs = args;
            
            // Constructor is called every time children change!
            // It's a schema for processing children, not one-time init
            if (this._bondConstructor) {
                this.validateArgs(args);
                
                const paramCount = this._parameters.filter(p => !p.rest).length;
                const hasRest = this._parameters.length > 0 && this._parameters[this._parameters.length - 1].rest;
                
                if (hasRest) {
                    const regular = args.slice(0, paramCount);
                    const rest = args.slice(paramCount);
                    this._bondConstructor.apply(this._chemical, [...regular, ...rest]);
                } else {
                    this._bondConstructor.apply(this._chemical, args);
                }
            }
        } else {
            // Reuse cached processed children
            children = this._lastProcessedChildren;
        }
        
        const augmentedProps = { ...props, children };
        this._chemical.__children = augmentedProps.children;
        
        // Always update props
        for (const key in augmentedProps) {
            if (typeof key === 'symbol' || key === 'children' || key === 'key' || key === 'ref') continue;
            (this._chemical as any)['

    render(): ReactNode | Promise<ReactNode> {
        let view = this._chemical.view();
        view = this.augmentView(view, this._chemical.Component);
        return view;
    }
    
    private parseBondConstructor() {
        if (!this._bondConstructor) return;
        
        const match = this._bondConstructor.toString().match(/\\(([^)]*)\\)/);
        if (!match) throw new Error(\`Cannot parse constructor for \${this._chemical.getType().name}\`);
        
        const paramString = match[1].trim();
        if (!paramString) return;
        
        this._parameters = paramString.split(',').map(p => p.trim()).map(p => ({ rest: p.startsWith('...') }));
    }
    
    private validateArgs(args: any[]) {
        if (!this._bondConstructor) return;
        
        const paramCount = this._parameters.filter(p => !p.rest).length;
        const hasRest = this._parameters.length > 0 && this._parameters[this._parameters.length - 1].rest;
        const expected = hasRest ? \`at least \${paramCount}\` : \`\${paramCount}\`;
        
        if ((hasRest && args.length < paramCount) || (!hasRest && args.length !== paramCount))
            throw new Error(\`\${this._chemical.getType().name} expects \${expected} arguments, got \${args.length}\`);
    }

    private process(children: ReactNode): [ReactNode, any[]] {
        const args: any[] = [];
        
        const augmented = React.Children.map(children, child => {
            if (!React.isValidElement(child)) {
                args.push(child);
                return child;
            }
            
            const [augmented, arg] = this.processElement(child as React.ReactElement<any>);
            if (arg !== undefined) args.push(arg);
            return augmented;
        });
        
        return [augmented, args];
    }
    
    private processElement(element: React.ReactElement<any>): [ReactNode, any] {
        if (element.props['data-chem-start']) 
            return [element, $chemicalRegistry.get(element.props['data-chem-start'])];
        
        if (element.props['data-chem-end']) 
            return [element, undefined];
        
        const type = element.type as any;
        
        if (type === $) return this.processArray(element);
        if (typeof type === 'string') return [element, element];
        
        return this.processComponent(element, type);
    }
    
    private processArray(element: React.ReactElement<any>): [ReactNode, any] {
        const [inner, innerArgs] = this.process(element.props.children);
        return [inner, innerArgs];
    }
    
    private processComponent(element: React.ReactElement<any>, type: any): [ReactNode, any] {
        if (typeof type === 'function' && !type.$template) type = $(type);
        
        if (!type?.$template || !(type.$template instanceof $Chemical)) 
            return [element, element];
        
        // Strong typing - we know this is a Component now
        const component: Component<$Chemical> = type;
        
        // Check if this entire subtree has already been bound
        if (element.props['data-chem-bound-tree']) {
            const chemical = component.$chemical;
            this.bondChemical(chemical, element.props);
            return [element, chemical];
        }
        
        if (!component.$bound) {
            const bound = component.$bind(this._chemical);
            const chemical = bound.$chemical;
            const newProps = chemical.__bondOrchestrator.bond(element.props);
            
            return [
                React.createElement(bound, {
                    ...element.props,
                    key: element.key,
                    children: newProps.children,
                    'data-chem-bound-tree': true
                }),
                chemical
            ];
        }
        
        const chemical = component.$chemical;
        if (!element.props.children) {
            this.bondChemical(chemical, element.props);
            return [
                React.cloneElement(element, {
                    ...element.props,
                    'data-chem-bound-tree': true
                }),
                chemical
            ];
        }
        
        const [augmentedChildren] = this.process(element.props.children);
        this.bondChemical(chemical, {...element.props, children: augmentedChildren});
        
        if (augmentedChildren === element.props.children) {
            // Children unchanged - mark whole subtree as bound
            return [
                React.cloneElement(element, {
                    ...element.props,
                    'data-chem-bound-tree': true,
                    children: augmentedChildren
                }),
                chemical
            ];
        }
        
        return [
            React.cloneElement(element, {...element.props, children: augmentedChildren}),
            chemical
        ];
    }
    
    private bondChemical(chemical: $Chemical, props: any) {
        chemical.__children = props.children;
        for (const key in props) {
            if (typeof key === 'symbol' || key === 'children' || key === 'key' || key === 'ref') continue;
            (chemical as any)['$' + key] = props[key];
        }
        chemical.formula.refresh();
    }

    private augmentView(view: ReactNode | Promise<ReactNode>, component: $Component<T>): ReactNode | Promise<ReactNode> {
        if (view instanceof Promise) {
            view = view.then(view => this.augmentView(view, component));
            (view as any).$Component = component;
            return view;
        }
        return [this.createMark('start'), view, this.createMark('end')];
    }

    private createMark(position: 'start' | 'end'): React.ReactElement {
        const isStart = position === 'start';
        return React.createElement('span', {
            key: \`chem-\${position}-\${this._chemical.cid}\`,
            [\`data-chem-\${position}\`]: this._chemical.cid,
            ...(isStart && { 'data-chem-type': this._chemical.getType().name }),
            style: { display: 'none' },
            ref: (el: HTMLElement | null) => {
                if (!el?.parentNode) return;
                const text = isStart ? 
                    \`chem-start:\${this._chemical.cid}:\${this._chemical.getType().name}\` : 
                    \`chem-end:\${this._chemical.cid}\`;
                el.parentNode.replaceChild(document.createComment(text), el);
            }
        });
    }
} + key] = augmentedProps[key];
        }
        
        this._chemical.formula.refresh();
        this._lastProps = augmentedProps;
        return augmentedProps;
    }

    render(): ReactNode | Promise<ReactNode> {
        let view = this._chemical.view();
        view = this.augmentView(view, this._chemical.Component);
        return view;
    }
    
    private parseBondConstructor() {
        if (!this._bondConstructor) return;
        
        const match = this._bondConstructor.toString().match(/\\(([^)]*)\\)/);
        if (!match) throw new Error(\`Cannot parse constructor for \${this._chemical.getType().name}\`);
        
        const paramString = match[1].trim();
        if (!paramString) return;
        
        this._parameters = paramString.split(',').map(p => p.trim()).map(p => ({ rest: p.startsWith('...') }));
    }
    
    private validateArgs(args: any[]) {
        if (!this._bondConstructor) return;
        
        const paramCount = this._parameters.filter(p => !p.rest).length;
        const hasRest = this._parameters.length > 0 && this._parameters[this._parameters.length - 1].rest;
        const expected = hasRest ? \`at least \${paramCount}\` : \`\${paramCount}\`;
        
        if ((hasRest && args.length < paramCount) || (!hasRest && args.length !== paramCount))
            throw new Error(\`\${this._chemical.getType().name} expects \${expected} arguments, got \${args.length}\`);
    }

    private process(children: ReactNode): [ReactNode, any[]] {
        const args: any[] = [];
        
        const augmented = React.Children.map(children, child => {
            if (!React.isValidElement(child)) {
                args.push(child);
                return child;
            }
            
            const [augmented, arg] = this.processElement(child as React.ReactElement<any>);
            if (arg !== undefined) args.push(arg);
            return augmented;
        });
        
        return [augmented, args];
    }
    
    private processElement(element: React.ReactElement<any>): [ReactNode, any] {
        if (element.props['data-chem-start']) 
            return [element, $chemicalRegistry.get(element.props['data-chem-start'])];
        
        if (element.props['data-chem-end']) 
            return [element, undefined];
        
        const type = element.type as any;
        
        if (type === $) return this.processArray(element);
        if (typeof type === 'string') return [element, element];
        
        return this.processComponent(element, type);
    }
    
    private processArray(element: React.ReactElement<any>): [ReactNode, any] {
        const [inner, innerArgs] = this.process(element.props.children);
        return [inner, innerArgs];
    }
    
    private processComponent(element: React.ReactElement<any>, type: any): [ReactNode, any] {
        if (typeof type === 'function' && !type.$template) type = $(type);
        
        if (!type?.$template || !(type.$template instanceof $Chemical)) 
            return [element, element];
        
        // Strong typing - we know this is a Component now
        const component: Component<$Chemical> = type;
        
        // Check if this entire subtree has already been bound
        if (element.props['data-chem-bound-tree']) {
            const chemical = component.$chemical;
            this.bondChemical(chemical, element.props);
            return [element, chemical];
        }
        
        if (!component.$bound) {
            const bound = component.$bind(this._chemical);
            const chemical = bound.$chemical;
            const newProps = chemical.__bondOrchestrator.bond(element.props);
            
            return [
                React.createElement(bound, {
                    ...element.props,
                    key: element.key,
                    children: newProps.children,
                    'data-chem-bound-tree': true
                }),
                chemical
            ];
        }
        
        const chemical = component.$chemical;
        if (!element.props.children) {
            this.bondChemical(chemical, element.props);
            return [
                React.cloneElement(element, {
                    ...element.props,
                    'data-chem-bound-tree': true
                }),
                chemical
            ];
        }
        
        const [augmentedChildren] = this.process(element.props.children);
        this.bondChemical(chemical, {...element.props, children: augmentedChildren});
        
        if (augmentedChildren === element.props.children) {
            // Children unchanged - mark whole subtree as bound
            return [
                React.cloneElement(element, {
                    ...element.props,
                    'data-chem-bound-tree': true,
                    children: augmentedChildren
                }),
                chemical
            ];
        }
        
        return [
            React.cloneElement(element, {...element.props, children: augmentedChildren}),
            chemical
        ];
    }
    
    private bondChemical(chemical: $Chemical, props: any) {
        chemical.__children = props.children;
        for (const key in props) {
            if (typeof key === 'symbol' || key === 'children' || key === 'key' || key === 'ref') continue;
            (chemical as any)['$' + key] = props[key];
        }
        chemical.formula.refresh();
    }

    private augmentView(view: ReactNode | Promise<ReactNode>, component: $Component<T>): ReactNode | Promise<ReactNode> {
        if (view instanceof Promise) {
            view = view.then(view => this.augmentView(view, component));
            (view as any).$Component = component;
            return view;
        }
        return [this.createMark('start'), view, this.createMark('end')];
    }

    private createMark(position: 'start' | 'end'): React.ReactElement {
        const isStart = position === 'start';
        return React.createElement('span', {
            key: \`chem-\${position}-\${this._chemical.cid}\`,
            [\`data-chem-\${position}\`]: this._chemical.cid,
            ...(isStart && { 'data-chem-type': this._chemical.getType().name }),
            style: { display: 'none' },
            ref: (el: HTMLElement | null) => {
                if (!el?.parentNode) return;
                const text = isStart ? 
                    \`chem-start:\${this._chemical.cid}:\${this._chemical.getType().name}\` : 
                    \`chem-end:\${this._chemical.cid}\`;
                el.parentNode.replaceChild(document.createComment(text), el);
            }
        });
    }
}`}
        </CodeBox>
    </Chapter>
);
