import { Chapter, List, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ validation-tests..tsx v1 ]]</Title>
        <CodeBox
            language="typescript"
        >
            {`${''}// app/tests/child-binding/validation-tests.tsx
'use client'
import { $Chemical, List, $use, $check, Undefined } from '@/chemistry';
import React, { useState, useEffect } from 'react';

// ============================================
// TEST COMPONENTS
// ============================================

// Simple chemicals for testing
export class $Label extends $Chemical {
    $text = 'Label';
    $color?: string = '#333';
    
    view() {
        return <span style={{ color: this.$color }}>{this.$text}</span>;
    }
}

export class $Chapter extends $Chemical {
    $title = 'Chapter';
    $pageCount = 10;
    
    view() {
        return <div>{this.$title} ({this.$pageCount} pages)</div>;
    }
}

export class $Book extends $Chemical {
    $title = 'Book';
    chapters: $Chapter[] = [];
    
    $Book(...chapters: $Chapter[]) {
        $check(chapters, [$Chapter]);
        this.chapters = chapters;
    }
    
    view() {
        return <div>{this.$title} with {this.chapters.length} chapters</div>;
    }
}

// Simple functional component for testing
const SimpleCard: React.FC<{ title?: string }> = ({ title = 'Card' }) => {
    return <div style={{ padding: '10px', background: '#e0e0e0' }}>{title}</div>;
};

// ============================================
// COMPLEX VALIDATOR FOR TESTING
// ============================================

export class $ComplexValidator extends $Chemical {
    header!: $Label;
    count!: number;
    items: $Chapter[] = [];
    config?: Object;
    callback?: Function;
    matrix: number[][] = [];
    
    $ComplexValidator(
        header: $Label,
        count: number,
        items: $Chapter[],
        config: Object | undefined,
        callback: Function | undefined,
        matrix: number[][]
    ) {
        $check(header, $Label);
        $check(count, Number);
        $check(items, [$Chapter]);
        $check(config, Object, undefined);
        $check(callback, Function, undefined);
        $check(matrix, [[Number]]);
        
        this.header = header;
        this.count = count;
        this.items = items;
        this.config = config;
        this.callback = callback;
        this.matrix = matrix;
    }
    
    view() {
        return (
            <div style={{ padding: '10px', background: '#f0f0f0' }}>
                Valid ComplexValidator Instance
            </div>
        );
    }
}

// ============================================
// TEST RUNNER
// ============================================

interface TestCase {
    name: string;
    description: string;
    component: () => React.ReactElement;
}

class TestRunner {
    static runTest(testCase: TestCase): { passed: boolean; error?: string } {
        try {
            // Try to render the component
            const element = testCase.component();
            // If we get here without throwing, validation passed (shouldn't happen for error tests)
            return { passed: false, error: "Expected validation error but none was thrown" };
        } catch (e) {
            // We expect errors in these tests
            return { passed: true, error: (e as Error).message };
        }
    }
}

// ============================================
// TEST CASES
// ============================================

const Label = new $Label().Component;
const Chapter = new $Chapter().Component;
const Book = new $Book().Component;
const ComplexValidator = new $ComplexValidator().Component;

const validationTestCases: TestCase[] = [
    {
        name: "Wrong Chemical type",
        description: "Passing $Book where $Label expected",
        component: () => (
            <ComplexValidator>
                <Book />  {/* Wrong: should be Label */}
                <span>42</span>
                <List><Chapter /><Chapter /></List>
                <div>config</div>
                <SimpleCard />
                <List><List>1</List><List>2</List></List>
            </ComplexValidator>
        )
    },
    {
        name: "String instead of Number",
        description: "Passing string 'not a number' where number expected",
        component: () => (
            <ComplexValidator>
                <Label />
                <span>not a number</span>  {/* Wrong: should be number */}
                <List><Chapter /><Chapter /></List>
                <div>config</div>
                <Undefined />
                <List><List>1</List><List>2</List></List>
            </ComplexValidator>
        )
    },
    {
        name: "Mixed types in array",
        description: "Array contains $Label and $Book instead of all $Chapter",
        component: () => (
            <ComplexValidator>
                <Label />
                <span>42</span>
                <List>
                    <Chapter />
                    <Label />  {/* Wrong: should be Chapter */}
                    <Book />   {/* Wrong: should be Chapter */}
                </List>
                <Undefined />
                <Undefined />
                <List><List>1</List><List>2</List></List>
            </ComplexValidator>
        )
    },
    {
        name: "Non-object for Object parameter",
        description: "String passed where Object or undefined expected",
        component: () => (
            <ComplexValidator>
                <Label />
                <span>42</span>
                <List><Chapter /><Chapter /></List>
                <span>string not object</span>  {/* Wrong: should be object or undefined */}
                <Undefined />
                <List><List>1</List><List>2</List></List>
            </ComplexValidator>
        )
    },
    {
        name: "1D array instead of 2D",
        description: "Single-dimensional array where 2D array expected",
        component: () => (
            <ComplexValidator>
                <Label />
                <span>42</span>
                <List><Chapter /><Chapter /></List>
                <div>config</div>
                <Undefined />
                <List>1 2 3</List>  {/* Wrong: should be [[Number]] */}
            </ComplexValidator>
        )
    },
    {
        name: "Missing required parameter",
        description: "Matrix parameter (last required param) is missing",
        component: () => (
            <ComplexValidator>
                <Label />
                <span>42</span>
                <List><Chapter /><Chapter /></List>
                <Undefined />
                <Undefined />
                {/* Missing matrix parameter! */}
            </ComplexValidator>
        )
    },
    {
        name: "Extra parameters",
        description: "Too many arguments passed to constructor",
        component: () => (
            <ComplexValidator>
                <Label />
                <span>42</span>
                <List><Chapter /><Chapter /></List>
                <div>config</div>
                <SimpleCard />
                <List><List>1</List><List>2</List></List>
                <Label />  {/* Extra! */}
                <Book />   {/* Extra! */}
            </ComplexValidator>
        )
    },
    {
        name: "Null instead of undefined",
        description: "Null passed for optional parameter that accepts undefined",
        component: () => (
            <ComplexValidator>
                <Label />
                <span>42</span>
                <List><Chapter /><Chapter /></List>
                <span>null</span>  {/* Chemistry might interpret this differently */}
                <Undefined />
                <List><List>1</List><List>2</List></List>
            </ComplexValidator>
        )
    },
    {
        name: "Wrong function component",
        description: "Different function component than expected type",
        component: () => (
            <ComplexValidator>
                <Label />
                <span>42</span>
                <List><Chapter /><Chapter /></List>
                <div>config</div>
                <Label />  {/* Wrong: should be function component or undefined */}
                <List><List>1</List><List>2</List></List>
            </ComplexValidator>
        )
    },
    {
        name: "Empty array where non-empty expected",
        description: "Empty array for items parameter",
        component: () => (
            <ComplexValidator>
                <Label />
                <span>42</span>
                <List>{/* Empty! */}</List>
                <div>config</div>
                <Undefined />
                <List><List>1</List><List>2</List></List>
            </ComplexValidator>
        )
    }
];

// ============================================
// TEST DISPLAY COMPONENT
// ============================================

export class $ValidationTestDisplay extends $Chemical {
    results: { test: TestCase; passed: boolean; error?: string }[] = [];
    loading = true;
    
    componentDidMount() {
        // Run all tests and collect results
        setTimeout(() => {
            this.results = validationTestCases.map(testCase => ({
                test: testCase,
                ...TestRunner.runTest(testCase)
            }));
            this.loading = false;
        }, 100);
    }
    
    view() {
        if (this.loading) {
            return (
                <div style={{ padding: '40px', textAlign: 'center' }}>
                    <div>Running validation tests...</div>
                </div>
            );
        }
        
        return (
            <div style={{ padding: '40px', fontFamily: 'system-ui' }}>
                <h1>Validation Error Message Tests</h1>
                <p style={{ color: '#666', marginBottom: '30px' }}>
                    Testing $check validation with intentionally wrong arguments to verify error messages
                </p>
                
                {/* Expected signature display */}
                <div style={{ 
                    marginBottom: '30px', 
                    padding: '20px', 
                    background: '#e8f5e9',
                    borderRadius: '8px',
                    border: '1px solid #4caf50'
                }}>
                    <h3>Expected $ComplexValidator Signature:</h3>
                    <pre style={{ fontFamily: 'monospace', fontSize: '13px' }}>
{\`$ComplexValidator(
    header: $Label,
    count: Number,
    items: $Chapter[],
    config: Object | undefined,
    callback: Function | undefined,
    matrix: Number[][]
)\`}
                    </pre>
                </div>
                
                {/* Test results */}
                {this.results.map((result, i) => (
                    <div key={i} style={{ 
                        marginBottom: '25px', 
                        border: result.passed ? '2px solid #4caf50' : '2px solid #f44336',
                        borderRadius: '8px',
                        overflow: 'hidden'
                    }}>
                        {/* Test header */}
                        <div style={{ 
                            padding: '15px',
                            background: result.passed ? '#e8f5e9' : '#ffebee',
                            borderBottom: '1px solid #ddd'
                        }}>
                            <div style={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: '10px',
                                marginBottom: '5px'
                            }}>
                                <span style={{ 
                                    fontSize: '20px',
                                    color: result.passed ? '#4caf50' : '#f44336'
                                }}>
                                    {result.passed ? '✓' : '✗'}
                                </span>
                                <strong>{result.test.name}</strong>
                            </div>
                            <div style={{ color: '#666', fontSize: '14px', marginLeft: '30px' }}>
                                {result.test.description}
                            </div>
                        </div>
                        
                        {/* Error message */}
                        <div style={{ padding: '15px' }}>
                            <div style={{ marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
                                Error Message:
                            </div>
                            <pre style={{ 
                                background: '#f5f5f5',
                                padding: '15px',
                                borderRadius: '4px',
                                fontSize: '12px',
                                fontFamily: 'monospace',
                                whiteSpace: 'pre-wrap',
                                wordWrap: 'break-word',
                                margin: 0,
                                border: '1px solid #e0e0e0'
                            }}>
                                {result.error || 'No error message'}
                            </pre>
                        </div>
                    </div>
                ))}
                
                {/* Summary */}
                <div style={{ 
                    marginTop: '40px',
                    padding: '20px',
                    background: '#f0f8ff',
                    borderRadius: '8px',
                    border: '1px solid #2196f3'
                }}>
                    <h3>Summary</h3>
                    <p>
                        All {this.results.length} tests should show validation errors with clear messages 
                        indicating what was expected vs what was received.
                    </p>
                    <p>
                        Tests passed: {this.results.filter(r => r.passed).length}/{this.results.length}
                        {' '}(passed = error was correctly thrown)
                    </p>
                </div>
            </div>
        );
    }
}

// Export the test display component
const ValidationTestDisplay = new $ValidationTestDisplay().Component;

export default function ValidationTests() {
    return <ValidationTestDisplay />;
}`}
        </CodeBox>
    </Chapter>
);
