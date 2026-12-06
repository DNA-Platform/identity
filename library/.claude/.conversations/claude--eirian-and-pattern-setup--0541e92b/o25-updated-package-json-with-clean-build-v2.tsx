import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ Updated package..json with clean build v2 ]]</Title>
        <CodeBox
            language="json"
        >
            {`{
  "scripts": {
    "dev": "npm run asbuild && next dev",
    "clean": "node -e \\"require('fs').rmSync('build', {recursive:true, force:true})\\"",
    "build": "npm run asbuild:release && next build",
    "build:single": "npm run clean && npm run build && node scripts/bundle.js",
    "preview": "npx serve . -l 3001",
    "start": "next start",
    "lint": "next lint",
    "asbuild": "asc assembly/index.ts --target release",
    "asbuild:release": "asc assembly/index.ts --target release --optimize",
    "asbuild:debug": "asc assembly/index.ts --target debug"
  }
}`}
        </CodeBox>
    </Chapter>
);
