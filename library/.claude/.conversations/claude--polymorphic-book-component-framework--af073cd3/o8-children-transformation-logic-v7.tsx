import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ Children Transformation Logic v7 ]]</Title>
        <CodeBox
            language="typescript"
        >
            {`${''}// Children transformation logic for Chemistry framework

interface ChildAnalysis {
    props?: any;
    template?: $Chemical;
    primitive?: string | number | boolean;
    type: 'chemical' | 'primitive' | 'intrinsic';
}

interface ArrayChildAnalysis {
    elements: ChildAnalysis[];
    arrayIndex: number;
    type: 'array';
}

type ConstructorArgument = ChildAnalysis | ArrayChildAnalysis;

function transformChildren(
    parent: $Chemical, 
    children: ReactNode
): {
    newChildren: ReactNode;
    constructorArgs: ConstructorArgument[];
} {
    const childrenArray = React.Children.toArray(children);
    const newChildren: ReactNode[] = [];
    const constructorArgs: ConstructorArgument[] = [];
    
    // Group consecutive Chemical components of the same type into arrays
    let currentGroup: { type: any; elements: ReactNode[]; startIndex: number } | null = null;
    let arrayIndex = 0;
    
    for (let i = 0; i < childrenArray.length; i++) {
        const child = childrenArray[i];
        
        // Handle primitive types (string, number, boolean)
        if (typeof child === 'string' || typeof child === 'number' || typeof child === 'boolean') {
            flushCurrentGroup();
            const primitiveAnalysis: ChildAnalysis = {
                primitive: child,
                type: 'primitive'
            };
            constructorArgs.push(primitiveAnalysis);
            newChildren.push(child);
            continue;
        }
        
        if (!React.isValidElement(child)) {
            // Other non-element types (null, undefined, fragments) - skip
            flushCurrentGroup();
            continue;
        }
        
        const component = child.type as any;
        const isChemical = component?.template instanceof $Chemical;
        
        if (!isChemical) {
            // Intrinsic element (div, span, etc.) or regular React component
            flushCurrentGroup();
            const intrinsicAnalysis: ChildAnalysis = {
                props: child.props,
                type: 'intrinsic'
            };
            constructorArgs.push(intrinsicAnalysis);
            newChildren.push(child);
            continue;
        }
        
        // This is a Chemical component
        const template = component.template;
        
        // Check if we should group with previous elements
        if (currentGroup && currentGroup.type === component) {
            // Add to current group
            currentGroup.elements.push(child);
        } else {
            // Flush previous group if exists
            flushCurrentGroup();
            
            // Check if next elements are the same type (look ahead)
            const sameTypeCount = countConsecutiveSameType(childrenArray, i, component);
            
            if (sameTypeCount > 1) {
                // Start a new group for array
                currentGroup = {
                    type: component,
                    elements: [child],
                    startIndex: i
                };
            } else {
                // Single element
                const analysis = processSingleChild(child, template, parent);
                constructorArgs.push(analysis);
                newChildren.push(analysis.props.children || child);
            }
        }
    }
    
    // Flush any remaining group
    flushCurrentGroup();
    
    function flushCurrentGroup() {
        if (!currentGroup) return;
        
        const arrayAnalysis = processArrayGroup(currentGroup, parent, arrayIndex++);
        constructorArgs.push(arrayAnalysis);
        
        // Add transformed children to newChildren
        for (const element of arrayAnalysis.elements) {
            newChildren.push(element.props.children || currentGroup.elements[arrayAnalysis.elements.indexOf(element)]);
        }
        
        currentGroup = null;
    }
    
    return {
        newChildren: newChildren.length === 1 ? newChildren[0] : newChildren,
        constructorArgs
    };
}

function countConsecutiveSameType(children: ReactNode[], startIndex: number, targetType: any): number {
    let count = 0;
    for (let i = startIndex; i < children.length; i++) {
        const child = children[i];
        if (React.isValidElement(child) && child.type === targetType) {
            count++;
        } else {
            break;
        }
    }
    return count;
}

function processSingleChild(
    child: ReactElement, 
    template: $Chemical, 
    parent: $Chemical
): ChildAnalysis {
    const dependency = new $Dependency(
        template.cid,
        parent,
        parent.molecule.__createMolecule(template), // Need to expose this method
        'parent',
        'one'
    );
    
    const newProps = {
        ...child.props,
        [Chemical.dependencyProp]: dependency
    };
    
    return {
        props: newProps,
        template,
        type: 'chemical'
    };
}

function processArrayGroup(
    group: { type: any; elements: ReactNode[]; startIndex: number },
    parent: $Chemical,
    arrayIndex: number
): ArrayChildAnalysis {
    const template = group.type.template;
    const elements: ChildAnalysis[] = [];
    
    for (let i = 0; i < group.elements.length; i++) {
        const child = group.elements[i] as ReactElement;
        
        const dependency = new $Dependency(
            template.cid,
            parent,
            parent.molecule.__createMolecule(template),
            'parent',
            'many',
            i // Index within the array
        );
        
        const newProps = {
            ...child.props,
            [Chemical.dependencyProp]: dependency
        };
        
        elements.push({
            props: newProps,
            template,
            type: 'chemical'
        });
    }
    
    return {
        elements,
        arrayIndex,
        type: 'array'
    };
}

// Usage in the Component creation logic:
function __createComponent(): $Component<this> {
    // ... existing setup ...
    
    const Component: $Component<this> = props => {
        // Transform children before processing
        const { newChildren, constructorArgs } = transformChildren(chemical, props.children);
        
        // Update props with transformed children
        const transformedProps = {
            ...props,
            children: newChildren
        };
        
        // Now we have constructorArgs that can feed into the pseudo-constructor
        // Format: ChildAnalysis | ArrayChildAnalysis with proper type discrimination
        const pseudoConstructorArgs = constructorArgs.map(arg => {
            if (arg.type === 'array') {
                // Array group - return array of values
                return (arg as ArrayChildAnalysis).elements.map(element => {
                    switch (element.type) {
                        case 'chemical': return element.template;
                        case 'primitive': return element.primitive;
                        case 'intrinsic': return element.props;
                    }
                });
            } else {
                // Single element
                const singleArg = arg as ChildAnalysis;
                switch (singleArg.type) {
                    case 'chemical': return singleArg.template;
                    case 'primitive': return singleArg.primitive;
                    case 'intrinsic': return singleArg.props;
                }
            }
        });
        
        // Call the pseudo-constructor if it exists
        const constructorMethodName = chemical.getType().name;
        const pseudoConstructor = (chemical as any)[constructorMethodName];
        if (typeof pseudoConstructor === 'function') {
            pseudoConstructor.apply(chemical, pseudoConstructorArgs);
        }
        
        // Continue with normal component processing...
        chemical.__bindProps(transformedProps);
        
        let view = chemical.view();
        return view;
    };
    
    // Add template to component
    (Component as any).template = template;
    
    return Component;
}`}
        </CodeBox>
    </Chapter>
);
