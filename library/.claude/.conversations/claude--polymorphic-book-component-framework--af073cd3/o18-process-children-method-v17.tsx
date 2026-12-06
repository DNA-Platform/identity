import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ Process Children Method v17 ]]</Title>
        <CodeBox
            language="typescript"
        >
            {`${''}type $Child = [child: any, dependency: $Dependency, template?: $Chemical];
type $ConstructorArgument = ($Child | $Child[])[];

private __processChildren(props: any): { props: any, args: $ConstructorArgument } {
    if (!props.children) return { props, args: [] };
    
    const children = React.Children.toArray(props.children);
    const newChildren: ReactNode[] = [];
    const args: $ConstructorArgument = [];
    
    for (const child of children) {
        if (Array.isArray(child)) {
            const arrayArgs = child.map(c => this.__processChild(c, newChildren));
            args.push(arrayArgs);
        } else {
            args.push(this.__processChild(child, newChildren));
        }
    }
    
    return { props: { ...props, children: newChildren }, args };
}

private __processChild(child: any, newChildren: ReactNode[], context: React.Context<$Molecule>): $Child {
    if (typeof child !== 'object' || !React.isValidElement(child)) {
        newChildren.push(child);
        return [child, null as any];
    }
    
    const type = child.type as any;
    const template = type?.template;
    
    if (!(template instanceof $Chemical)) {
        newChildren.push(child);
        return [child.props, null as any];
    }
    
    const cid = $Chemical.getNextCid();
    const dependency = new $Dependency(cid, this, this.molecule, 'parent', 'one');
    const newChild = React.cloneElement(child, {
        ...(child.props as Record<string, any>),
        [$Chemical.dependencyProp]: dependency
    });
    
    newChildren.push(newChild);
    return [template, dependency, template];
}`}
        </CodeBox>
    </Chapter>
);
