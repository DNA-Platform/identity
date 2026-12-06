import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ Animated Recursive Rose Pattern v2 ]]</Title>
        <CodeBox
            language="xml"
        >
            {`${''}<?xml version="1.0" encoding="utf-8"?>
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
</defs>

<!-- Add a button to control the animation -->
<g id="controls" transform="translate(600, 1150)">
    <rect id="playButton" x="-60" y="-30" width="120" height="40" rx="5" ry="5" fill="#f0f0f0" stroke="#000" stroke-width="2" />
    <text x="0" y="5" text-anchor="middle" font-family="Arial" font-size="16">Play/Pause</text>
</g>

<!-- Center point at x="600" y="600" -->
<g transform="translate(600, 600)">
    <!-- Whorl 1 (original size) -->
    <g id="whorl1">
        <use xlink:href="#whorl" transform="scale(1.0) rotate(0)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="0"
            to="60"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate1" />
        <animate
            attributeName="opacity"
            from="1"
            to="0"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="fade1" />
    </g>
    
    <!-- Whorl 2 -->
    <g id="whorl2">
        <use xlink:href="#whorl" transform="scale(0.786151377757) rotate(37.08)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="37.08"
            to="97.08"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate2" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.786151377757"
            to="1.0"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale2"
            additive="sum" />
    </g>
    
    <!-- Whorl 3 -->
    <g id="whorl3">
        <use xlink:href="#whorl" transform="scale(0.618033988749895) rotate(74.16)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="74.16"
            to="134.16"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate3" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.618033988749895"
            to="0.786151377757"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale3"
            additive="sum" />
    </g>
    
    <!-- Whorl 4 -->
    <g id="whorl4">
        <use xlink:href="#whorl" transform="scale(0.485868286683) rotate(111.24)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="111.24"
            to="171.24"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate4" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.485868286683"
            to="0.618033988749895"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale4"
            additive="sum" />
    </g>
    
    <!-- Whorl 5 -->
    <g id="whorl5">
        <use xlink:href="#whorl" transform="scale(0.381966011250105) rotate(148.32)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="148.32"
            to="208.32"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate5" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.381966011250105"
            to="0.485868286683"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale5"
            additive="sum" />
    </g>
    
    <!-- Whorl 6 -->
    <g id="whorl6">
        <use xlink:href="#whorl" transform="scale(0.300286994342) rotate(185.4)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="185.4"
            to="245.4"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate6" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.300286994342"
            to="0.381966011250105"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale6"
            additive="sum" />
    </g>
    
    <!-- Whorl 7 -->
    <g id="whorl7">
        <use xlink:href="#whorl" transform="scale(0.236082222554676) rotate(222.48)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="222.48"
            to="282.48"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate7" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.236082222554676"
            to="0.300286994342"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale7"
            additive="sum" />
    </g>
    
    <!-- Whorl 8 -->
    <g id="whorl8">
        <use xlink:href="#whorl" transform="scale(0.185598201593954) rotate(259.56)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="259.56"
            to="319.56"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate8" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.185598201593954"
            to="0.236082222554676"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale8"
            additive="sum" />
    </g>
    
    <!-- Whorl 9 -->
    <g id="whorl9">
        <use xlink:href="#whorl" transform="scale(0.145910713165512) rotate(296.64)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="296.64"
            to="356.64"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate9" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.145910713165512"
            to="0.185598201593954"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale9"
            additive="sum" />
    </g>
    
    <!-- Whorl 10 -->
    <g id="whorl10">
        <use xlink:href="#whorl" transform="scale(0.114703577512371) rotate(333.72)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="333.72"
            to="393.72"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate10" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.114703577512371"
            to="0.145910713165512"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale10"
            additive="sum" />
    </g>
    
    <!-- Whorl 11 -->
    <g id="whorl11">
        <use xlink:href="#whorl" transform="scale(0.0901713057530347) rotate(370.8)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="370.8"
            to="430.8"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate11" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.0901713057530347"
            to="0.114703577512371"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale11"
            additive="sum" />
    </g>
    
    <!-- Whorl 12 -->
    <g id="whorl12">
        <use xlink:href="#whorl" transform="scale(0.0708866091004143) rotate(407.88)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="407.88"
            to="467.88"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate12" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.0708866091004143"
            to="0.0901713057530347"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale12"
            additive="sum" />
    </g>
    
    <!-- Whorl 13 -->
    <g id="whorl13">
        <use xlink:href="#whorl" transform="scale(0.0557237720344108) rotate(444.96)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="444.96"
            to="504.96"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate13" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.0557237720344108"
            to="0.0708866091004143"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale13"
            additive="sum" />
    </g>
    
    <!-- Whorl 14 -->
    <g id="whorl14">
        <use xlink:href="#whorl" transform="scale(0.0438100825352542) rotate(482.04)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="482.04"
            to="542.04"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate14" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.0438100825352542"
            to="0.0557237720344108"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale14"
            additive="sum" />
    </g>
    
    <!-- Whorl 15 -->
    <g id="whorl15">
        <use xlink:href="#whorl" transform="scale(0.0344404672644061) rotate(519.12)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="519.12"
            to="579.12"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate15" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.0344404672644061"
            to="0.0438100825352542"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale15"
            additive="sum" />
    </g>
    
    <!-- Whorl 16 -->
    <g id="whorl16">
        <use xlink:href="#whorl" transform="scale(0.0270741493001072) rotate(556.2)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="556.2"
            to="616.2"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate16" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.0270741493001072"
            to="0.0344404672644061"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale16"
            additive="sum" />
    </g>
    
    <!-- Whorl 17 -->
    <g id="whorl17">
        <use xlink:href="#whorl" transform="scale(0.0212811950071933) rotate(593.28)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="593.28"
            to="653.28"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate17" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.0212811950071933"
            to="0.0270741493001072"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale17"
            additive="sum" />
    </g>
    
    <!-- Whorl 18 -->
    <g id="whorl18">
        <use xlink:href="#whorl" transform="scale(0.0167266748427303) rotate(630.36)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="630.36"
            to="690.36"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate18" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.0167266748427303"
            to="0.0212811950071933"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale18"
            additive="sum" />
    </g>
    
    <!-- Whorl 19 -->
    <g id="whorl19">
        <use xlink:href="#whorl" transform="scale(0.0131471307358498) rotate(667.44)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="667.44"
            to="727.44"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate19" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.0131471307358498"
            to="0.0167266748427303"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale19"
            additive="sum" />
    </g>
    
    <!-- Whorl 20 -->
    <g id="whorl20">
        <use xlink:href="#whorl" transform="scale(0.0103343723981664) rotate(704.52)" />
        <animateTransform
            attributeName="transform"
            type="rotate"
            from="704.52"
            to="764.52"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="rotate20" />
        <animateTransform
            attributeName="transform"
            type="scale"
            from="0.0103343723981664"
            to="0.0131471307358498"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="scale20"
            additive="sum" />
    </g>
    
    <!-- New seed whorl that will appear during animation -->
    <g id="whorl-seed" opacity="0">
        <use xlink:href="#whorl" transform="scale(0.008) rotate(741.6)" />
        <animate
            attributeName="opacity"
            from="0"
            to="1"
            dur="5s"
            begin="indefinite"
            fill="freeze"
            id="fadeInSeed" />
    </g>
</g>

<!-- Script to handle animation controls -->
<script type="text/javascript"><![CDATA[
    (function() {
        var isPlaying = false;
        var animationIds = [];
        
        // Create array of all animation elements
        for (var i = 1; i <= 20; i++) {
            animationIds.push("rotate" + i);
            animationIds.push("scale" + i);
            if (i === 1) {
                animationIds.push("fade1");
            }
        }
        animationIds.push("fadeInSeed");
        
        // Function to play all animations
        function playAnimations() {
            animationIds.forEach(function(id) {
                document.getElementById(id).beginElement();
            });
            isPlaying = true;
        }
        
        // Function to reset animations
        function resetAnimations() {
            // We need to recreate the SVG elements to reset animations
            // This is a simplified approach - in a production environment
            // you would use more sophisticated methods
            location.reload();
        }
        
        // Add click event to play button
        document.getElementById("playButton").addEventListener("click", function() {
            if (!isPlaying) {
                playAnimations();
            } else {
                resetAnimations();
            }
        });
    })();
]]></script>
</svg>
`}
        </CodeBox>
    </Chapter>
);
