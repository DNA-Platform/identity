import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ Symbolize and Literalize Functions v6 ]]</Title>
        <CodeBox
            language="typescript"
        >
            {`${''}export class $Represent {
    static symbolize(value: any, mode: 'safe' | 'fast' = 'safe'): string {
        return mode === 'fast' 
            ? JSON.stringify(value, $Represent.replacer)
            : $Represent.safe(value);
    }
    
    static literalize<T = any>(symbolization: string): T {
        const parsed = JSON.parse(symbolization);
        
        // Check for ref structure [unique, refs, constructor?]
        if (Array.isArray(parsed) && parsed.length >= 2 && typeof parsed[0] === 'string') {
            const [unique, refs, constructorName] = parsed;
            const resolved = new Map<string, any>();
            
            // Create shells (use prototype if constructor provided)
            for (const [key, val] of Object.entries(refs)) {
                if (Array.isArray(val)) {
                    resolved.set(key, []);
                } else if (typeof val === 'object' && val !== null) {
                    // Try to use constructor prototype if available
                    const proto = constructorName && (globalThis as any)[constructorName]?.prototype;
                    resolved.set(key, proto ? Object.create(proto) : {});
                } else {
                    resolved.set(key, val);
                }
            }
            
            // Fill shells
            for (const [key, val] of Object.entries(refs)) {
                const target = resolved.get(key)!;
                if (Array.isArray(val)) {
                    for (let i = 0; i < val.length; i++)
                        target[i] = $Represent.resolve(val[i], unique, resolved);
                } else if (typeof val === 'object' && val !== null) {
                    for (const k in val)
                        target[k] = $Represent.resolve(val[k], unique, resolved);
                }
            }
            
            // Return last ref (root)
            const keys = Object.keys(refs);
            return resolved.get(keys[keys.length - 1]);
        }
        
        return $Represent.processLiteral(parsed);
    }
    
    private static safe(value: any): string {
        const stack: any[] = [];
        const seen = new Map<any, string>();
        let unique: string | undefined;
        let refs: Record<string, any> | undefined;
        let counter = 0;
        let constructorName: string | undefined;
        
        const processed = process(value);
        
        // Return with constructor name if custom object
        return refs ? JSON.stringify(constructorName ? [unique, refs, constructorName] : [unique, refs]) 
                    : JSON.stringify(processed);
        
        function process(val: any): any {
            if (val === null || typeof val !== 'object') 
                return typeof val === 'function' ? undefined : val;
            
            // Chemical reference
            if (val instanceof $Chemical) 
                return \`\${val.__getType().name}[\${val[$cid]}]\`;
            
            if (val?.constructor?.name === 'Proxy') return '[Proxy]';
            
            // Check if seen (already has ref)
            const existing = seen.get(val);
            if (existing) return existing;
            
            // Check constructor for non-basic objects
            const ctor = val.constructor?.name;
            if (!refs && ctor && !$Represent.isBasicConstructor(ctor)) {
                unique = \`[\${Date.now()},\${Math.random()}]\`;
                refs = {};
                constructorName = ctor;
            }
            
            // Check if circular
            for (const obj of stack) {
                if (obj === val) {
                    // Init refs if needed
                    if (!refs) {
                        unique = \`[\${Date.now()},\${Math.random()}]\`;
                        refs = {};
                    }
                    const ref = \`\${unique}[\${counter++}]\`;
                    seen.set(val, ref);
                    refs[ref] = null; // Will be filled later
                    return ref;
                }
            }
            
            stack.push(val);
            
            let hasRefs = false;
            const result = Array.isArray(val) 
                ? val.map(v => {
                    const processed = process(v);
                    if (typeof processed === 'string' && unique && processed.startsWith(unique))
                        hasRefs = true;
                    return processed;
                  })
                : (() => {
                    const res: any = {};
                    for (const k in val) {
                        const processed = process(val[k]);
                        if (processed !== undefined) {
                            res[k] = processed;
                            if (typeof processed === 'string' && unique && processed.startsWith(unique))
                                hasRefs = true;
                        }
                    }
                    return res;
                  })();
            
            stack.pop();
            
            // Store ref if contains refs or has custom constructor
            if (refs && (hasRefs || constructorName)) {
                const ref = \`\${unique}[\${counter++}]\`;
                seen.set(val, ref);
                refs[ref] = result;
                return ref;
            }
            
            return result;
        }
    }
    
    private static basicConstructors = new Set(['Object', 'Array', 'Date', 'RegExp', 'Map', 'Set', 
                                                  'WeakMap', 'WeakSet', 'Error', 'Promise']);
    
    private static isBasicConstructor(name: string): boolean {
        return $Represent.basicConstructors.has(name);
    }
    
    private static iterate(val: any, fn: (item: any) => any): any {
        if (Array.isArray(val)) return val.map(fn);
        const res: any = {};
        for (const k in val) {
            const v = fn(val[k]);
            if (v !== undefined) res[k] = v;
        }
        return res;
    }
    
    private static containsRef(obj: any, unique: string): boolean {
        if (typeof obj === 'string' && obj.startsWith(unique)) return true;
        if (Array.isArray(obj)) return obj.some(v => $Represent.containsRef(v, unique));
        if (typeof obj === 'object' && obj !== null) {
            for (const k in obj) 
                if ($Represent.containsRef(obj[k], unique)) return true;
        }
        return false;
    }
    
    private static resolve(val: any, unique: string, resolved: Map<string, any>): any {
        return typeof val === 'string' && val.startsWith(unique) 
            ? resolved.get(val)
            : $Represent.processLiteral(val);
    }
    
    private static processLiteral(val: any): any {
        if (val === null || typeof val !== 'object') 
            return typeof val === 'string' ? $Represent.getChemical(val) : val;
        
        return $Represent.iterate(val, v => $Represent.processLiteral(v));
    }
    
    private static chemicalPattern = /^(\\w+)\\[(\\d+)\\]$/;
    
    private static getChemical(str: string): any {
        const match = str.match($Represent.chemicalPattern);
        if (!match) return str;
        const cid = parseInt(match[2]);
        return $chemicalRegistry.get(cid) || str;
    }
    
    private static replacer(key: string, val: any): any {
        if (key === '') return val;
        if (val instanceof $Chemical) return \`\${val.__getType().name}[\${val[$cid]}]\`;
        if (typeof val === 'function') return undefined;
        if (val?.constructor?.name === 'Proxy') return '[Proxy]\`;
        return val;
    }
}`}
        </CodeBox>
    </Chapter>
);
