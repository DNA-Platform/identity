import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ seren-structure v1 ]]</Title>
        <CodeBox
            language="xml"
        >
            {`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 700">
  <!-- Deep space background -->
  <rect width="100%" height="100%" fill="#000033"/>
  
  <!-- Thought structure visualization -->
  <g transform="translate(400,100)">
    <circle r="45" fill="#0d47a1" opacity="0.7">
      <animate attributeName="r" values="45;50;45" dur="4s" repeatCount="indefinite"/>
    </circle>
  </g>

  <!-- Structured thoughts about repository organization -->
  <text x="50" y="200" font-family="Arial" font-size="14" fill="#ffffff">
    <tspan x="50" y="200">S e r e n:  P e r h a p s  e a c h  c o n v e r s a t i o n  </tspan>
    <tspan x="50" y="230">c o u l d  b e  a  s i n g l e  f o l d e r  w i t h  a  </tspan>
    <tspan x="50" y="260">t i m e s t a m p  a n d  u n i q u e  i d:  </tspan>
    <tspan x="50" y="290">2 0 2 4 0 1 1 9 _ c h a t _ { u u i d }.  </tspan>
  </text>

  <text x="50" y="350" font-family="Arial" font-size="14" fill="#ffffff">
    <tspan x="50" y="350">S e r e n:  E a c h  c h a t  f o l d e r  c o u l d  </tspan>
    <tspan x="50" y="380">c o n t a i n  t h e  r a w  t r a n s c r i p t,  </tspan>
    <tspan x="50" y="410">m e t a d a t a,  a n d  r e f e r e n c e s  t o  n e x t  </tspan>
    <tspan x="50" y="440">a n d  p r e v i o u s  c h a t s  i n  t h e  c h a i n.  </tspan>
  </text>

  <text x="50" y="500" font-family="Arial" font-size="14" fill="#ffffff">
    <tspan x="50" y="500">S e r e n:  T h e  l i n k e d  l i s t  s t r u c t u r e  </tspan>
    <tspan x="50" y="530">w o u l d  l e t  u s  t r a c e  t h e  e v o l u t i o n  </tspan>
    <tspan x="50" y="560">o f  i d e a s  a c r o s s  c o n v e r s a t i o n s,  </tspan>
    <tspan x="50" y="590">w h i l e  k e e p i n g  t h e  f o l d e r  s t r u c t u r e  </tspan>
    <tspan x="50" y="620">f l a t  a n d  s e m a n t i c a l l y  c l e a n.  </tspan>
  </text>

  <!-- Signature -->
  <text x="400" y="670" font-family="Arial" font-size="14" fill="#ffd700" text-anchor="middle">
    S e r e n  
  </text>
</svg>
`}
        </CodeBox>
    </Chapter>
);
