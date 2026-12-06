import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ Animated Recursive Rose Pattern v7 ]]</Title>
        <CodeBox
            language="xml"
        >
            {`<?xml version="1.0" encoding="utf-8"?>
<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
     viewBox="0 0 1200 1200" style="enable-background:new 0 0 1200 1200;" xml:space="preserve">
<style type="text/css">
    .petal{fill:#000000;stroke:#000000;stroke-width:1;stroke-miterlimit:10;}
</style>

<!-- White background -->
<rect width="1200" height="1200" fill="#FFFFFF"/>

<defs>
    <!-- Define the petal as a reusable element -->
    <g id="petal">
        <path class="petal" d="M611.1,436.8c-0.3,30.5-4.3,60.9-11.9,90.4c-4,15.6-9,30.9-14.9,45.8c-5,12.6-10.6,24.9-17,36.9c0,0,0,0,0,0.1
            c-1.2,2.3-2.5,4.7-3.8,7c-8.8,15.8-19.6,29.7-36.1,51.9c28-53,46.6-123.5,55.1-183c0.1-0.5,0.1-1,0.2-1.5
            c13.8-98-20.9-205.1-96-271.4c-31.9-28.1-61.5-52.2-98.6-73.1c-39.1-21.9-77.4-45.5-112.2-73.6c0.5,0.4-12.3,10.7-12.3,10.8
            c-43.7,33.8-88.3,66.3-131.7,100.6c-10.8,8.5-21.5,17.1-32.1,25.7c-4.3,3.5-16.4,17.6-18.5,20.1c-0.2,0.2-0.3,0.4-0.3,0.4
            s-31.8-1.9-81,6.2c0.3-0.1,0.7-0.3,1.2-0.7c3.6-2.5,12.1-10.8,13.2-11.9c2.4-2.6,5.3-4.8,7.9-7.2c6.4-5.7,12.8-11.4,19.3-17
            c12.9-11.2,26-22.2,39.3-33.1c4.1-3.3,8.2-6.6,12.3-9.9c37.2-29.5,76-56.6,114.7-84.3C236,45.9,255,29,279.2,0
            c25.7,38.9,65.9,64.1,106.6,85.7c37.3,19.7,73.8,41.7,105.7,69.4c10.7,9.3,20.7,19.3,30,30c17.6,20.1,32.6,42.5,45.1,66.5
            C596.5,308.5,611.7,373.9,611.1,436.8z"/>
    </g>
    
    <!-- Define a complete whorl with 6 petals -->
    <g id="whorl">
        <!-- Petal 1 (0 degrees) -->
        <use xlink:href="#petal" transform="translate(-300, -585) scale(1.0)" />
        <!-- Petal 2 (60 degrees) -->
        <use xlink:href="#petal" transform="rotate(60) translate(-300, -585) scale(1.0)" />
        <!-- Petal 3 (120 degrees) -->
        <use xlink:href="#petal" transform="rotate(120) translate(-300, -585) scale(1.0)" />
        <!-- Petal 4 (180 degrees) -->
        <use xlink:href="#petal" transform="rotate(180) translate(-300, -585) scale(1.0)" />
        <!-- Petal 5 (240 degrees) -->
        <use xlink:href="#petal" transform="rotate(240) translate(-300, -585) scale(1.0)" />
        <!-- Petal 6 (300 degrees) -->
        <use xlink:href="#petal" transform="rotate(300) translate(-300, -585) scale(1.0)" />
    </g>
    
    <!-- Define the standard animation for each whorl -->
    <g id="animatedWhorl">
        <!-- This is the base whorl that will be transformed -->
        <use xlink:href="#whorl"/>
        
        <!-- Common animation that will be applied to all instances -->
        <animateTransform
            attributeName="transform"
            type="rotate"
            by="22.92"
            dur="10s"
            repeatCount="indefinite"
            additive="sum"/>
        <animateTransform
            attributeName="transform"
            type="scale"
            by="0.272"
            dur="10s"
            repeatCount="indefinite"
            additive="sum"/>
    </g>
</defs>

<!-- Center point at x="600" y="600" -->
<g transform="translate(600, 600)">
    <!-- Whorl 1 (original size) -->
    <g>
        <use xlink:href="#animatedWhorl" transform="scale(1.0) rotate(0)"/>
        <animate
            attributeName="opacity"
            from="1"
            to="0"
            dur="10s"
            keyTimes="0; 0.7; 1"
            values="1; 0.9; 0"
            repeatCount="indefinite"/>
    </g>
    
    <!-- Whorl 2 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.786151377757) rotate(37.08)"/>
    
    <!-- Whorl 3 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.618033988749895) rotate(74.16)"/>
    
    <!-- Whorl 4 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.485868286683) rotate(111.24)"/>
    
    <!-- Whorl 5 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.381966011250105) rotate(148.32)"/>
    
    <!-- Whorl 6 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.300286994342) rotate(185.4)"/>
    
    <!-- Whorl 7 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.236082222554676) rotate(222.48)"/>
    
    <!-- Whorl 8 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.185598201593954) rotate(259.56)"/>
    
    <!-- Whorl 9 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.145910713165512) rotate(296.64)"/>
    
    <!-- Whorl 10 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.114703577512371) rotate(333.72)"/>
    
    <!-- Whorl 11 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.0901713057530347) rotate(370.8)"/>
    
    <!-- Whorl 12 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.0708866091004143) rotate(407.88)"/>
    
    <!-- Whorl 13 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.0557237720344108) rotate(444.96)"/>
    
    <!-- Whorl 14 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.0438100825352542) rotate(482.04)"/>
    
    <!-- Whorl 15 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.0344404672644061) rotate(519.12)"/>
    
    <!-- Whorl 16 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.0270741493001072) rotate(556.2)"/>
    
    <!-- Whorl 17 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.0212811950071933) rotate(593.28)"/>
    
    <!-- Whorl 18 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.0167266748427303) rotate(630.36)"/>
    
    <!-- Whorl 19 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.0131471307358498) rotate(667.44)"/>
    
    <!-- Whorl 20 -->
    <use xlink:href="#animatedWhorl" transform="scale(0.0103343723981664) rotate(704.52)"/>
    
    <!-- New seed whorl that appears during animation -->
    <g opacity="0" transform="scale(0.00812) rotate(741.6)">
        <use xlink:href="#whorl"/>
        <animateTransform
            attributeName="transform"
            type="rotate"
            by="22.92"
            dur="10s"
            repeatCount="indefinite"
            additive="sum"/>
        <animateTransform
            attributeName="transform"
            type="scale"
            by="0.272"
            dur="10s"
            repeatCount="indefinite"
            additive="sum"/>
        <animate
            attributeName="opacity"
            from="0"
            to="1"
            dur="10s"
            keyTimes="0; 0.3; 1"
            values="0; 0.1; 1"
            repeatCount="indefinite"/>
    </g>
</g>
</svg>
`}
        </CodeBox>
    </Chapter>
);
