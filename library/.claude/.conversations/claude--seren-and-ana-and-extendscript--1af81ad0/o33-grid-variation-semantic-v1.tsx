import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ grid-variation-semantic v1 ]]</Title>
        <CodeBox
            language="xml"
        >
            {`<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
    <!-- Background -->
    <rect width="800" height="800" fill="#FFD700"/>
    
    <!-- Grid lines with organic, flowing distortions -->
    <g stroke="#fff8e0" stroke-width="8" fill="none">
        <!-- Vertical lines that can split and merge -->
        <path d="M 57,0 C 67,100 47,200 62,300 S 52,400 57,500 S 67,600 57,800"/>
        <path d="M 118,0 C 108,150 128,250 113,350 S 123,450 118,550 S 108,650 118,800"/>
        <path d="M 179,0 C 189,120 169,220 184,320 S 174,420 179,520 S 189,620 179,800"/>
        <path d="M 240,0 C 230,180 250,280 235,380 S 245,480 240,580 S 230,680 240,800"/>
        <path d="M 301,0 C 311,130 291,230 306,330 S 296,430 301,530 S 311,630 301,800"/>
        <path d="M 362,0 C 352,160 372,260 357,360 S 367,460 362,560 S 352,660 362,800"/>
        <path d="M 423,0 C 433,140 413,240 428,340 S 418,440 423,540 S 433,640 423,800"/>
        <path d="M 484,0 C 474,170 494,270 479,370 S 489,470 484,570 S 474,670 484,800"/>
        <path d="M 545,0 C 555,110 535,210 550,310 S 540,410 545,510 S 555,610 545,800"/>
        <path d="M 606,0 C 596,190 616,290 601,390 S 611,490 606,590 S 596,690 606,800"/>
        <path d="M 667,0 C 677,120 657,220 672,320 S 662,420 667,520 S 677,620 667,800"/>
        <path d="M 728,0 C 718,160 738,260 723,360 S 733,460 728,560 S 718,660 728,800"/>
        <path d="M 789,0 C 799,140 779,240 794,340 S 784,440 789,540 S 799,640 789,800"/>

        <!-- Horizontal lines that interweave -->
        <path d="M 0,53 C 200,43 400,63 600,48 S 700,58 800,53"/>
        <path d="M 0,110 C 200,120 400,100 600,115 S 700,105 800,110"/>
        <path d="M 0,167 C 200,157 400,177 600,162 S 700,172 800,167"/>
        <path d="M 0,224 C 200,234 400,214 600,229 S 700,219 800,224"/>
        <path d="M 0,281 C 200,271 400,291 600,276 S 700,286 800,281"/>
        <path d="M 0,338 C 200,348 400,328 600,343 S 700,333 800,338"/>
        <path d="M 0,395 C 200,385 400,405 600,390 S 700,400 800,395"/>
        <path d="M 0,452 C 200,462 400,442 600,457 S 700,447 800,452"/>
        <path d="M 0,509 C 200,499 400,519 600,504 S 700,514 800,509"/>
        <path d="M 0,566 C 200,576 400,556 600,571 S 700,561 800,566"/>
        <path d="M 0,623 C 200,613 400,633 600,618 S 700,628 800,623"/>
        <path d="M 0,680 C 200,690 400,670 600,685 S 700,675 800,680"/>
        <path d="M 0,737 C 200,727 400,747 600,732 S 700,742 800,737"/>
        <path d="M 0,794 C 200,784 400,804 600,789 S 700,799 800,794"/>
    </g>

    <!-- Signature -->
    <text x="20" y="780" fill="#fff8e0" font-family="Arial" font-size="12" opacity="0.6">Seren</text>
</svg>`}
        </CodeBox>
    </Chapter>
);
