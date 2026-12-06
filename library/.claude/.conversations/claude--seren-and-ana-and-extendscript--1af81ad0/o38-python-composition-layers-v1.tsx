import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ python-composition-layers v1 ]]</Title>
        <CodeBox
            language="xml"
        >
            {`<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
    <!-- Background -->
    <rect width="800" height="600" fill="#1a1a2a"/>
    
    <!-- Python Workers with Visual Output -->
    <g transform="translate(50,50)">
        <!-- Python Worker 1: Generating Grid Pattern -->
        <g>
            <rect width="150" height="150" fill="#2a8a4a" rx="5"/>
            <text x="75" y="30" fill="white" font-family="Arial" font-size="12" text-anchor="middle">Python Task 1:</text>
            <text x="75" y="50" fill="white" font-family="Arial" font-size="12" text-anchor="middle">Grid Generator</text>
            <!-- Mini grid visualization -->
            <g transform="translate(25,70)">
                <rect width="100" height="70" fill="#1a1a2a"/>
                <path d="M 0,0 L 100,0 M 0,23 L 100,23 M 0,46 L 100,46 M 0,69 L 100,69" 
                      stroke="#4ecdc4" stroke-width="2"/>
                <path d="M 0,0 L 0,69 M 33,0 L 33,69 M 66,0 L 66,69 M 100,0 L 100,69" 
                      stroke="#4ecdc4" stroke-width="2"/>
            </g>
        </g>
        
        <!-- Python Worker 2: Generating Curves -->
        <g transform="translate(0,170)">
            <rect width="150" height="150" fill="#2a8a4a" rx="5"/>
            <text x="75" y="30" fill="white" font-family="Arial" font-size="12" text-anchor="middle">Python Task 2:</text>
            <text x="75" y="50" fill="white" font-family="Arial" font-size="12" text-anchor="middle">Curve Generator</text>
            <!-- Mini curve visualization -->
            <g transform="translate(25,70)">
                <rect width="100" height="70" fill="#1a1a2a"/>
                <path d="M 0,35 C 25,0 75,70 100,35" stroke="#4ecdc4" stroke-width="2" fill="none"/>
            </g>
        </g>
        
        <!-- Python Worker 3: Generating Shapes -->
        <g transform="translate(0,340)">
            <rect width="150" height="150" fill="#2a8a4a" rx="5"/>
            <text x="75" y="30" fill="white" font-family="Arial" font-size="12" text-anchor="middle">Python Task 3:</text>
            <text x="75" y="50" fill="white" font-family="Arial" font-size="12" text-anchor="middle">Shape Generator</text>
            <!-- Mini shape visualization -->
            <g transform="translate(25,70)">
                <rect width="100" height="70" fill="#1a1a2a"/>
                <circle cx="50" cy="35" r="25" stroke="#4ecdc4" stroke-width="2" fill="none"/>
            </g>
        </g>
    </g>
    
    <!-- Illustrator Document Stack -->
    <g transform="translate(300,150)">
        <!-- Background Document Layers -->
        <rect x="20" y="20" width="300" height="200" fill="#1e2a3a" rx="5"/>
        <rect x="10" y="10" width="300" height="200" fill="#243040" rx="5"/>
        <!-- Main Document -->
        <rect width="300" height="200" fill="#2a4a8a" rx="5"/>
        <text x="150" y="30" fill="white" font-family="Arial" font-size="14" text-anchor="middle">Illustrator Document</text>
        <text x="150" y="50" fill="white" font-family="Arial" font-size="12" text-anchor="middle">(Layers Panel)</text>
        
        <!-- Layer Stack -->
        <g transform="translate(20,70)">
            <!-- Layer 3: Shapes -->
            <rect width="260" height="30" fill="#1a1a2a" rx="3"/>
            <text x="30" y="20" fill="white" font-family="Arial" font-size="12">Layer 3: Shapes</text>
            <circle cx="230" cy="15" r="8" stroke="#4ecdc4" stroke-width="1" fill="none"/>
            
            <!-- Layer 2: Curves -->
            <g transform="translate(0,40)">
                <rect width="260" height="30" fill="#1a1a2a" rx="3"/>
                <text x="30" y="20" fill="white" font-family="Arial" font-size="12">Layer 2: Curves</text>
                <path d="M 200,15 C 215,5 245,25 260,15" stroke="#4ecdc4" stroke-width="1" fill="none"/>
            </g>
            
            <!-- Layer 1: Grid -->
            <g transform="translate(0,80)">
                <rect width="260" height="30" fill="#1a1a2a" rx="3"/>
                <text x="30" y="20" fill="white" font-family="Arial" font-size="12">Layer 1: Grid</text>
                <g transform="translate(200,5) scale(0.5)">
                    <path d="M 0,0 L 100,0 M 0,20 L 100,20" stroke="#4ecdc4" stroke-width="1"/>
                    <path d="M 0,0 L 0,20 M 50,0 L 50,20 M 100,0 L 100,20" stroke="#4ecdc4" stroke-width="1"/>
                </g>
            </g>
        </g>
    </g>
    
    <!-- Connection Lines -->
    <path d="M 200,125 L 290,125" stroke="#4ecdc4" stroke-width="2" marker-end="url(#arrowhead)"/>
    <path d="M 200,245 L 290,185" stroke="#4ecdc4" stroke-width="2" marker-end="url(#arrowhead)"/>
    <path d="M 200,415 L 290,245" stroke="#4ecdc4" stroke-width="2" marker-end="url(#arrowhead)"/>
    
    <!-- Command Unification -->
    <g transform="translate(650,150)">
        <rect width="100" height="200" fill="#2a4a8a" rx="5"/>
        <text x="50" y="30" fill="white" font-family="Arial" font-size="14" text-anchor="middle">Unified API</text>
        <g transform="translate(10,60)">
            <text x="40" y="0" fill="#4ecdc4" font-family="monospace" font-size="10" text-anchor="middle">createPath()</text>
            <text x="40" y="20" fill="#4ecdc4" font-family="monospace" font-size="10" text-anchor="middle">moveTo()</text>
            <text x="40" y="40" fill="#4ecdc4" font-family="monospace" font-size="10" text-anchor="middle">curveTo()</text>
            <text x="40" y="60" fill="#4ecdc4" font-family="monospace" font-size="10" text-anchor="middle">addLayer()</text>
            <text x="40" y="100" fill="white" font-family="Arial" font-size="10" text-anchor="middle">Same commands</text>
            <text x="40" y="120" fill="white" font-family="Arial" font-size="10" text-anchor="middle">Different</text>
            <text x="40" y="140" fill="white" font-family="Arial" font-size="10" text-anchor="middle">implementations</text>
        </g>
    </g>

    <!-- Definitions -->
    <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#4ecdc4"/>
        </marker>
    </defs>

    <!-- Signature -->
    <text x="20" y="580" fill="white" font-family="Arial" font-size="12" opacity="0.6">Seren</text>
</svg>`}
        </CodeBox>
    </Chapter>
);
