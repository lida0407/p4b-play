(function(){
function installWarsawWalk(){
"use strict";
/*!
 * Heart of Warsaw. Generated with tools/city-kit.cjs from the Polish4Beginners
 * City artwork and geometry at 2c6dd635d4b32cac57d2126b8b14496333ce36a9.
 * Three.js is distributed under the MIT license.
 * Copyright 2010-2026 Three.js Authors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

var WarsawKit=(()=>{var bs=Object.defineProperty;var xu=Object.getOwnPropertyDescriptor;var bu=Object.getOwnPropertyNames;var yu=Object.prototype.hasOwnProperty;var $0=(e,t)=>{for(var r in t)bs(e,r,{get:t[r],enumerable:!0})},Mu=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of bu(t))!yu.call(e,a)&&a!==r&&bs(e,a,{get:()=>t[a],enumerable:!(i=xu(t,a))||i.enumerable});return e};var Su=e=>Mu(bs({},"__esModule",{value:!0}),e);var jv={};$0(jv,{CITY_STOCK:()=>Xv,Kit:()=>yr,T:()=>br,awning:()=>ua,bench:()=>wi,buildThing:()=>cu,createChatter:()=>fu,draw:()=>gs,facades:()=>kh,friend:()=>z0,lampPost:()=>w0,makeBird:()=>du,makeSwan:()=>uu,makeTram:()=>hu,outer:()=>Xh,seasonOf:()=>Wh,seeded:()=>ha,townhouse:()=>T0,tree:()=>hi});var tr={fotel:"sofa a03e4a .75; b .46 .35 .19 f0a03e ~-.23,.22,.11 @.035,.52,.025; b .47 .022 .024 ffe382 @.035,.72,.125",klucz:"t .14 .035 Y @-.28,.2,0; b .5 .06 .05 Y @.1,.17,0; b .05 .13 .05 Y @.3,.06,0; b .05 .1 .05 Y @.2,.09,0",budzik:"c .24 .24 .12 r 20 ~1.571,0,0 @0,.3,0; c .2 .2 .13 w 20 ~1.571,0,0 @0,.3,.005; b .02 .14 .02 k @0,.3,.08; b .1 .02 .02 k @.04,.29,.08; o .09 Y 1 .7 1 @-.15,.56,0; o .09 Y 1 .7 1 @.15,.56,0; b .04 .12 .04 r ~0,0,.5 @-.15,0,0; b .04 .12 .04 r ~0,0,-.5 @.15,0,0",kawa:"cup w N; plate w .3 @0,-.04,0; o .03 N 1 1.6 .7 @.3,.03,.12",herbata:"glass c0702b _; b .1 .12 .02 y @.24,.24,.06; c .006 .006 .3 w 3 ~0,0,-.6 @.1,.42,.05",woda:"glass bfe6f5 _",sok:"glass o r",mleko:"carton b w",kakao:"cup y 7a4a2c; s KAKAO .22 .1 N y @0,.18,.19",aparat:"b .62 .4 .22 k; c .15 .15 .16 d 16 ~1.571,0,0 @0,.2,.1; c .1 .1 .18 c 14 ~1.571,0,0 @0,.2,.1; b .2 .08 .16 d @0,.4,0; b .1 .06 .02 w @.22,.3,.11; o .03 r @-.22,.42,0",mapa:"b .3 .6 .02 e ~0,.3,0 @-.29,0,0; b .3 .6 .02 d8ecc0 ~0,-.3,0; b .3 .6 .02 e ~0,.3,0 @.29,0,0; b .4 .03 .03 b ~0,0,.4 @0,.2,.06; o .05 r @.15,.42,.08; b .3 .02 .03 r ~0,0,-.5 @-.15,.35,.07",zamek:"b .7 .4 .5 s; c .16 .16 .7 S 10 @-.38,0,.2; c .16 .16 .7 S 10 @.38,0,.2; n .2 .3 r 10 @-.38,.7,.2; n .2 .3 r 10 @.38,.7,.2; b .1 .1 .5 s @-.2,.4,0; b .1 .1 .5 s @0,.4,0; b .1 .1 .5 s @.2,.4,0; b .2 .28 .02 N @0,0,.25; b .3 .6 .3 S @0,.2,-.15; g .02 r 0,1 0,1.16 .2,1.08 @0,0,-.15; c .01 .01 .4 k 4 @0,.78,-.15",liść:"leaf g .22",nasiona:"pack y w .4 .55 .05; flower r y 6 .6 @0,.05,.05; heap N 6 .04 @.32,0,.1",kwiat:"flower P y 7 1.4",róże:"= róża @-.23,0,0; = róża @.23,0,0; = róża @0,.16,-.08",róża:"c .02 .02 .6 G 5; o .17 r @0,.68,0; o .13 R 1 .9 1 @.03,.72,.06; o .09 r @0,.78,.08; o .09 g 1.4 .3 .7 ~0,0,.5 @.12,.32,0",tulipany:"= tulipan @-.2,0,0; = tulipan @.2,0,0; = tulipan @0,.12,-.05",tulipan:"c .02 .02 .5 G 5; o .15 y .9 1.25 .9 @0,.62,0; n .07 .18 y 5 @-.07,.7,0; n .07 .18 y 5 @.07,.7,0; n .07 .18 Y 5 @0,.7,.07; g .02 g .02,0 .2,.5 .08,.4",słonecznik:"flower y N 12 1.9",lilia:"flower w o 6 1.4",lawenda:"c .012 .012 .45 g 4 @-.1,0,0; c .04 .03 .3 v 6 @-.1,.45,0; c .012 .012 .5 g 4; c .04 .03 .3 v 6 @0,.5,0; c .012 .012 .42 g 4 @.1,0,0; c .04 .03 .3 V 6 @.1,.42,0",stokrotki:"= stokrotka @-.28,0,0; = stokrotka @.28,0,0; = stokrotka @0,.18,-.08",stokrotka:"flower w y 10 1.1",jabłko:"fruit r",banan:"t .36 .085 y .42 ~0,0,3.5 @0,.45,0; t .36 .085 Y .42 ~0,0,3.5 @.03,.45,-.14; o .06 N @-.33,.33,-.03; o .05 N @.36,.42,-.03",marchewka:"root o g .7 .14",gruszka:"o .26 l @0,.26,0; o .17 l @0,.52,0; c .02 .02 .14 N 5 @0,.66,0; o .07 g 1 .3 .6 @.08,.72,0",pomidor:"o .3 r 1.1 .9 1.1 @0,.27,0; n .16 .06 g 5 @0,.52,0; c .02 .02 .1 G 5 @0,.54,0",cytryna:"fruit y 1.25 .9 _; o .07 y @.36,.27,0; o .05 g @-.36,.27,0",chleb:"loaf c98a4a .8 .36 4",bułka:"o .28 d99a52 1.25 .75 1 @0,.2,0; b .4 .03 .03 e @0,.41,0",pączek:"o .3 c9803e 1 .72 1 @0,.23,0; o .28 w 1 .5 1 @0,.33,0; o .03 o @.1,.47,.05; o .03 o @-.08,.47,.08",rogalik:"= rogal",rogal:"t .24 .09 d99a52 .55 ~1.2,0,.1 @0,.12,0; o .12 c98a4a @0,.14,.22",ciasto:"b .58 .18 .4 bb7248; b .59 .045 .41 fff1d7 @0,.17,0; b .58 .09 .4 cd7c48 @0,.21,0; b .59 .05 .41 fff1d7 @0,.3,0; o .085 R @0,.39,0",ciastko:"c .28 .28 .09 c98a4a 14 ~1.2,0,0 @0,.28,0; o .04 N @-.1,.36,.08; o .04 N @.1,.32,.1; o .04 N @0,.2,.12; o .04 N @.05,.42,.05",książka:"book r e .14",słuchawki:"t .24 .035 r .5 @0,.32,0; c .13 .13 .1 k 14 ~0,0,1.571 @-.2,.26,0; c .13 .13 .1 k 14 ~0,0,1.571 @.3,.26,0",list:"b .8 .5 .04 w; g .045 S -.4,.5 .4,.5 0,.2; b .1 .12 .05 r @.3,.36,0",szalik:"t .2 .08 r ~1.3,0,0 @0,.6,0; b .16 .5 .06 r @-.08,.05,.18; b .16 .05 .065 w @-.08,.12,.18; b .16 .05 .065 w @-.08,.25,.18; b .16 .45 .06 R @.1,.1,.16",płaszcz:"shirt t .46 N @0,.35,0; b .54 .4 .15 t; b .54 .06 .16 N @0,.42,0; o .025 N @0,.25,.09; o .025 N @0,.12,.09",okulary:"t .15 .025 k @-.18,.2,0; t .15 .025 k @.18,.2,0; b .08 .025 .03 k @0,.22,0; b .02 .03 .35 k @-.33,.2,-.17; b .02 .03 .35 k @.33,.2,-.17",parasol:"n .55 .28 r 8 @0,.62,0; c .02 .02 .75 N 5; t .07 .02 N .5 ~0,0,3.1416 @.07,.02,0; o .03 k @0,.92,0",słońce:"o .26 y @0,.42,0; n .05 .14 o 4 @0,.7,0; n .05 .14 o 4 ~0,0,3.1416 @0,.14,0; n .05 .14 o 4 ~0,0,1.571 @-.28,.42,0; n .05 .14 o 4 ~0,0,-1.571 @.28,.42,0; n .05 .14 o 4 ~0,0,.785 @-.2,.62,0; n .05 .14 o 4 ~0,0,-.785 @.2,.62,0; n .05 .14 o 4 ~0,0,2.356 @-.2,.22,0; n .05 .14 o 4 ~0,0,-2.356 @.2,.22,0",biedronka:"bug r _ 6; o .04 k @-.1,.32,.08; o .04 k @.02,.34,.06; o .04 k @-.06,.27,.14; o .04 k @-.1,.32,-.08; b .3 .01 .02 k @-.05,.34,0",popcorn:"c .16 .24 .4 r 4; b .06 .4 .36 w @-.1,0,0; b .06 .4 .36 w @.1,0,0; heap ffefb0 12 .09 @0,.36,0",projektor:"b .6 .26 .42 w; c .1 .1 .1 k 14 ~1.571,0,0 @-.12,.13,.2; c .07 .07 .11 ffe49a 14 ~1.571,0,0 @-.12,.13,.2; b .2 .02 .1 d @.14,.26,0",film:"c .3 .3 .06 d 22 ~1.571,0,0 @0,.3,0; c .06 .06 .07 S 10 ~1.571,0,0 @0,.3,0; c .07 .07 .07 S 10 ~1.571,0,0 @0,.48,0; c .07 .07 .07 S 10 ~1.571,0,0 @0,.12,0; c .07 .07 .07 S 10 ~1.571,0,0 @.18,.3,0; c .07 .07 .07 S 10 ~1.571,0,0 @-.18,.3,0; b .5 .12 .02 k @.4,0,0",pierogi:"plate w .44; g .12 f5e2b8 -.16,0 .16,0 .12,.1 0,.15 -.12,.1 ~-.6,0,0 @-.15,.08,.05; g .12 f5e2b8 -.16,0 .16,0 .12,.1 0,.15 -.12,.1 ~-.6,0,0 @.17,.08,.08; g .12 f5e2b8 -.16,0 .16,0 .12,.1 0,.15 -.12,.1 ~-.6,0,0 @0,.12,-.1",zupa:"bowl w e0912f; o .04 g @.1,.24,.05; o .05 o @-.08,.24,.08; c .02 .02 .4 s 5 ~0,0,-.8 @.1,.24,0",łyżka:"c .025 .025 .6 s 6; o .14 S .72 1.25 .35 @0,.72,0",butelka:"bottle G Y _ 1.4",buty:"shoe n .18",koszulka:"shirt r .16",ręcznik:"b .62 .12 .4 r; b .62 .12 .4 w @0,.12,0; b .62 .12 .4 b @0,.24,0",prysznic:"c .025 .025 1.1 s 6; b .3 .04 .04 s @.13,1.08,0; c .14 .06 .07 S 12 @.27,1,0; o .02 c 1 2 1 @.2,.85,0; o .02 c 1 2 1 @.3,.78,.04; o .02 c 1 2 1 @.34,.88,0; o .02 c 1 2 1 @.24,.65,0; o .02 c 1 2 1 @.32,.55,0",basen:"b 1.6 .3 1 e; b 1.4 .31 .8 c; b 1.4 .32 .02 w @0,0,.15; b 1.4 .32 .02 w @0,0,-.15; o .1 n @-.3,.38,.28; b .04 .4 .04 S @.5,.2,.5; b .04 .4 .04 S @.7,.2,.5; b .2 .03 .03 S @.6,.55,.5",tramwaj:"b 1.3 .3 .5 r @0,.14,0; b 1.3 .4 .48 e @0,.44,0; b 1.32 .07 .52 r @0,.84,0; b .2 .22 .5 6fa8c4 @-.45,.54,0; b .2 .22 .5 6fa8c4 @-.15,.54,0; b .2 .22 .5 6fa8c4 @.15,.54,0; b .2 .22 .5 6fa8c4 @.45,.54,0; wheel .1 @-.35,0,.18; wheel .1 @.35,0,.18; b .03 .3 .03 k ~0,0,.5 @.08,.9,0; b .4 .03 .03 k @-.05,1.17,0",bilet:"b .75 .38 .03 e; b .16 .38 .035 r @-.28,0,0; s BILET .44 .2 r e @.1,.2,.02",pociąg:"b 1.6 .5 .5 r @0,.14,0; b .4 .7 .52 b @-.55,.14,0; b .24 .2 .53 cfe6f0 @-.1,.36,0; b .24 .2 .53 cfe6f0 @.2,.36,0; b .24 .2 .53 cfe6f0 @.5,.36,0; b .28 .2 .53 cfe6f0 @-.55,.55,0; wheel .11 @-.5,0,.2; wheel .11 @-.1,0,.2; wheel .11 @.3,0,.2; wheel .11 @.62,0,.2",most:"b 1.5 .08 .4 n @0,.5,0; t .6 .05 r .5 @0,.5,.18; t .6 .05 r .5 @0,.5,-.18; b .12 .5 .4 s @-.6,0,0; b .12 .5 .4 s @.6,0,0; b 1.8 .06 .7 c",prom:"g .5 w -.8,.35 -.7,0 .7,0 .85,.35; b 1.2 .22 .45 b @0,.35,0; b .5 .2 .4 w @-.2,.57,0; car r car @.35,.35,.0,0,.28; c .06 .06 .2 r 8 @-.3,.77,0",rower:"t .26 .03 k @-.38,.28,0; t .26 .03 k @.38,.28,0; b .5 .035 .035 r ~0,0,.25 @.02,.45,0; b .035 .45 .035 r ~0,0,.25 @-.12,.28,0; b .035 .45 .035 r ~0,0,-.2 @.32,.26,0; b .4 .035 .035 r @-.2,.28,0; b .22 .05 .1 k @-.25,.74,0; b .04 .04 .36 k @.24,.74,0",samochód:"car b car",autobus:"car r bus y",taksówka:"car y taxi k; s TAXI .3 .12 k y @-.06,.85,.1",ciężarówka:"car b truck w",motocykl:"wheel .24 @-.5,0,0; wheel .24 @.52,0,0; o .2 r 1.6 .7 .6 @.05,.62,0; b .35 .2 .22 s @0,.28,0; b .4 .08 .2 k @-.32,.58,0; b .05 .5 .1 s ~0,0,.35 @.48,.25,0; b .05 .05 .5 k @.3,.82,0; o .07 ffeeb0 @.4,.7,0; c .05 .05 .5 s 7 ~0,0,1.571 @-.2,.25,.16",skuter:"b .5 .12 .24 C @0,.2,0; o .22 C 1.3 .8 .7 @-.28,.36,0; b .35 .08 .2 N @-.25,.52,0; g .22 C .25,.2 .4,.2 .32,.75 .24,.75; b .05 .05 .4 k @.28,.78,0; o .07 ffeeb0 @.34,.68,0; wheel .14 @-.33,0,0; wheel .14 @.38,0,0",fontanna:"c .6 .6 .2 s 16; c .52 .52 .05 c 16 @0,.18,0; c .07 .07 .45 s 9 @0,.2,0; c .12 .28 .08 s 14 @0,.6,0; o .06 c @0,.85,0; o .05 c @.14,.78,0; o .05 c @-.14,.78,0; o .04 c @.24,.6,0; o .04 c @-.24,.6,0",gazeta:"b .6 .1 .5 w; b .5 .02 .08 k @0,.1,-.14; b .22 .02 .16 s @-.12,.1,.06; b .2 .02 .03 k @.13,.1,0; b .2 .02 .03 k @.13,.1,.07; b .2 .02 .03 k @.13,.1,.14",śmietnik:"c .22 .28 .6 G 10; c .3 .3 .08 g 12 @0,.6,0; b .3 .06 .02 k @0,.48,.25",bankomat:"b .6 1 .4 b; b .4 .26 .02 9fd0e8 @0,.64,.2; b .3 .12 .1 S @0,.42,.2; b .3 .03 .02 k @0,.28,.2; b .22 .02 .14 8fbf8a @0,.29,.24; s BANKOMAT .5 .09 w b @0,.95,.205",lody:"n .2 .5 d99a52 10 ~3.1416,0,0 @0,.5,0; o .19 p @-.09,.58,0; o .19 w @.11,.58,0; o .19 N @0,.76,0",ławka:"b 1.1 .06 .36 n @0,.36,0; b 1.1 .2 .05 n @0,.52,-.18; b .06 .5 .34 k @-.42,0,0; b .06 .5 .34 k @.42,0,0",latarnia:"c .12 .08 .1 k; c .035 .03 1.2 k 6; b .22 .28 .22 ffe49a @0,1.2,0; h .34 .16 .34 k @0,1.48,0",zegar:"c .36 .36 .08 N 24 ~1.571,0,0 @0,.4,0; c .31 .31 .09 w 24 ~1.571,0,0 @0,.4,.01; b .035 .2 .02 k @0,.4,.1; b .16 .035 .02 k @.07,.385,.1; o .03 r @0,.4,.11",gramofon:"b .6 .16 .5 n; c .22 .22 .03 k 20 @-.04,.16,0; c .06 .06 .04 r 12 @-.04,.16,0; b .03 .03 .3 S ~0,.4,0 @.2,.22,0; c .04 .28 .4 Y 14 ~0,0,.3 @.22,.3,-.15","stolik kawowy":"c .5 .5 .05 n 20 @0,.36,0; c .04 .04 .36 k 6 @-.28,0,.1; c .04 .04 .36 k 6 @.28,0,.1; c .04 .04 .36 k 6 @0,0,-.28; cup r N @-.12,.41,.1,0,.6; book b e .06 ~-1.571,0,0 @.18,.44,.2,0,.4","lampka nocna":"lamp ffc25c .55; o .081 ffe4a9 @0,.458,0",dzbanek:"o .32 f7edcf 1 .83 1 @0,.28,0; c .18 .12 .075 2d5896 18 @0,.51,0; o .06 285b92 @0,.608,0; t .163 .033 295993 @.297,.293,0; c .092 .062 .36 f9eed1 14 ~0,0,.91 @-.175,.226,0; o .073 34589a @0,.275,.315; o .046 275594 @.112,.276,.296; o .046 275594 @-.112,.276,.296; o .03 ffc263 @0,.275,.374","kwiat doniczkowy":"c .16 .22 .28 O 12; o .15 g 1.6 .5 .6 ~0,0,.8 @-.16,.48,0; o .15 g 1.6 .5 .6 ~0,0,-.8 @.16,.48,0; o .15 G .6 1.6 .6 @0,.56,0; o .06 p @0,.78,0"};var br={};$0(br,{ACESFilmicToneMapping:()=>Zo,AdditiveBlending:()=>Qs,AmbientLight:()=>dp,BackSide:()=>Lt,BoxGeometry:()=>xr,BufferAttribute:()=>or,BufferGeometry:()=>_t,CanvasTexture:()=>ef,CapsuleGeometry:()=>tf,CircleGeometry:()=>c0,ClampToEdgeWrapping:()=>Ar,Color:()=>He,ConeGeometry:()=>es,CylinderGeometry:()=>oi,DataTexture:()=>Xa,DirectionalLight:()=>up,DoubleSide:()=>Er,DynamicDrawUsage:()=>id,Euler:()=>Vt,ExtrudeGeometry:()=>d0,Float32BufferAttribute:()=>We,Fog:()=>zd,FrontSide:()=>ai,Group:()=>Yt,HemisphereLight:()=>op,IcosahedronGeometry:()=>ja,InstancedBufferAttribute:()=>Ho,InstancedMesh:()=>Jd,LatheGeometry:()=>Ff,LinearFilter:()=>Gt,MathUtils:()=>Td,Matrix4:()=>Ye,Mesh:()=>Dt,MeshBasicMaterial:()=>Qn,MeshLambertMaterial:()=>Xf,MeshStandardMaterial:()=>kf,MeshToonMaterial:()=>p0,NoToneMapping:()=>Cr,Object3D:()=>Zt,PCFShadowMap:()=>Ca,PerspectiveCamera:()=>cr,PlaneGeometry:()=>f0,PointLight:()=>cp,Points:()=>Qd,PointsMaterial:()=>Kc,Quaternion:()=>Wt,Raycaster:()=>Sp,RepeatWrapping:()=>kn,RingGeometry:()=>zf,SRGBColorSpace:()=>nr,Scene:()=>Bd,ShaderMaterial:()=>si,Shape:()=>ts,SphereGeometry:()=>rs,Sprite:()=>qd,SpriteMaterial:()=>Yc,TorusGeometry:()=>qa,Vector2:()=>ge,Vector3:()=>U,WebGLRenderer:()=>vv,mergeGeometries:()=>Si});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var wu=0,Q0=1,Eu=2,Ca=1,Au=2,Ea=3,ai=0,Lt=1,Er=2,Ki=0,Pa=1,Qs=2,el=3,tl=4,Ru=5,qi=100,Cu=101,Pu=102,Nu=103,Iu=104,Lu=200,Du=201,Uu=202,Ou=203,_c=204,xc=205,Fu=206,zu=207,Bu=208,Hu=209,Gu=210,Vu=211,Wu=212,ku=213,Xu=214,eo=0,to=1,ro=2,Ua=3,io=4,ao=5,no=6,so=7,Yo=0,ju=1,qu=2,Cr=0,bc=1,yc=2,Mc=3,Zo=4,Sc=5,Tc=6,wc=7,Ec=300,Qi=301,Oa=302,ys=303,Ms=304,kn=1e3,Ar=1001,oo=1002,Ht=1003,Yu=1004,an=1005,Gt=1006,Ss=1007,ri=1008,sr=1009,Ac=1010,Rc=1011,Fa=1012,Jo=1013,Nr=1014,vr=1015,Ir=1016,Ko=1017,$o=1018,ea=1020,Cc=35902,Pc=35899,Nc=1021,Ic=1022,Rr=1023,ni=1026,ii=1027,Qo=1028,e0=1029,xi=1030,t0=1031,r0=1033,On=33776,Fn=33777,zn=33778,Bn=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37488,vo=37489,Xn=37490,_o=37491,xo=37808,bo=37809,yo=37810,Mo=37811,So=37812,To=37813,wo=37814,Eo=37815,Ao=37816,Ro=37817,Co=37818,Po=37819,No=37820,Io=37821,Lo=36492,Do=36494,Uo=36495,Oo=36283,Fo=36284,jn=36285,zo=36286,qn=2300,Bo=2301,Ts=2302,rl=2303,il=2400,al=2401,nl=2402,Zu=3200,za=0,Ju=1,ti="",nr="srgb",Yn="srgb-linear",Zn="linear",vt="srgb",ws=7680,Ku=519,$u=512,Qu=513,ed=514,Lc=515,td=516,rd=517,Dc=518,Uc=519,Oc=35044,id=35048,sl="300 es",_r=2e3,Ba=2001;function ad(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function nd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Jn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function sd(){let e=Jn("canvas");return e.style.display="block",e}var ol={},ta=null;function Kn(...e){let t="THREE."+e.shift();ta?ta("log",t,...e):console.log(t,...e)}function Fc(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ke(...e){e=Fc(e);let t="THREE."+e.shift();if(ta)ta("warn",t,...e);else{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function je(...e){e=Fc(e);let t="THREE."+e.shift();if(ta)ta("error",t,...e);else{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function Hn(...e){let t=e.join(" ");t in ol||(ol[t]=!0,ke(...e))}function od(e,t,r){return new Promise(function(i,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,r);break;default:i()}}setTimeout(n,r)})}var ld={[eo]:eo,[ro]:no,[io]:io,[Ua]:ao,[to]:to,[no]:ro,[so]:so,[ao]:Ua},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let i=r[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let i=r.slice(0);for(let a=0,n=i.length;a<n;a++)i[a].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ll=1234567,Na=Math.PI/180,Ha=180/Math.PI;function kr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[e&255]+jt[e>>8&255]+jt[e>>16&255]+jt[e>>24&255]+"-"+jt[t&255]+jt[t>>8&255]+"-"+jt[t>>16&15|64]+jt[t>>24&255]+"-"+jt[r&63|128]+jt[r>>8&255]+"-"+jt[r>>16&255]+jt[r>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function at(e,t,r){return Math.max(t,Math.min(r,e))}function i0(e,t){return(e%t+t)%t}function cd(e,t,r,i,a){return i+(e-t)*(a-i)/(r-t)}function hd(e,t,r){return e!==t?(r-e)/(t-e):0}function Ia(e,t,r){return(1-r)*e+r*t}function ud(e,t,r,i){return Ia(e,t,1-Math.exp(-r*i))}function dd(e,t=1){return t-Math.abs(i0(e,t*2)-t)}function fd(e,t,r){return e<=t?0:e>=r?1:(e=(e-t)/(r-t),e*e*(3-2*e))}function pd(e,t,r){return e<=t?0:e>=r?1:(e=(e-t)/(r-t),e*e*e*(e*(e*6-15)+10))}function md(e,t){return e+Math.floor(Math.random()*(t-e+1))}function gd(e,t){return e+Math.random()*(t-e)}function vd(e){return e*(.5-Math.random())}function _d(e){e!==void 0&&(ll=e);let t=ll+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xd(e){return e*Na}function bd(e){return e*Ha}function yd(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Md(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function zc(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Sd(e,t,r,i,a){let n=Math.cos,s=Math.sin,o=n(r/2),l=s(r/2),c=n((t+i)/2),h=s((t+i)/2),d=n((t-i)/2),u=s((t-i)/2),f=n((i-t)/2),m=s((i-t)/2);switch(a){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*m,l*f,o*c);break;case"YXY":e.set(l*f,o*h,l*m,o*c);break;case"ZYZ":e.set(l*m,l*f,o*h,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function $n(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function a0(e,t){if(t.constructor===Float32Array)return e;let r=$n(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/r,-1)}function n0(e,t){if(t.constructor===Float32Array)return e;let r=$n(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*r)}var Td={DEG2RAD:Na,RAD2DEG:Ha,generateUUID:kr,clamp:at,euclideanModulo:i0,mapLinear:cd,inverseLerp:hd,lerp:Ia,damp:ud,pingpong:dd,smoothstep:fd,smootherstep:pd,randInt:md,randFloat:gd,randFloatSpread:vd,seededRandom:_d,degToRad:xd,radToDeg:bd,isPowerOfTwo:yd,ceilPowerOfTwo:Md,floorPowerOfTwo:zc,setQuaternionFromProperEuler:Sd,normalize:n0,denormalize:a0},ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,r=this.y,i=e.elements;return this.x=i[0]*t+i[3]*r+i[6],this.y=i[1]*t+i[4]*r+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(at(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(at(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let r=Math.cos(t),i=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*r-n*i+e.x,this.y=a*i+n*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,a,n,s){let o=r[i+0],l=r[i+1],c=r[i+2],h=r[i+3],d=a[n+0],u=a[n+1],f=a[n+2],m=a[n+3];if(h!==m||o!==d||l!==u||c!==f){let v=o*d+l*u+c*f+h*m;v<0&&(d=-d,u=-u,f=-f,m=-m,v=-v);let g=1-s;if(v<.9995){let p=Math.acos(v),b=Math.sin(p);g=Math.sin(g*p)/b,s=Math.sin(s*p)/b,o=o*g+d*s,l=l*g+u*s,c=c*g+f*s,h=h*g+m*s}else{o=o*g+d*s,l=l*g+u*s,c=c*g+f*s,h=h*g+m*s;let p=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=p,l*=p,c*=p,h*=p}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,r,i,a,n){let s=r[i],o=r[i+1],l=r[i+2],c=r[i+3],h=a[n],d=a[n+1],u=a[n+2],f=a[n+3];return e[t]=s*f+c*h+o*u-l*d,e[t+1]=o*f+c*d+l*h-s*u,e[t+2]=l*f+c*u+s*d-o*h,e[t+3]=c*f-s*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(r/2),c=s(i/2),h=s(a/2),d=o(r/2),u=o(i/2),f=o(a/2);switch(n){case"XYZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"YXZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"ZXY":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"ZYX":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"YZX":this._x=d*c*h+l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h-d*u*f;break;case"XZY":this._x=d*c*h-l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h+d*u*f;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=r+s+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-o)*u,this._y=(a-l)*u,this._z=(n-i)*u}else if(r>s&&r>h){let u=2*Math.sqrt(1+r-s-h);this._w=(c-o)/u,this._x=.25*u,this._y=(i+n)/u,this._z=(a+l)/u}else if(s>h){let u=2*Math.sqrt(1+s-r-h);this._w=(a-l)/u,this._x=(i+n)/u,this._y=.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-r-s);this._w=(n-i)/u,this._x=(a+l)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=r*c+n*s+i*l-a*o,this._y=i*c+n*o+a*s-r*l,this._z=a*c+n*l+r*o-i*s,this._w=n*c-r*s-i*o-a*l,this._onChangeCallback(),this}slerp(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(r=-r,i=-i,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+r*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+r*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,r=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6]*i,this.y=a[1]*t+a[4]*r+a[7]*i,this.z=a[2]*t+a[5]*r+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,r=this.y,i=this.z,a=e.elements,n=1/(a[3]*t+a[7]*r+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*r+a[8]*i+a[12])*n,this.y=(a[1]*t+a[5]*r+a[9]*i+a[13])*n,this.z=(a[2]*t+a[6]*r+a[10]*i+a[14])*n,this}applyQuaternion(e){let t=this.x,r=this.y,i=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*i-s*r),c=2*(s*t-a*i),h=2*(a*r-n*t);return this.x=t+o*l+n*h-s*c,this.y=r+o*c+s*l-a*h,this.z=i+o*h+a*c-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,r=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*i,this.y=a[1]*t+a[5]*r+a[9]*i,this.z=a[2]*t+a[6]*r+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(at(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let r=e.x,i=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=i*o-a*s,this.y=a*n-r*o,this.z=r*s-i*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Es.copy(this).projectOnVector(e),this.sub(Es)}reflect(e){return this.sub(Es.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(at(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y,i=this.z-e.z;return t*t+r*r+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){let i=Math.sin(t)*e;return this.x=i*Math.sin(r),this.y=Math.cos(t)*e,this.z=i*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Es=new U,cl=new Wt,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,r,i,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,i,a,n,s,o,l)}set(e,t,r,i,a,n,s,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=s,c[3]=t,c[4]=a,c[5]=o,c[6]=r,c[7]=n,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,i=t.elements,a=this.elements,n=r[0],s=r[3],o=r[6],l=r[1],c=r[4],h=r[7],d=r[2],u=r[5],f=r[8],m=i[0],v=i[3],g=i[6],p=i[1],b=i[4],M=i[7],y=i[2],R=i[5],E=i[8];return a[0]=n*m+s*p+o*y,a[3]=n*v+s*b+o*R,a[6]=n*g+s*M+o*E,a[1]=l*m+c*p+h*y,a[4]=l*v+c*b+h*R,a[7]=l*g+c*M+h*E,a[2]=d*m+u*p+f*y,a[5]=d*v+u*b+f*R,a[8]=d*g+u*M+f*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],i=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8];return t*n*c-t*s*l-r*a*c+r*s*o+i*a*l-i*n*o}invert(){let e=this.elements,t=e[0],r=e[1],i=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=c*n-s*l,d=s*o-c*a,u=l*a-n*o,f=t*h+r*d+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return e[0]=h*m,e[1]=(i*l-c*r)*m,e[2]=(s*r-i*n)*m,e[3]=d*m,e[4]=(c*t-i*o)*m,e[5]=(i*a-s*t)*m,e[6]=u*m,e[7]=(r*o-l*t)*m,e[8]=(n*t-r*a)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,i,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(r*o,r*l,-r*(o*n+l*s)+n+e,-i*l,i*o,-i*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return Hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(As.makeScale(e,t)),this}rotate(e){return Hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(As.makeRotation(-e)),this}translate(e,t){return Hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(As.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let i=0;i<9;i++)if(t[i]!==r[i])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},As=new Qe,hl=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ul=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){let e={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===vt&&(a.r=Wr(a.r),a.g=Wr(a.g),a.b=Wr(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===vt&&(a.r=$i(a.r),a.g=$i(a.g),a.b=$i(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ti?Zn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Yn]:{primaries:t,whitePoint:i,transfer:Zn,toXYZ:hl,fromXYZ:ul,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:nr},outputColorSpaceConfig:{drawingBufferColorSpace:nr}},[nr]:{primaries:t,whitePoint:i,transfer:vt,toXYZ:hl,fromXYZ:ul,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:nr}}}),e}var ct=wd();function Wr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function $i(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ci,Ed=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ci===void 0&&(Ci=Jn("canvas")),Ci.width=e.width,Ci.height=e.height;let i=Ci.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),r=Ci}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jn("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),a=i.data;for(let n=0;n<a.length;n++)a[n]=Wr(a[n]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Wr(t[r]/255)*255):t[r]=Wr(t[r]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ad=0,s0=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let n=0,s=i.length;n<s;n++)i[n].isDataTexture?a.push(Rs(i[n].image)):a.push(Rs(i[n]))}else a=Rs(i);r.url=a}return t||(e.images[this.uuid]=r),r}};function Rs(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Ed.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Rd=0,Cs=new U,hr=class Gn extends yi{constructor(t=Gn.DEFAULT_IMAGE,r=Gn.DEFAULT_MAPPING,i=Ar,a=Ar,n=Gt,s=ri,o=Rr,l=sr,c=Gn.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=kr(),this.name="",this.source=new s0(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cs).x}get height(){return this.source.getSize(Cs).y}get depth(){return this.source.getSize(Cs).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let i=t[r];if(i===void 0){ke(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let a=this[r];if(a===void 0){ke(`Texture.setValues(): property '${r}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[r]=i}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kn:t.x=t.x-Math.floor(t.x);break;case Ar:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kn:t.y=t.y-Math.floor(t.y);break;case Ar:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hr.DEFAULT_IMAGE=null;hr.DEFAULT_MAPPING=Ec;hr.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,r=0,i=1){this.x=e,this.y=t,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,i){return this.x=e,this.y=t,this.z=r,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,i=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*r+n[8]*i+n[12]*a,this.y=n[1]*t+n[5]*r+n[9]*i+n[13]*a,this.z=n[2]*t+n[6]*r+n[10]*i+n[14]*a,this.w=n[3]*t+n[7]*r+n[11]*i+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,i,a,n=e.elements,s=n[0],o=n[4],l=n[8],c=n[1],h=n[5],d=n[9],u=n[2],f=n[6],m=n[10];if(Math.abs(o-c)<.01&&Math.abs(l-u)<.01&&Math.abs(d-f)<.01){if(Math.abs(o+c)<.1&&Math.abs(l+u)<.1&&Math.abs(d+f)<.1&&Math.abs(s+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(s+1)/2,p=(h+1)/2,b=(m+1)/2,M=(o+c)/4,y=(l+u)/4,R=(d+f)/4;return g>p&&g>b?g<.01?(r=0,i=.707106781,a=.707106781):(r=Math.sqrt(g),i=M/r,a=y/r):p>b?p<.01?(r=.707106781,i=0,a=.707106781):(i=Math.sqrt(p),r=M/i,a=R/i):b<.01?(r=.707106781,i=.707106781,a=0):(a=Math.sqrt(b),r=y/a,i=R/a),this.set(r,i,a,t),this}let v=Math.sqrt((f-d)*(f-d)+(l-u)*(l-u)+(c-o)*(c-o));return Math.abs(v)<.001&&(v=1),this.x=(f-d)/v,this.y=(l-u)/v,this.z=(c-o)/v,this.w=Math.acos((s+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(at(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cd=class extends yi{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let i=r.count;for(let a=0;a<i;a++)this.textures[a]=new hr({width:e,height:t,depth:r.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=r,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new s0(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pr=class extends Cd{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},Bc=class extends hr{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pd=class extends hr{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ye=class Hc{static{this.prototype.isMatrix4=!0}constructor(t,r,i,a,n,s,o,l,c,h,d,u,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,c,h,d,u,f,m,v,g)}set(t,r,i,a,n,s,o,l,c,h,d,u,f,m,v,g){let p=this.elements;return p[0]=t,p[4]=r,p[8]=i,p[12]=a,p[1]=n,p[5]=s,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hc().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,i=t.elements,a=1/Pi.setFromMatrixColumn(t,0).length(),n=1/Pi.setFromMatrixColumn(t,1).length(),s=1/Pi.setFromMatrixColumn(t,2).length();return r[0]=i[0]*a,r[1]=i[1]*a,r[2]=i[2]*a,r[3]=0,r[4]=i[4]*n,r[5]=i[5]*n,r[6]=i[6]*n,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,a=t.y,n=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=s*h,f=s*d,m=o*h,v=o*d;r[0]=l*h,r[4]=-l*d,r[8]=c,r[1]=f+m*c,r[5]=u-v*c,r[9]=-o*l,r[2]=v-u*c,r[6]=m+f*c,r[10]=s*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,v=c*d;r[0]=u+v*o,r[4]=m*o-f,r[8]=s*c,r[1]=s*d,r[5]=s*h,r[9]=-o,r[2]=f*o-m,r[6]=v+u*o,r[10]=s*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,v=c*d;r[0]=u-v*o,r[4]=-s*d,r[8]=m+f*o,r[1]=f+m*o,r[5]=s*h,r[9]=v-u*o,r[2]=-s*c,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let u=s*h,f=s*d,m=o*h,v=o*d;r[0]=l*h,r[4]=m*c-f,r[8]=u*c+v,r[1]=l*d,r[5]=v*c+u,r[9]=f*c-m,r[2]=-c,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let u=s*l,f=s*c,m=o*l,v=o*c;r[0]=l*h,r[4]=v-u*d,r[8]=m*d+f,r[1]=d,r[5]=s*h,r[9]=-o*h,r[2]=-c*h,r[6]=f*d+m,r[10]=u-v*d}else if(t.order==="XZY"){let u=s*l,f=s*c,m=o*l,v=o*c;r[0]=l*h,r[4]=-d,r[8]=c*h,r[1]=u*d+v,r[5]=s*h,r[9]=f*d-m,r[2]=m*d-f,r[6]=o*h,r[10]=v*d+u}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nd,t,Id)}lookAt(t,r,i){let a=this.elements;return ir.subVectors(t,r),ir.lengthSq()===0&&(ir.z=1),ir.normalize(),Zr.crossVectors(i,ir),Zr.lengthSq()===0&&(Math.abs(i.z)===1?ir.x+=1e-4:ir.z+=1e-4,ir.normalize(),Zr.crossVectors(i,ir)),Zr.normalize(),nn.crossVectors(ir,Zr),a[0]=Zr.x,a[4]=nn.x,a[8]=ir.x,a[1]=Zr.y,a[5]=nn.y,a[9]=ir.y,a[2]=Zr.z,a[6]=nn.z,a[10]=ir.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],v=i[6],g=i[10],p=i[14],b=i[3],M=i[7],y=i[11],R=i[15],E=a[0],_=a[4],S=a[8],P=a[12],L=a[1],I=a[5],V=a[9],K=a[13],D=a[2],q=a[6],re=a[10],X=a[14],ye=a[3],$=a[7],ee=a[11],se=a[15];return n[0]=s*E+o*L+l*D+c*ye,n[4]=s*_+o*I+l*q+c*$,n[8]=s*S+o*V+l*re+c*ee,n[12]=s*P+o*K+l*X+c*se,n[1]=h*E+d*L+u*D+f*ye,n[5]=h*_+d*I+u*q+f*$,n[9]=h*S+d*V+u*re+f*ee,n[13]=h*P+d*K+u*X+f*se,n[2]=m*E+v*L+g*D+p*ye,n[6]=m*_+v*I+g*q+p*$,n[10]=m*S+v*V+g*re+p*ee,n[14]=m*P+v*K+g*X+p*se,n[3]=b*E+M*L+y*D+R*ye,n[7]=b*_+M*I+y*q+R*$,n[11]=b*S+M*V+y*re+R*ee,n[15]=b*P+M*K+y*X+R*se,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15],b=l*f-c*u,M=o*f-c*d,y=o*u-l*d,R=s*f-c*h,E=s*u-l*h,_=s*d-o*h;return r*(v*b-g*M+p*y)-i*(m*b-g*R+p*E)+a*(m*M-v*R+p*_)-n*(m*y-v*E+g*_)}determinantAffine(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return r*(s*h-o*c)-i*(n*h-o*l)+a*(n*c-s*l)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=r,a[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],b=r*o-i*s,M=r*l-a*s,y=r*c-n*s,R=i*l-a*o,E=i*c-n*o,_=a*c-n*l,S=h*v-d*m,P=h*g-u*m,L=h*p-f*m,I=d*g-u*v,V=d*p-f*v,K=u*p-f*g,D=b*K-M*V+y*I+R*L-E*P+_*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/D;return t[0]=(o*K-l*V+c*I)*q,t[1]=(a*V-i*K-n*I)*q,t[2]=(v*_-g*E+p*R)*q,t[3]=(u*E-d*_-f*R)*q,t[4]=(l*L-s*K-c*P)*q,t[5]=(r*K-a*L+n*P)*q,t[6]=(g*y-m*_-p*M)*q,t[7]=(h*_-u*y+f*M)*q,t[8]=(s*V-o*L+c*S)*q,t[9]=(i*L-r*V-n*S)*q,t[10]=(m*E-v*y+p*b)*q,t[11]=(d*y-h*E-f*b)*q,t[12]=(o*P-s*I-l*S)*q,t[13]=(r*I-i*P+a*S)*q,t[14]=(v*M-m*R-g*b)*q,t[15]=(h*R-d*M+u*b)*q,this}scale(t){let r=this.elements,i=t.x,a=t.y,n=t.z;return r[0]*=i,r[4]*=a,r[8]*=n,r[1]*=i,r[5]*=a,r[9]*=n,r[2]*=i,r[6]*=a,r[10]*=n,r[3]*=i,r[7]*=a,r[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,a))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),a=Math.sin(r),n=1-i,s=t.x,o=t.y,l=t.z,c=n*s,h=n*o;return this.set(c*s+i,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+i,h*l-a*s,0,c*l-a*o,h*l+a*s,n*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,a,n,s){return this.set(1,i,n,0,t,1,s,0,r,a,1,0,0,0,0,1),this}compose(t,r,i){let a=this.elements,n=r._x,s=r._y,o=r._z,l=r._w,c=n+n,h=s+s,d=o+o,u=n*c,f=n*h,m=n*d,v=s*h,g=s*d,p=o*d,b=l*c,M=l*h,y=l*d,R=i.x,E=i.y,_=i.z;return a[0]=(1-(v+p))*R,a[1]=(f+y)*R,a[2]=(m-M)*R,a[3]=0,a[4]=(f-y)*E,a[5]=(1-(u+p))*E,a[6]=(g+b)*E,a[7]=0,a[8]=(m+M)*_,a[9]=(g-b)*_,a[10]=(1-(u+v))*_,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,r,i){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),r.identity(),this;let s=Pi.set(a[0],a[1],a[2]).length(),o=Pi.set(a[4],a[5],a[6]).length(),l=Pi.set(a[8],a[9],a[10]).length();n<0&&(s=-s),pr.copy(this);let c=1/s,h=1/o,d=1/l;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=h,pr.elements[5]*=h,pr.elements[6]*=h,pr.elements[8]*=d,pr.elements[9]*=d,pr.elements[10]*=d,r.setFromRotationMatrix(pr),i.x=s,i.y=o,i.z=l,this}makePerspective(t,r,i,a,n,s,o=_r,l=!1){let c=this.elements,h=2*n/(r-t),d=2*n/(i-a),u=(r+t)/(r-t),f=(i+a)/(i-a),m,v;if(l)m=n/(s-n),v=s*n/(s-n);else if(o===_r)m=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===Ba)m=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,r,i,a,n,s,o=_r,l=!1){let c=this.elements,h=2/(r-t),d=2/(i-a),u=-(r+t)/(r-t),f=-(i+a)/(i-a),m,v;if(l)m=1/(s-n),v=s/(s-n);else if(o===_r)m=-2/(s-n),v=-(s+n)/(s-n);else if(o===Ba)m=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<16;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Pi=new U,pr=new Ye,Nd=new U(0,0,0),Id=new U(1,1,1),Zr=new U,nn=new U,ir=new U,dl=new Ye,fl=new Wt,Vt=class Gc{constructor(t=0,r=0,i=0,a=Gc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,a=this._order){return this._x=t,this._y=r,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],f=a[10];switch(r){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dl,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return fl.setFromEuler(this),this.setFromQuaternion(fl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vt.DEFAULT_ORDER="XYZ";var o0=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ld=0,pl=new U,Ni=new Wt,zr=new Ye,sn=new U,ga=new U,Dd=new U,Ud=new Wt,ml=new U(1,0,0),gl=new U(0,1,0),vl=new U(0,0,1),_l={type:"added"},Od={type:"removed"},Ii={type:"childadded",child:null},Ps={type:"childremoved",child:null},Zt=class Vn extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vn.DEFAULT_UP.clone();let t=new U,r=new Vt,i=new Wt,a=new U(1,1,1);function n(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(n),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Qe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new o0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Ni.setFromAxisAngle(t,r),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,r){return Ni.setFromAxisAngle(t,r),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(ml,t)}rotateY(t){return this.rotateOnAxis(gl,t)}rotateZ(t){return this.rotateOnAxis(vl,t)}translateOnAxis(t,r){return pl.copy(t).applyQuaternion(this.quaternion),this.position.add(pl.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(ml,t)}translateY(t){return this.translateOnAxis(gl,t)}translateZ(t){return this.translateOnAxis(vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zr.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?sn.copy(t):sn.set(t,r,i);let a=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zr.lookAt(ga,sn,this.up):zr.lookAt(sn,ga,this.up),this.quaternion.setFromRotationMatrix(zr),a&&(zr.extractRotation(a.matrixWorld),Ni.setFromRotationMatrix(zr),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(je("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_l),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(Od),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zr.multiply(t.parent.matrixWorld)),t.applyMatrix4(zr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_l),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,a=this.children.length;i<a;i++){let n=this.children[i].getObjectByProperty(t,r);if(n!==void 0)return n}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,t,Dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,Ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,i=t.y,a=t.z,n=this.matrix.elements;n[12]+=r-n[0]*r-n[4]*i-n[8]*a,n[13]+=i-n[1]*r-n[5]*i-n[9]*a,n[14]+=a-n[2]*r-n[6]*i-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r,i=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),r===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,i)}}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),u=s(t.skeletons),f=s(t.animations),m=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=a,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new U(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fd={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let m of e.hand.values()){let v=t.getJointPose(m,r),g=this._getHandJoint(l,m);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=.02,f=.005;l.inputState.pinching&&d>u+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Fd)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Yt;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},Vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jr={h:0,s:0,l:0},on={h:0,s:0,l:0};function Is(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var He=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,r,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=r,ct.colorSpaceToWorking(this,i),this}setHSL(e,t,r,i=ct.workingColorSpace){if(e=i0(e,1),t=at(t,0,1),r=at(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,n=2*r-a;this.r=Is(n,a,e+1/3),this.g=Is(n,a,e),this.b=Is(n,a,e-1/3)}return ct.colorSpaceToWorking(this,i),this}setStyle(e,t=nr){function r(a){a!==void 0&&parseFloat(a)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=i[1],s=i[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nr){let r=Vc[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nr){return ct.workingToColorSpace(qt.copy(this),e),Math.round(at(qt.r*255,0,255))*65536+Math.round(at(qt.g*255,0,255))*256+Math.round(at(qt.b*255,0,255))}getHexString(e=nr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(qt.copy(this),t);let r=qt.r,i=qt.g,a=qt.b,n=Math.max(r,i,a),s=Math.min(r,i,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=c<=.5?h/(n+s):h/(2-n-s),n){case r:o=(i-a)/h+(i<a?6:0);break;case i:o=(a-r)/h+2;break;case a:o=(r-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=nr){ct.workingToColorSpace(qt.copy(this),e);let t=qt.r,r=qt.g,i=qt.b;return e!==nr?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(Jr),this.setHSL(Jr.h+e,Jr.s+t,Jr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Jr),e.getHSL(on);let r=Ia(Jr.h,on.h,t),i=Ia(Jr.s,on.s,t),a=Ia(Jr.l,on.l,t);return this.setHSL(r,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*i,this.g=a[1]*t+a[4]*r+a[7]*i,this.b=a[2]*t+a[5]*r+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new He;He.NAMES=Vc;var zd=class Wc{constructor(t,r=1,i=1e3){this.isFog=!0,this.name="",this.color=new He(t),this.near=r,this.far=i}clone(){return new Wc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bd=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mr=new U,Br=new U,Ls=new U,Hr=new U,Li=new U,Di=new U,xl=new U,Ds=new U,Us=new U,Os=new U,Fs=new Rt,zs=new Rt,Bs=new Rt,Yi=class Zi{constructor(t=new U,r=new U,i=new U){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,a){a.subVectors(i,r),mr.subVectors(t,r),a.cross(mr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,r,i,a,n){mr.subVectors(a,r),Br.subVectors(i,r),Ls.subVectors(t,r);let s=mr.dot(mr),o=mr.dot(Br),l=mr.dot(Ls),c=Br.dot(Br),h=Br.dot(Ls),d=s*c-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(s*h-o*l)*u;return n.set(1-f-m,m,f)}static containsPoint(t,r,i,a){return this.getBarycoord(t,r,i,a,Hr)===null?!1:Hr.x>=0&&Hr.y>=0&&Hr.x+Hr.y<=1}static getInterpolation(t,r,i,a,n,s,o,l){return this.getBarycoord(t,r,i,a,Hr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Hr.x),l.addScaledVector(s,Hr.y),l.addScaledVector(o,Hr.z),l)}static getInterpolatedAttribute(t,r,i,a,n,s){return Fs.setScalar(0),zs.setScalar(0),Bs.setScalar(0),Fs.fromBufferAttribute(t,r),zs.fromBufferAttribute(t,i),Bs.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Fs,n.x),s.addScaledVector(zs,n.y),s.addScaledVector(Bs,n.z),s}static isFrontFacing(t,r,i,a){return mr.subVectors(i,r),Br.subVectors(t,r),mr.cross(Br).dot(a)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,a){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,r,i,a){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mr.subVectors(this.c,this.b),Br.subVectors(this.a,this.b),mr.cross(Br).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Zi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return Zi.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,a,n){return Zi.getInterpolation(t,this.a,this.b,this.c,r,i,a,n)}containsPoint(t){return Zi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Zi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,a=this.b,n=this.c,s,o;Li.subVectors(a,i),Di.subVectors(n,i),Ds.subVectors(t,i);let l=Li.dot(Ds),c=Di.dot(Ds);if(l<=0&&c<=0)return r.copy(i);Us.subVectors(t,a);let h=Li.dot(Us),d=Di.dot(Us);if(h>=0&&d<=h)return r.copy(a);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),r.copy(i).addScaledVector(Li,s);Os.subVectors(t,n);let f=Li.dot(Os),m=Di.dot(Os);if(m>=0&&f<=m)return r.copy(n);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),r.copy(i).addScaledVector(Di,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return xl.subVectors(n,a),o=(d-h)/(d-h+(f-m)),r.copy(a).addScaledVector(xl,o);let p=1/(g+v+u);return s=v*p,o=u*p,r.copy(i).addScaledVector(Li,s).addScaledVector(Di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(gr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(gr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=gr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,gr):gr.fromBufferAttribute(a,n),gr.applyMatrix4(e.matrixWorld),this.expandByPoint(gr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ln.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ln.copy(r.boundingBox)),ln.applyMatrix4(e.matrixWorld),this.union(ln)}let i=e.children;for(let a=0,n=i.length;a<n;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gr),gr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(va),cn.subVectors(this.max,va),Ui.subVectors(e.a,va),Oi.subVectors(e.b,va),Fi.subVectors(e.c,va),Kr.subVectors(Oi,Ui),$r.subVectors(Fi,Oi),mi.subVectors(Ui,Fi);let t=[0,-Kr.z,Kr.y,0,-$r.z,$r.y,0,-mi.z,mi.y,Kr.z,0,-Kr.x,$r.z,0,-$r.x,mi.z,0,-mi.x,-Kr.y,Kr.x,0,-$r.y,$r.x,0,-mi.y,mi.x,0];return!Hs(t,Ui,Oi,Fi,cn)||(t=[1,0,0,0,1,0,0,0,1],!Hs(t,Ui,Oi,Fi,cn))?!1:(hn.crossVectors(Kr,$r),t=[hn.x,hn.y,hn.z],Hs(t,Ui,Oi,Fi,cn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gr=[new U,new U,new U,new U,new U,new U,new U,new U],gr=new U,ln=new Mi,Ui=new U,Oi=new U,Fi=new U,Kr=new U,$r=new U,mi=new U,va=new U,cn=new U,hn=new U,gi=new U;function Hs(e,t,r,i,a){for(let n=0,s=e.length-3;n<=s;n+=3){gi.fromArray(e,n);let o=a.x*Math.abs(gi.x)+a.y*Math.abs(gi.y)+a.z*Math.abs(gi.z),l=t.dot(gi),c=r.dot(gi),h=i.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Nt=new U,un=new ge,Hd=0,or=class extends yi{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Oc,this.updateRanges=[],this.gpuType=vr,this.version=0,this._normalizationScale=e!==void 0?$n(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXY(t,un.x,un.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):a0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):n0(e,this.array)}},kc=class extends or{constructor(e,t,r){super(new Uint16Array(e),t,r)}},Xc=class extends or{constructor(e,t,r){super(new Uint32Array(e),t,r)}},We=class extends or{constructor(e,t,r){super(new Float32Array(e),t,r)}},Gd=new Mi,_a=new U,Gs=new U,na=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):Gd.setFromPoints(e).getCenter(r);let i=0;for(let a=0,n=e.length;a<n;a++)i=Math.max(i,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);let t=_a.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(_a,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(Gs)),this.expandByPoint(_a.copy(e.center).sub(Gs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vd=0,lr=new Ye,Vs=new Zt,zi=new U,ar=new Mi,xa=new Mi,zt=new U,_t=class jc extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?Xc:kc)(t,1):this.index=t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new Qe().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return lr.makeRotationFromQuaternion(t),this.applyMatrix4(lr),this}rotateX(t){return lr.makeRotationX(t),this.applyMatrix4(lr),this}rotateY(t){return lr.makeRotationY(t),this.applyMatrix4(lr),this}rotateZ(t){return lr.makeRotationZ(t),this.applyMatrix4(lr),this}translate(t,r,i){return lr.makeTranslation(t,r,i),this.applyMatrix4(lr),this}scale(t,r,i){return lr.makeScale(t,r,i),this.applyMatrix4(lr),this}lookAt(t){return Vs.lookAt(t),Vs.updateMatrix(),this.applyMatrix4(Vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(t.length,r.count);for(let a=0;a<i;a++){let n=t[a];r.setXYZ(a,n.x,n.y,n.z||0)}t.length>r.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,a=r.length;i<a;i++){let n=r[i];ar.setFromBufferAttribute(n),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,ar.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,ar.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(ar.min),this.boundingBox.expandByPoint(ar.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new na);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(ar.setFromBufferAttribute(t),r)for(let n=0,s=r.length;n<s;n++){let o=r[n];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(ar.min,xa.min),ar.expandByPoint(zt),zt.addVectors(ar.max,xa.max),ar.expandByPoint(zt)):(ar.expandByPoint(xa.min),ar.expandByPoint(xa.max))}ar.getCenter(i);let a=0;for(let n=0,s=t.count;n<s;n++)zt.fromBufferAttribute(t,n),a=Math.max(a,i.distanceToSquared(zt));if(r)for(let n=0,s=r.length;n<s;n++){let o=r[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zt.fromBufferAttribute(o,c),l&&(zi.fromBufferAttribute(t,c),zt.add(zi)),a=Math.max(a,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,a=r.normal,n=r.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new or(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new U,l[P]=new U;let h=new U,d=new U,u=new U,f=new ge,m=new ge,v=new ge,g=new U,p=new U;function b(P,L,I){c[P]=c[L]=c[I]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,L),u.fromBufferAttribute(i,I),f.fromBufferAttribute(n,P),m.fromBufferAttribute(n,L),v.fromBufferAttribute(n,I),d.sub(h),u.sub(h),m.sub(f),v.sub(f);let V=1/(m.x*v.y-v.x*m.y);isFinite(V)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(V),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(V),o[P].add(g),o[L].add(g),o[I].add(g),l[P].add(p),l[L].add(p),l[I].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,L=M.length;P<L;++P){let I=M[P],V=I.start,K=I.count;for(let D=V,q=V+K;D<q;D+=3)b(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new U,R=new U,E=new U,_=new U;function S(P){E.fromBufferAttribute(a,P),_.copy(E);let L=o[P];y.copy(L),y.sub(E.multiplyScalar(E.dot(L))).normalize(),R.crossVectors(_,L);let I=R.dot(l[P])<0?-1:1;s.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,L=i.count;P<L;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==r.count)i=new or(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let a=new U,n=new U,s=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);a.fromBufferAttribute(r,m),n.fromBufferAttribute(r,v),s.fromBufferAttribute(r,g),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=r.count;u<f;u+=3)a.fromBufferAttribute(r,u+0),n.fromBufferAttribute(r,u+1),s.fromBufferAttribute(r,u+2),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)zt.fromBufferAttribute(t,r),zt.normalize(),t.setXYZ(r,zt.x,zt.y,zt.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new or(u,h,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new jc,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=t(l,i);r.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];r.addGroup(c.start,c.count,c.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(a[l]=h,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let a=t.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(r))}let n=t.morphAttributes;for(let c in n){let h=[],d=n[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(r));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wd=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=kr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[r+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let r=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(r,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let r={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}};function bl(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=kr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var $t=new U,yl=class qc{constructor(t,r,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=r,this.offset=i,this.normalized=a,this._normalizationScale=t!==void 0?$n(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let r=0,i=this.data.count;r<i;r++)$t.fromBufferAttribute(this,r),$t.applyMatrix4(t),this.setXYZ(r,$t.x,$t.y,$t.z);return this}applyNormalMatrix(t){for(let r=0,i=this.count;r<i;r++)$t.fromBufferAttribute(this,r),$t.applyNormalMatrix(t),this.setXYZ(r,$t.x,$t.y,$t.z);return this}transformDirection(t){for(let r=0,i=this.count;r<i;r++)$t.fromBufferAttribute(this,r),$t.transformDirection(t),this.setXYZ(r,$t.x,$t.y,$t.z);return this}getComponent(t,r){let i=this.array[t*this.data.stride+this.offset+r];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,r,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+r]=i,this}setX(t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset]=r,this}setY(t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+1]=r,this}setZ(t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+2]=r,this}setW(t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+3]=r,this}getX(t){let r=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(r=this._denormalize(r)),r}getY(t){let r=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(r=this._denormalize(r)),r}getZ(t){let r=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(r=this._denormalize(r)),r}getW(t){let r=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(r=this._denormalize(r)),r}setXY(t,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(r=this._normalize(r),i=this._normalize(i)),this.data.array[t+0]=r,this.data.array[t+1]=i,this}setXYZ(t,r,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(r=this._normalize(r),i=this._normalize(i),a=this._normalize(a)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,r,i,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(r=this._normalize(r),i=this._normalize(i),a=this._normalize(a),n=this._normalize(n)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){Kn("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return new or(new this.array.constructor(r),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Kn("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let r=this._normalizationScale;return r!==void 0?Math.max(t/r,-1):a0(t,this.data.array)}_normalize(t){let r=this._normalizationScale;return r!==void 0?Math.round(t*r):n0(t,this.data.array)}},Ws=new U,kd=new U,Xd=new Qe,ei=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=Ws.subVectors(r,t).cross(kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let i=e.delta(Ws),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return r===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Xd.getNormalMatrix(e),i=this.coplanarPoint(Ws).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jd=0,Xr=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Pa,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=xc,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector2&&r&&r.isVector2||i&&i.isEuler&&r&&r.isEuler||i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=i(e.textures),n=i(e.images);a.length>0&&(r.textures=a),n.length>0&&(r.images=n)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new ei().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new ge().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yc=class extends Xr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bi,ba=new U,Hi=new U,Gi=new U,Vi=new ge,ya=new ge,Zc=new Ye,dn=new U,Ma=new U,fn=new U,Ml=new ge,ks=new ge,Sl=new ge,qd=class extends Zt{constructor(e=new Yc){if(super(),this.isSprite=!0,this.type="Sprite",Bi===void 0){Bi=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Wd(t,5);Bi.setIndex([0,1,2,0,2,3]),Bi.setAttribute("position",new yl(r,3,0,!1)),Bi.setAttribute("uv",new yl(r,2,3,!1))}this.geometry=Bi,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),Zc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Gi.z);let r=this.material.rotation,i,a;r!==0&&(a=Math.cos(r),i=Math.sin(r));let n=this.center;pn(dn.set(-.5,-.5,0),Gi,n,Hi,i,a),pn(Ma.set(.5,-.5,0),Gi,n,Hi,i,a),pn(fn.set(.5,.5,0),Gi,n,Hi,i,a),Ml.set(0,0),ks.set(1,0),Sl.set(1,1);let s=e.ray.intersectTriangle(dn,Ma,fn,!1,ba);if(s===null&&(pn(Ma.set(-.5,.5,0),Gi,n,Hi,i,a),ks.set(0,1),s=e.ray.intersectTriangle(dn,fn,Ma,!1,ba),s===null))return;let o=e.ray.origin.distanceTo(ba);o<e.near||o>e.far||t.push({distance:o,point:ba.clone(),uv:Yi.getInterpolation(ba,dn,Ma,fn,Ml,ks,Sl,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function pn(e,t,r,i,a,n){Vi.subVectors(e,r).addScalar(.5).multiply(i),a!==void 0?(ya.x=n*Vi.x-a*Vi.y,ya.y=a*Vi.x+n*Vi.y):ya.copy(Vi),e.copy(t),e.x+=ya.x,e.y+=ya.y,e.applyMatrix4(Zc)}var Vr=new U,Xs=new U,mn=new U,gn=new U,l0=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vr.copy(this.origin).addScaledVector(this.direction,t),Vr.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){Xs.copy(e).add(t).multiplyScalar(.5),mn.copy(t).sub(e).normalize(),gn.copy(this.origin).sub(Xs);let a=e.distanceTo(t)*.5,n=-this.direction.dot(mn),s=gn.dot(this.direction),o=-gn.dot(mn),l=gn.lengthSq(),c=Math.abs(1-n*n),h,d,u,f;if(c>0)if(h=n*o-s,d=n*s-o,f=a*c,h>=0)if(d>=-f)if(d<=f){let m=1/c;h*=m,d*=m,u=h*(h+n*d+2*s)+d*(n*h+d+2*o)+l}else d=a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d=-a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d<=-f?(h=Math.max(0,-(-n*a+s)),d=h>0?-a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+l):d<=f?(h=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(h=Math.max(0,-(n*a+s)),d=h>0?a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+l);else d=n>0?-a:a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Xs).addScaledVector(mn,d),u}intersectSphere(e,t){if(e.radius<0)return null;Vr.subVectors(e.center,this.origin);let r=Vr.dot(this.direction),i=Vr.dot(Vr)-r*r,a=e.radius*e.radius;if(i>a)return null;let n=Math.sqrt(a-i),s=r-n,o=r+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(r=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(r=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),c>=0?(a=(e.min.y-d.y)*c,n=(e.max.y-d.y)*c):(a=(e.max.y-d.y)*c,n=(e.min.y-d.y)*c),r>n||a>i||((a>r||isNaN(r))&&(r=a),(n<i||isNaN(i))&&(i=n),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,Vr)!==null}intersectTriangle(e,t,r,i,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,c=s.z,h=e.x-n.x,d=e.y-n.y,u=e.z-n.z,f=t.x-n.x,m=t.y-n.y,v=t.z-n.z,g=r.x-n.x,p=r.y-n.y,b=r.z-n.z,M=Math.abs(o),y=Math.abs(l),R=Math.abs(c),E,_,S,P,L,I,V,K,D,q,re,X;if(M>=y&&M>=R?(S=o,I=h,D=f,X=g,o>=0?(E=l,_=c,P=d,L=u,V=m,K=v,q=p,re=b):(E=c,_=l,P=u,L=d,V=v,K=m,q=b,re=p)):y>=R?(S=l,I=d,D=m,X=p,l>=0?(E=c,_=o,P=u,L=h,V=v,K=f,q=b,re=g):(E=o,_=c,P=h,L=u,V=f,K=v,q=g,re=b)):(S=c,I=u,D=v,X=b,c>=0?(E=o,_=l,P=h,L=d,V=f,K=m,q=g,re=p):(E=l,_=o,P=d,L=h,V=m,K=f,q=p,re=g)),S===0)return null;let ye=E/S,$=_/S,ee=1/S,se=P-ye*I,Ee=L-$*I,Q=V-ye*D,ae=K-$*D,Pe=q-ye*X,Ie=re-$*X,Ne=Pe*ae-Ie*Q,ve=se*Ie-Ee*Pe,Ze=Q*Ee-ae*se;if(i){if(Ne<0||ve<0||Ze<0)return null}else if((Ne<0||ve<0||Ze<0)&&(Ne>0||ve>0||Ze>0))return null;let st=Ne+ve+Ze;if(st===0)return null;let Se=ee*(Ne*I+ve*D+Ze*X);return(st>0?Se<0:Se>0)?null:this.at(Se/st,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends Xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=Yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tl=new Ye,vi=new l0,vn=new na,wl=new U,_n=new U,xn=new U,bn=new U,js=new U,yn=new U,El=new U,Mn=new U,Dt=class extends Zt{constructor(e=new _t,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}getVertexPosition(e,t){let r=this.geometry,i=r.attributes.position,a=r.morphAttributes.position,n=r.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(a&&s){yn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let c=s[o],h=a[o];c!==0&&(js.fromBufferAttribute(h,e),n?yn.addScaledVector(js,c):yn.addScaledVector(js.sub(t),c))}t.add(yn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),vn.copy(r.boundingSphere),vn.applyMatrix4(a),vi.copy(e.ray).recast(e.near),!(vn.containsPoint(vi.origin)===!1&&(vi.intersectSphere(vn,wl)===null||vi.origin.distanceToSquared(wl)>(e.far-e.near)**2))&&(Tl.copy(a).invert(),vi.copy(e.ray).applyMatrix4(Tl),!(r.boundingBox!==null&&vi.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,r){let i,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,m=d.length;f<m;f++){let v=d[f],g=n[v.materialIndex],p=Math.max(v.start,u.start),b=Math.min(s.count,Math.min(v.start+v.count,u.start+u.count));for(let M=p,y=b;M<y;M+=3){let R=s.getX(M),E=s.getX(M+1),_=s.getX(M+2);i=Sn(this,g,e,r,l,c,h,R,E,_),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{let f=Math.max(0,u.start),m=Math.min(s.count,u.start+u.count);for(let v=f,g=m;v<g;v+=3){let p=s.getX(v),b=s.getX(v+1),M=s.getX(v+2);i=Sn(this,n,e,r,l,c,h,p,b,M),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,m=d.length;f<m;f++){let v=d[f],g=n[v.materialIndex],p=Math.max(v.start,u.start),b=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let M=p,y=b;M<y;M+=3){let R=M,E=M+1,_=M+2;i=Sn(this,g,e,r,l,c,h,R,E,_),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{let f=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let v=f,g=m;v<g;v+=3){let p=v,b=v+1,M=v+2;i=Sn(this,n,e,r,l,c,h,p,b,M),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}}};function Yd(e,t,r,i,a,n,s,o){let l;if(t.side===Lt?l=i.intersectTriangle(s,n,a,!0,o):l=i.intersectTriangle(a,n,s,t.side===ai,o),l===null)return null;Mn.copy(o),Mn.applyMatrix4(e.matrixWorld);let c=r.ray.origin.distanceTo(Mn);return c<r.near||c>r.far?null:{distance:c,point:Mn.clone(),object:e}}function Sn(e,t,r,i,a,n,s,o,l,c){e.getVertexPosition(o,_n),e.getVertexPosition(l,xn),e.getVertexPosition(c,bn);let h=Yd(e,t,r,i,_n,xn,bn,El);if(h){let d=new U;Yi.getBarycoord(El,_n,xn,bn,d),a&&(h.uv=Yi.getInterpolatedAttribute(a,o,l,c,d,new ge)),n&&(h.uv1=Yi.getInterpolatedAttribute(n,o,l,c,d,new ge)),s&&(h.normal=Yi.getInterpolatedAttribute(s,o,l,c,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Yi.getNormal(_n,xn,bn,u.normal),h.face=u,h.barycoord=d}return h}var Xa=class extends hr{constructor(e=null,t=1,r=1,i,a,n,s,o,l=Ht,c=Ht,h,d){super(null,n,s,o,l,c,i,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ho=class extends or{constructor(e,t,r,i=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wi=new Ye,Al=new Ye,Tn=[],Rl=new Mi,Zd=new Ye,Sa=new Dt,Ta=new na,Jd=class extends Dt{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ho(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<r;i++)this.setMatrixAt(i,Zd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Wi),Rl.copy(e.boundingBox).applyMatrix4(Wi),this.boundingBox.union(Rl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new na),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Wi),Ta.copy(e.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=r.length+1,n=e*a+1;for(let s=0;s<r.length;s++)r[s]=i[n+s]}raycast(e,t){let r=this.matrixWorld,i=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(r),e.ray.intersectsSphere(Ta)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Wi),Al.multiplyMatrices(r,Wi),Sa.matrixWorld=Al,Sa.raycast(e,Tn);for(let n=0,s=Tn.length;n<s;n++){let o=Tn[n];o.instanceId=a,o.object=this,t.push(o)}Tn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let r=t.morphTargetInfluences,i=r.length+1;this.morphTexture===null&&(this.morphTexture=new Xa(new Float32Array(i*this.count),i,this.count,Qo,vr));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<r.length;l++)n+=r[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=i*e;return a[o]=s,a.set(r,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_i=new na,Kd=new ge(.5,.5),wn=new U,Ga=class{constructor(e=new ei,t=new ei,r=new ei,i=new ei,a=new ei,n=new ei){this.planes=[e,t,r,i,a,n]}set(e,t,r,i,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=_r,r=!1){let i=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],h=a[5],d=a[6],u=a[7],f=a[8],m=a[9],v=a[10],g=a[11],p=a[12],b=a[13],M=a[14],y=a[15];if(i[0].setComponents(l-n,u-c,g-f,y-p).normalize(),i[1].setComponents(l+n,u+c,g+f,y+p).normalize(),i[2].setComponents(l+s,u+h,g+m,y+b).normalize(),i[3].setComponents(l-s,u-h,g-m,y-b).normalize(),r)i[4].setComponents(o,d,v,M).normalize(),i[5].setComponents(l-o,u-d,g-v,y-M).normalize();else if(i[4].setComponents(l-o,u-d,g-v,y-M).normalize(),t===_r)i[5].setComponents(l+o,u+d,g+v,y+M).normalize();else if(t===Ba)i[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);let t=Kd.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(wn.x=i.normal.x>0?e.max.x:e.min.x,wn.y=i.normal.y>0?e.max.y:e.min.y,wn.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cl=new Ye,$d=class Jc{constructor(){this.coordinateSystem=_r,this._frustums=[],this._count=0}setFromArrayCamera(t){let r=t.cameras,i=this._frustums;for(let a=0;a<r.length;a++){let n=r[a];Cl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i[a]===void 0&&(i[a]=new Ga),i[a].setFromProjectionMatrix(Cl,n.coordinateSystem,n.reversedDepth)}return this._count=r.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsBox(t))return!0;return!1}containsPoint(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let r=this._frustums,i=t._frustums;for(let a=0;a<t._count;a++)r[a]===void 0&&(r[a]=new Ga),r[a].copy(i[a]);return this._count=t._count,this}clone(){return new Jc().copy(this)}},Kc=class extends Xr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pl=new Ye,Go=new l0,En=new na,An=new U,Qd=class extends Zt{constructor(e=new _t,t=new Kc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,n=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),En.copy(r.boundingSphere),En.applyMatrix4(i),En.radius+=a,e.ray.intersectsSphere(En)===!1)return;Pl.copy(i).invert(),Go.copy(e.ray).applyMatrix4(Pl);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=r.index,c=r.attributes.position;if(l!==null){let h=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=h,f=d;u<f;u++){let m=l.getX(u);An.fromBufferAttribute(c,m),Nl(An,m,o,i,e,t,this)}}else{let h=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let u=h,f=d;u<f;u++)An.fromBufferAttribute(c,u),Nl(An,u,o,i,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}};function Nl(e,t,r,i,a,n,s){let o=Go.distanceSqToPoint(e);if(o<r){let l=new U;Go.closestPointToPoint(e,l),l.applyMatrix4(i);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;n.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var $c=class extends hr{constructor(e=[],t=Qi,r,i,a,n,s,o,l,c){super(e,t,r,i,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ef=class extends hr{constructor(e,t,r,i,a,n,s,o,l){super(e,t,r,i,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ra=class extends hr{constructor(e,t,r=Nr,i,a,n,s=Ht,o=Ht,l,c=ni,h=1){if(c!==ni&&c!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,a,n,s,o,c,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new s0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qc=class extends ra{constructor(e,t=Nr,r=Qi,i,a,n=Ht,s=Ht,o,l=ni){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,r,i,a,n,s,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eh=class extends hr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xr=class th extends _t{constructor(t=1,r=1,i=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,r,t,s,n,0),m("z","y","x",1,-1,i,r,-t,s,n,1),m("x","z","y",1,1,t,i,r,a,s,2),m("x","z","y",1,-1,t,i,-r,a,s,3),m("x","y","z",1,-1,t,r,i,a,n,4),m("x","y","z",-1,-1,t,r,-i,a,n,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function m(v,g,p,b,M,y,R,E,_,S,P){let L=y/_,I=R/S,V=y/2,K=R/2,D=E/2,q=_+1,re=S+1,X=0,ye=0,$=new U;for(let ee=0;ee<re;ee++){let se=ee*I-K;for(let Ee=0;Ee<q;Ee++){let Q=Ee*L-V;$[v]=Q*b,$[g]=se*M,$[p]=D,c.push($.x,$.y,$.z),$[v]=0,$[g]=0,$[p]=E>0?1:-1,h.push($.x,$.y,$.z),d.push(Ee/_),d.push(1-ee/S),X+=1}}for(let ee=0;ee<S;ee++)for(let se=0;se<_;se++){let Ee=u+se+q*ee,Q=u+se+q*(ee+1),ae=u+(se+1)+q*(ee+1),Pe=u+(se+1)+q*ee;l.push(Ee,Q,Pe),l.push(Q,ae,Pe),ye+=6}o.addGroup(f,ye,P),f+=ye,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new th(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tf=class rh extends _t{constructor(t=1,r=1,i=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:r,capSegments:i,radialSegments:a,heightSegments:n},r=Math.max(0,r),i=Math.max(1,Math.floor(i)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],c=[],h=r/2,d=Math.PI/2*t,u=r,f=2*d+u,m=i*2+n,v=a+1,g=new U,p=new U;for(let b=0;b<=m;b++){let M=0,y=0,R=0,E=0;if(b<=i){let P=b/i,L=P*Math.PI/2;y=-h-t*Math.cos(L),R=t*Math.sin(L),E=-t*Math.cos(L),M=P*d}else if(b<=i+n){let P=(b-i)/n;y=-h+P*r,R=t,E=0,M=d+P*u}else{let P=(b-i-n)/i,L=P*Math.PI/2;y=h+t*Math.sin(L),R=t*Math.cos(L),E=t*Math.sin(L),M=d+u+P*d}let _=Math.max(0,Math.min(1,M/f)),S=0;b===0?S=.5/a:b===m&&(S=-.5/a);for(let P=0;P<=a;P++){let L=P/a,I=L*Math.PI*2,V=Math.sin(I),K=Math.cos(I);p.x=-R*K,p.y=y,p.z=R*V,o.push(p.x,p.y,p.z),g.set(-R*K,E,R*V),g.normalize(),l.push(g.x,g.y,g.z),c.push(L+S,_)}if(b>0){let P=(b-1)*v;for(let L=0;L<a;L++){let I=P+L,V=P+L+1,K=b*v+L,D=b*v+L+1;s.push(I,V,K),s.push(V,D,K)}}}this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rh(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},c0=class ih extends _t{constructor(t=1,r=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:r,thetaStart:i,thetaLength:a},r=Math.max(3,r);let n=[],s=[],o=[],l=[],c=new U,h=new ge;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=r;d++,u+=3){let f=i+d/r*a;c.x=t*Math.cos(f),c.y=t*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/t+1)/2,h.y=(s[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=r;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ih(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oi=class ah extends _t{constructor(t=1,r=1,i=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),n=Math.floor(n);let h=[],d=[],u=[],f=[],m=0,v=[],g=i/2,p=0;b(),s===!1&&(t>0&&M(!0),r>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(f,2));function b(){let y=new U,R=new U,E=0,_=(r-t)/i;for(let S=0;S<=n;S++){let P=[],L=S/n,I=L*(r-t)+t;for(let V=0;V<=a;V++){let K=V/a,D=K*l+o,q=Math.sin(D),re=Math.cos(D);R.x=I*q,R.y=-L*i+g,R.z=I*re,d.push(R.x,R.y,R.z),y.set(q,_,re).normalize(),u.push(y.x,y.y,y.z),f.push(K,1-L),P.push(m++)}v.push(P)}for(let S=0;S<a;S++)for(let P=0;P<n;P++){let L=v[P][S],I=v[P+1][S],V=v[P+1][S+1],K=v[P][S+1];(t>0||P!==0)&&(h.push(L,I,K),E+=3),(r>0||P!==n-1)&&(h.push(I,V,K),E+=3)}c.addGroup(p,E,0),p+=E}function M(y){let R=m,E=new ge,_=new U,S=0,P=y===!0?t:r,L=y===!0?1:-1;for(let V=1;V<=a;V++)d.push(0,g*L,0),u.push(0,L,0),f.push(.5,.5),m++;let I=m;for(let V=0;V<=a;V++){let K=V/a*l+o,D=Math.cos(K),q=Math.sin(K);_.x=P*q,_.y=g*L,_.z=P*D,d.push(_.x,_.y,_.z),u.push(0,L,0),E.x=D*.5+.5,E.y=q*.5*L+.5,f.push(E.x,E.y),m++}for(let V=0;V<a;V++){let K=R+V,D=I+V;y===!0?h.push(D,D+1,K):h.push(D+1,D,K),S+=3}c.addGroup(p,S,y===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ah(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},es=class nh extends oi{constructor(t=1,r=1,i=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,r,i,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:r,radialSegments:i,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new nh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rf=class sh extends _t{constructor(t=[],r=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:r,radius:i,detail:a};let n=[],s=[];o(a),c(i),h(),this.setAttribute("position",new We(n,3)),this.setAttribute("normal",new We(n.slice(),3)),this.setAttribute("uv",new We(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new U,y=new U,R=new U;for(let E=0;E<r.length;E+=3)f(r[E+0],M),f(r[E+1],y),f(r[E+2],R),l(M,y,R,b)}function l(b,M,y,R){let E=R+1,_=[];for(let S=0;S<=E;S++){_[S]=[];let P=b.clone().lerp(y,S/E),L=M.clone().lerp(y,S/E),I=E-S;for(let V=0;V<=I;V++)V===0&&S===E?_[S][V]=P:_[S][V]=P.clone().lerp(L,V/I)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){let L=Math.floor(P/2);P%2===0?(u(_[S][L+1]),u(_[S+1][L]),u(_[S][L])):(u(_[S][L+1]),u(_[S+1][L+1]),u(_[S+1][L]))}}function c(b){let M=new U;for(let y=0;y<n.length;y+=3)M.x=n[y+0],M.y=n[y+1],M.z=n[y+2],M.normalize().multiplyScalar(b),n[y+0]=M.x,n[y+1]=M.y,n[y+2]=M.z}function h(){let b=new U;for(let M=0;M<n.length;M+=3){b.x=n[M+0],b.y=n[M+1],b.z=n[M+2];let y=g(b)/2/Math.PI+.5,R=p(b)/Math.PI+.5;s.push(y,1-R)}m(),d()}function d(){for(let b=0;b<s.length;b+=6){let M=s[b+0],y=s[b+2],R=s[b+4],E=Math.max(M,y,R),_=Math.min(M,y,R);E>.9&&_<.1&&(M<.2&&(s[b+0]+=1),y<.2&&(s[b+2]+=1),R<.2&&(s[b+4]+=1))}}function u(b){n.push(b.x,b.y,b.z)}function f(b,M){let y=b*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function m(){let b=new U,M=new U,y=new U,R=new U,E=new ge,_=new ge,S=new ge;for(let P=0,L=0;P<n.length;P+=9,L+=6){b.set(n[P+0],n[P+1],n[P+2]),M.set(n[P+3],n[P+4],n[P+5]),y.set(n[P+6],n[P+7],n[P+8]),E.set(s[L+0],s[L+1]),_.set(s[L+2],s[L+3]),S.set(s[L+4],s[L+5]),R.copy(b).add(M).add(y).divideScalar(3);let I=g(R);v(E,L+0,b,I),v(_,L+2,M,I),v(S,L+4,y,I)}}function v(b,M,y,R){R<0&&b.x===1&&(s[M]=b.x-1),y.x===0&&y.z===0&&(s[M]=R/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sh(t.vertices,t.indices,t.radius,t.detail)}},Lr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,i=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)r=this.getPoint(n/e),a+=r.distanceTo(i),t.push(a),i=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let r=this.getLengths(),i=0,a=r.length,n;t?n=t:n=e*r[a-1];let s=0,o=a-1,l;for(;s<=o;)if(i=Math.floor(s+(o-s)/2),l=r[i]-n,l<0)s=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,r[i]===n)return i/(a-1);let c=r[i],h=r[i+1]-c,d=(n-c)/h;return(i+d)/(a-1)}getTangent(e,t){let r=e-1e-4,i=e+1e-4;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),n=this.getPoint(i),s=t||(a.isVector2?new ge:new U);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){let r=new U,i=[],a=[],n=[],s=new U,o=new Ye;for(let u=0;u<=e;u++){let f=u/e;i[u]=this.getTangentAt(f,new U)}a[0]=new U,n[0]=new U;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=l&&(l=c,r.set(1,0,0)),h<=l&&(l=h,r.set(0,1,0)),d<=l&&r.set(0,0,1),s.crossVectors(i[0],r).normalize(),a[0].crossVectors(i[0],s),n[0].crossVectors(i[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),s.crossVectors(i[u-1],i[u]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(at(i[u-1].dot(i[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(s,f))}n[u].crossVectors(i[u],a[u])}if(t===!0){let u=Math.acos(at(a[0].dot(a[e]),-1,1));u/=e,i[0].dot(s.crossVectors(a[0],a[e]))>0&&(u=-u);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(i[f],u*f)),n[f].crossVectors(i[f],a[f])}return{tangents:i,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},h0=class extends Lr{constructor(e=0,t=0,r=1,i=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new ge){let r=t,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(n?a=0:a=i),this.aClockwise===!0&&!n&&(a===i?a=-i:a=a-i);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return r.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},af=class extends h0{constructor(e,t,r,i,a,n){super(e,t,r,r,i,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function u0(){let e=0,t=0,r=0,i=0;function a(n,s,o,l){e=n,t=o,r=-3*n+3*s-2*o-l,i=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,c){a(s,o,c*(o-n),c*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,c,h,d){let u=(s-n)/c-(o-n)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+d)+(l-o)/d;u*=h,f*=h,a(s,o,u,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+r*s+i*o}}}var Il=new U,Ll=new U,qs=new u0,Ys=new u0,Zs=new u0,nf=class extends Lr{constructor(e=[],t=!1,r="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=i}getPoint(e,t=new U){let r=t,i=this.points,a=i.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,c;this.closed||s>0?l=i[(s-1)%a]:(Ll.subVectors(i[0],i[1]).add(i[0]),l=Ll);let h=i[s%a],d=i[(s+1)%a];if(this.closed||s+2<a?c=i[(s+2)%a]:(Il.subVectors(i[a-1],i[a-2]).add(i[a-1]),c=Il),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(c),u);m<1e-4&&(m=1),f<1e-4&&(f=m),v<1e-4&&(v=m),qs.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,f,m,v),Ys.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,f,m,v),Zs.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,f,m,v)}else this.curveType==="catmullrom"&&(qs.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),Ys.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),Zs.initCatmullRom(l.z,h.z,d.z,c.z,this.tension));return r.set(qs.calc(o),Ys.calc(o),Zs.calc(o)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dl(e,t,r,i,a){let n=(i-t)*.5,s=(a-r)*.5,o=e*e,l=e*o;return(2*r-2*i+n+s)*l+(-3*r+3*i-2*n-s)*o+n*e+r}function sf(e,t){let r=1-e;return r*r*t}function of(e,t){return 2*(1-e)*e*t}function lf(e,t){return e*e*t}function La(e,t,r,i){return sf(e,t)+of(e,r)+lf(e,i)}function cf(e,t){let r=1-e;return r*r*r*t}function hf(e,t){let r=1-e;return 3*r*r*e*t}function uf(e,t){return 3*(1-e)*e*e*t}function df(e,t){return e*e*e*t}function Da(e,t,r,i,a){return cf(e,t)+hf(e,r)+uf(e,i)+df(e,a)}var oh=class extends Lr{constructor(e=new ge,t=new ge,r=new ge,i=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new ge){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(Da(e,i.x,a.x,n.x,s.x),Da(e,i.y,a.y,n.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ff=class extends Lr{constructor(e=new U,t=new U,r=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new U){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(Da(e,i.x,a.x,n.x,s.x),Da(e,i.y,a.y,n.y,s.y),Da(e,i.z,a.z,n.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lh=class extends Lr{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pf=class extends Lr{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ch=class extends Lr{constructor(e=new ge,t=new ge,r=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new ge){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(La(e,i.x,a.x,n.x),La(e,i.y,a.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mf=class extends Lr{constructor(e=new U,t=new U,r=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new U){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(La(e,i.x,a.x,n.x),La(e,i.y,a.y,n.y),La(e,i.z,a.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hh=class extends Lr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let r=t,i=this.points,a=(i.length-1)*e,n=Math.floor(a),s=a-n,o=i[n===0?n:n-1],l=i[n],c=i[n>i.length-2?i.length-1:n+1],h=i[n>i.length-3?i.length-1:n+2];return r.set(Dl(s,o.x,l.x,c.x,h.x),Dl(s,o.y,l.y,c.y,h.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new ge().fromArray(i))}return this}},Vo=Object.freeze({__proto__:null,ArcCurve:af,CatmullRomCurve3:nf,CubicBezierCurve:oh,CubicBezierCurve3:ff,EllipseCurve:h0,LineCurve:lh,LineCurve3:pf,QuadraticBezierCurve:ch,QuadraticBezierCurve3:mf,SplineCurve:hh}),gf=class extends Lr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vo[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=r){let n=i[a]-r,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,i=this.curves.length;r<i;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let i=0,a=this.curves;i<a.length;i++){let n=a[i],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let c=o[l];r&&r.equals(c)||(t.push(c),r=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(new Vo[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ul=class extends gf{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new lh(this.currentPoint.clone(),new ge(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,i){let a=new ch(this.currentPoint.clone(),new ge(e,t),new ge(r,i));return this.curves.push(a),this.currentPoint.set(r,i),this}bezierCurveTo(e,t,r,i,a,n){let s=new oh(this.currentPoint.clone(),new ge(e,t),new ge(r,i),new ge(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new hh(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,i,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,r,i,a,n),this}absarc(e,t,r,i,a,n){return this.absellipse(e,t,r,r,i,a,n),this}ellipse(e,t,r,i,a,n,s,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,r,i,a,n,s,o),this}absellipse(e,t,r,i,a,n,s,o){let l=new h0(e,t,r,i,a,n,s,o);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ts=class extends Ul{constructor(e){super(e),this.uuid=kr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,i=this.holes.length;r<i;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(new Ul().fromJSON(i))}return this}};function vf(e,t,r=2){let i=t&&t.length,a=i?t[0]*r:e.length,n=uh(e,0,a,r,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,c;if(i&&(n=Mf(e,t,n,r)),e.length>80*r){o=e[0],l=e[1];let h=o,d=l;for(let u=r;u<a;u+=r){let f=e[u],m=e[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Va(n,s,r,o,l,c,0),s}function uh(e,t,r,i,a){let n;if(a===Lf(e,t,r,i)>0)for(let s=t;s<r;s+=i)n=Ol(s/i|0,e[s],e[s+1],n);else for(let s=r-i;s>=t;s-=i)n=Ol(s/i|0,e[s],e[s+1],n);return n&&ia(n,n.next)&&(ka(n),n=n.next),n}function bi(e,t){if(!e)return e;t||(t=e);let r=e,i;do if(i=!1,!r.steiner&&(ia(r,r.next)||wt(r.prev,r,r.next)===0)){if(ka(r),r=t=r.prev,r===r.next)break;i=!0}else r=r.next;while(i||r!==t);return t}function Va(e,t,r,i,a,n,s){if(!e)return;!s&&n&&Af(e,i,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(n?xf(e,i,a,n):_f(e)){t.push(l.i,e.i,c.i),ka(e),e=c.next,o=c.next;continue}if(e=c,e===o){s?s===1?(e=bf(bi(e),t),Va(e,t,r,i,a,n,2)):s===2&&yf(e,t,r,i,a,n):Va(bi(e),t,r,i,a,n,1);break}}}function _f(e){let t=e.prev,r=e,i=e.next;if(wt(t,r,i)>=0)return!1;let a=t.x,n=r.x,s=i.x,o=t.y,l=r.y,c=i.y,h=Math.min(a,n,s),d=Math.min(o,l,c),u=Math.max(a,n,s),f=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Aa(a,o,n,l,s,c,m.x,m.y)&&wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xf(e,t,r,i){let a=e.prev,n=e,s=e.next;if(wt(a,n,s)>=0)return!1;let o=a.x,l=n.x,c=s.x,h=a.y,d=n.y,u=s.y,f=Math.min(o,l,c),m=Math.min(h,d,u),v=Math.max(o,l,c),g=Math.max(h,d,u),p=Wo(f,m,t,r,i),b=Wo(v,g,t,r,i),M=e.prevZ,y=e.nextZ;for(;M&&M.z>=p&&y&&y.z<=b;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==a&&M!==s&&Aa(o,h,l,d,c,u,M.x,M.y)&&wt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==a&&y!==s&&Aa(o,h,l,d,c,u,y.x,y.y)&&wt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==a&&M!==s&&Aa(o,h,l,d,c,u,M.x,M.y)&&wt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==a&&y!==s&&Aa(o,h,l,d,c,u,y.x,y.y)&&wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function bf(e,t){let r=e;do{let i=r.prev,a=r.next.next;!ia(i,a)&&fh(i,r,r.next,a)&&Wa(i,a)&&Wa(a,i)&&(t.push(i.i,r.i,a.i),ka(r),ka(r.next),r=e=a),r=r.next}while(r!==e);return bi(r)}function yf(e,t,r,i,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Pf(s,o)){let l=ph(s,o);s=bi(s,s.next),l=bi(l,l.next),Va(s,t,r,i,a,n,0),Va(l,t,r,i,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Mf(e,t,r,i){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*i,l=n<s-1?t[n+1]*i:e.length,c=uh(e,o,l,i,!1);c===c.next&&(c.steiner=!0),a.push(Cf(c))}a.sort(Sf);for(let n=0;n<a.length;n++)r=Tf(a[n],r);return r}function Sf(e,t){let r=e.x-t.x;if(r===0&&(r=e.y-t.y,r===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);r=i-a}return r}function Tf(e,t){let r=wf(e,t);if(!r)return t;let i=ph(r,e);return bi(i,i.next),bi(r,r.next)}function wf(e,t){let r=t,i=e.x,a=e.y,n=-1/0,s;if(ia(e,r))return r;do{if(ia(e,r.next))return r.next;if(a<=r.y&&a>=r.next.y&&r.next.y!==r.y){let d=r.x+(a-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(d<=i&&d>n&&(n=d,s=r.x<r.next.x?r:r.next,d===i))return s}r=r.next}while(r!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;r=s;do{if(i>=r.x&&r.x>=l&&i!==r.x&&dh(a<c?i:n,a,l,c,a<c?n:i,a,r.x,r.y)){let d=Math.abs(a-r.y)/(i-r.x);Wa(r,e)&&(d<h||d===h&&(r.x>s.x||r.x===s.x&&Ef(s,r)))&&(s=r,h=d)}r=r.next}while(r!==o);return s}function Ef(e,t){return wt(e.prev,e,t.prev)<0&&wt(t.next,e,e.next)<0}function Af(e,t,r,i){let a=e;do a.z===0&&(a.z=Wo(a.x,a.y,t,r,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Rf(a)}function Rf(e){let t,r=1;do{let i=e,a;e=null;let n=null;for(t=0;i;){t++;let s=i,o=0;for(let c=0;c<r&&(o++,s=s.nextZ,!!s);c++);let l=r;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||i.z<=s.z)?(a=i,i=i.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=s}n.nextZ=null,r*=2}while(t>1);return e}function Wo(e,t,r,i,a){return e=(e-r)*a|0,t=(t-i)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Cf(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}function dh(e,t,r,i,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(i-o)>=(r-s)*(t-o)&&(r-s)*(n-o)>=(a-s)*(i-o)}function Aa(e,t,r,i,a,n,s,o){return!(e===s&&t===o)&&dh(e,t,r,i,a,n,s,o)}function Pf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Nf(e,t)&&(Wa(e,t)&&Wa(t,e)&&If(e,t)&&(wt(e.prev,e,t.prev)||wt(e,t.prev,t))||ia(e,t)&&wt(e.prev,e,e.next)>0&&wt(t.prev,t,t.next)>0)}function wt(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function ia(e,t){return e.x===t.x&&e.y===t.y}function fh(e,t,r,i){let a=Cn(wt(e,t,r)),n=Cn(wt(e,t,i)),s=Cn(wt(r,i,e)),o=Cn(wt(r,i,t));return!!(a!==n&&s!==o||a===0&&Rn(e,r,t)||n===0&&Rn(e,i,t)||s===0&&Rn(r,e,i)||o===0&&Rn(r,t,i))}function Rn(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function Cn(e){return e>0?1:e<0?-1:0}function Nf(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&fh(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function Wa(e,t){return wt(e.prev,e,e.next)<0?wt(e,t,e.next)>=0&&wt(e,e.prev,t)>=0:wt(e,t,e.prev)<0||wt(e,e.next,t)<0}function If(e,t){let r=e,i=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do r.y>n!=r.next.y>n&&r.next.y!==r.y&&a<(r.next.x-r.x)*(n-r.y)/(r.next.y-r.y)+r.x&&(i=!i),r=r.next;while(r!==e);return i}function ph(e,t){let r=ko(e.i,e.x,e.y),i=ko(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,r.next=a,a.prev=r,i.next=r,r.prev=i,n.next=i,i.prev=n,i}function Ol(e,t,r,i){let a=ko(e,t,r);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function ka(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ko(e,t,r){return{i:e,x:t,y:r,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lf(e,t,r,i){let a=0;for(let n=t,s=r-i;n<r;n+=i)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var Df=class{static triangulate(e,t,r=2){return vf(e,t,r)}},Pn=class mh{static area(t){let r=t.length,i=0;for(let a=r-1,n=0;n<r;a=n++)i+=t[a].x*t[n].y-t[n].x*t[a].y;return i*.5}static isClockWise(t){return mh.area(t)<0}static triangulateShape(t,r){let i=[],a=[],n=[];Fl(t),zl(i,t);let s=t.length;r.forEach(Fl);for(let l=0;l<r.length;l++)a.push(s),s+=r[l].length,zl(i,r[l]);let o=Df.triangulate(i,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Fl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function zl(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}var d0=class gh extends _t{constructor(t=new ts([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),r={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let i=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];s(c)}this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(n,2)),this.computeVertexNormals();function s(o){let l=[],c=r.curveSegments!==void 0?r.curveSegments:12,h=r.steps!==void 0?r.steps:1,d=r.depth!==void 0?r.depth:1,u=r.bevelEnabled!==void 0?r.bevelEnabled:!0,f=r.bevelThickness!==void 0?r.bevelThickness:.2,m=r.bevelSize!==void 0?r.bevelSize:f-.1,v=r.bevelOffset!==void 0?r.bevelOffset:0,g=r.bevelSegments!==void 0?r.bevelSegments:3,p=r.extrudePath,b=r.UVGenerator!==void 0?r.UVGenerator:Uf,M,y=!1,R,E,_,S;if(p){M=p.getSpacedPoints(h),y=!0,u=!1;let ue=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(h,ue),E=new U,_=new U,S=new U}u||(g=0,f=0,m=0,v=0);let P=o.extractPoints(c),L=P.shape,I=P.holes;if(!Pn.isClockWise(L)){L=L.reverse();for(let ue=0,_e=I.length;ue<_e;ue++){let pe=I[ue];Pn.isClockWise(pe)&&(I[ue]=pe.reverse())}}function V(ue){let _e=10000000000000001e-36,pe=ue[0];for(let Le=1;Le<=ue.length;Le++){let xe=Le%ue.length,Fe=ue[xe],ze=Fe.x-pe.x,et=Fe.y-pe.y,$e=ze*ze+et*et,ot=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(pe.x),Math.abs(pe.y)),G=_e*ot*ot;if($e<=G){ue.splice(xe,1),Le--;continue}pe=Fe}}V(L),I.forEach(V);let K=I.length,D=L;for(let ue=0;ue<K;ue++){let _e=I[ue];L=L.concat(_e)}function q(ue,_e,pe){return _e||je("ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(_e,pe)}let re=L.length;function X(ue,_e,pe){let Le,xe,Fe,ze=ue.x-_e.x,et=ue.y-_e.y,$e=pe.x-ue.x,ot=pe.y-ue.y,G=ze*ze+et*et,It=ze*ot-et*$e;if(Math.abs(It)>Number.EPSILON){let Je=Math.sqrt(G),yt=Math.sqrt($e*$e+ot*ot),C=_e.x-et/Je,A=_e.y+ze/Je,B=pe.x-ot/yt,te=pe.y+$e/yt,ne=((B-C)*ot-(te-A)*$e)/(ze*ot-et*$e);Le=C+ze*ne-ue.x,xe=A+et*ne-ue.y;let w=Le*Le+xe*xe;if(w<=2)return new ge(Le,xe);Fe=Math.sqrt(w/2)}else{let Je=!1;ze>Number.EPSILON?$e>Number.EPSILON&&(Je=!0):ze<-Number.EPSILON?$e<-Number.EPSILON&&(Je=!0):Math.sign(et)===Math.sign(ot)&&(Je=!0),Je?(Le=-et,xe=ze,Fe=Math.sqrt(G)):(Le=ze,xe=et,Fe=Math.sqrt(G/2))}return new ge(Le/Fe,xe/Fe)}let ye=[];for(let ue=0,_e=D.length,pe=_e-1,Le=ue+1;ue<_e;ue++,pe++,Le++)pe===_e&&(pe=0),Le===_e&&(Le=0),ye[ue]=X(D[ue],D[pe],D[Le]);let $=[],ee,se=ye.concat();for(let ue=0,_e=K;ue<_e;ue++){let pe=I[ue];ee=[];for(let Le=0,xe=pe.length,Fe=xe-1,ze=Le+1;Le<xe;Le++,Fe++,ze++)Fe===xe&&(Fe=0),ze===xe&&(ze=0),ee[Le]=X(pe[Le],pe[Fe],pe[ze]);$.push(ee),se=se.concat(ee)}let Ee;if(g===0)Ee=Pn.triangulateShape(D,I);else{let ue=[],_e=[];for(let pe=0;pe<g;pe++){let Le=pe/g,xe=f*Math.cos(Le*Math.PI/2),Fe=m*Math.sin(Le*Math.PI/2)+v;for(let ze=0,et=D.length;ze<et;ze++){let $e=q(D[ze],ye[ze],Fe);ve($e.x,$e.y,-xe),Le===0&&ue.push($e)}for(let ze=0,et=K;ze<et;ze++){let $e=I[ze];ee=$[ze];let ot=[];for(let G=0,It=$e.length;G<It;G++){let Je=q($e[G],ee[G],Fe);ve(Je.x,Je.y,-xe),Le===0&&ot.push(Je)}Le===0&&_e.push(ot)}}Ee=Pn.triangulateShape(ue,_e)}let Q=Ee.length,ae=m+v;for(let ue=0;ue<re;ue++){let _e=u?q(L[ue],se[ue],ae):L[ue];y?(_.copy(R.normals[0]).multiplyScalar(_e.x),E.copy(R.binormals[0]).multiplyScalar(_e.y),S.copy(M[0]).add(_).add(E),ve(S.x,S.y,S.z)):ve(_e.x,_e.y,0)}for(let ue=1;ue<=h;ue++)for(let _e=0;_e<re;_e++){let pe=u?q(L[_e],se[_e],ae):L[_e];y?(_.copy(R.normals[ue]).multiplyScalar(pe.x),E.copy(R.binormals[ue]).multiplyScalar(pe.y),S.copy(M[ue]).add(_).add(E),ve(S.x,S.y,S.z)):ve(pe.x,pe.y,d/h*ue)}for(let ue=g-1;ue>=0;ue--){let _e=ue/g,pe=f*Math.cos(_e*Math.PI/2),Le=m*Math.sin(_e*Math.PI/2)+v;for(let xe=0,Fe=D.length;xe<Fe;xe++){let ze=q(D[xe],ye[xe],Le);ve(ze.x,ze.y,d+pe)}for(let xe=0,Fe=I.length;xe<Fe;xe++){let ze=I[xe];ee=$[xe];for(let et=0,$e=ze.length;et<$e;et++){let ot=q(ze[et],ee[et],Le);y?ve(ot.x,ot.y+M[h-1].y,M[h-1].x+pe):ve(ot.x,ot.y,d+pe)}}}Pe(),Ie();function Pe(){let ue=a.length/3;if(u){let _e=0,pe=re*_e;for(let Le=0;Le<Q;Le++){let xe=Ee[Le];Ze(xe[2]+pe,xe[1]+pe,xe[0]+pe)}_e=h+g*2,pe=re*_e;for(let Le=0;Le<Q;Le++){let xe=Ee[Le];Ze(xe[0]+pe,xe[1]+pe,xe[2]+pe)}}else{for(let _e=0;_e<Q;_e++){let pe=Ee[_e];Ze(pe[2],pe[1],pe[0])}for(let _e=0;_e<Q;_e++){let pe=Ee[_e];Ze(pe[0]+re*h,pe[1]+re*h,pe[2]+re*h)}}i.addGroup(ue,a.length/3-ue,0)}function Ie(){let ue=a.length/3,_e=0;Ne(D,_e),_e+=D.length;for(let pe=0,Le=I.length;pe<Le;pe++){let xe=I[pe];Ne(xe,_e),_e+=xe.length}i.addGroup(ue,a.length/3-ue,1)}function Ne(ue,_e){let pe=ue.length;for(;--pe>=0;){let Le=pe,xe=pe-1;xe<0&&(xe=ue.length-1);for(let Fe=0,ze=h+g*2;Fe<ze;Fe++){let et=re*Fe,$e=re*(Fe+1),ot=_e+Le+et,G=_e+xe+et,It=_e+xe+$e,Je=_e+Le+$e;st(ot,G,It,Je)}}}function ve(ue,_e,pe){l.push(ue),l.push(_e),l.push(pe)}function Ze(ue,_e,pe){Se(ue),Se(_e),Se(pe);let Le=a.length/3,xe=b.generateTopUV(i,a,Le-3,Le-2,Le-1);gt(xe[0]),gt(xe[1]),gt(xe[2])}function st(ue,_e,pe,Le){Se(ue),Se(_e),Se(Le),Se(_e),Se(pe),Se(Le);let xe=a.length/3,Fe=b.generateSideWallUV(i,a,xe-6,xe-3,xe-2,xe-1);gt(Fe[0]),gt(Fe[1]),gt(Fe[3]),gt(Fe[1]),gt(Fe[2]),gt(Fe[3])}function Se(ue){a.push(l[ue*3+0]),a.push(l[ue*3+1]),a.push(l[ue*3+2])}function gt(ue){n.push(ue.x),n.push(ue.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes,i=this.parameters.options;return Of(r,i,t)}static fromJSON(t,r){let i=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=r[t.shapes[n]];i.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Vo[a.type]().fromJSON(a)),new gh(i,t.options)}},Uf={generateTopUV:function(e,t,r,i,a){let n=t[r*3],s=t[r*3+1],o=t[i*3],l=t[i*3+1],c=t[a*3],h=t[a*3+1];return[new ge(n,s),new ge(o,l),new ge(c,h)]},generateSideWallUV:function(e,t,r,i,a,n){let s=t[r*3],o=t[r*3+1],l=t[r*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[a*3],f=t[a*3+1],m=t[a*3+2],v=t[n*3],g=t[n*3+1],p=t[n*3+2];return Math.abs(o-h)<Math.abs(s-c)?[new ge(s,1-l),new ge(c,1-d),new ge(u,1-m),new ge(v,1-p)]:[new ge(o,1-l),new ge(h,1-d),new ge(f,1-m),new ge(g,1-p)]}};function Of(e,t,r){if(r.shapes=[],Array.isArray(e))for(let i=0,a=e.length;i<a;i++){let n=e[i];r.shapes.push(n.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},t),t.extrudePath!==void 0&&(r.options.extrudePath=t.extrudePath.toJSON()),r}var ja=class vh extends rf{constructor(t=1,r=0){let i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,r),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:r}}static fromJSON(t){return new vh(t.radius,t.detail)}},Ff=class _h extends _t{constructor(t=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],r=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:r,phiStart:i,phiLength:a},r=Math.floor(r),a=at(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],c=[],h=1/r,d=new U,u=new ge,f=new U,m=new U,v=new U,g=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let b=0;b<=r;b++){let M=i+b*h*a,y=Math.sin(M),R=Math.cos(M);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*y,d.y=t[E].y,d.z=t[E].x*R,s.push(d.x,d.y,d.z),u.x=b/r,u.y=E/(t.length-1),o.push(u.x,u.y);let _=l[3*E+0]*y,S=l[3*E+1],P=l[3*E+0]*R;c.push(_,S,P)}}for(let b=0;b<r;b++)for(let M=0;M<t.length-1;M++){let y=M+b*t.length,R=y,E=y+t.length,_=y+t.length+1,S=y+1;n.push(R,E,S),n.push(_,S,E)}this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(o,2)),this.setAttribute("normal",new We(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _h(t.points,t.segments,t.phiStart,t.phiLength)}},f0=class xh extends _t{constructor(t=1,r=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:a};let n=t/2,s=r/2,o=Math.floor(i),l=Math.floor(a),c=o+1,h=l+1,d=t/o,u=r/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let b=p*u-s;for(let M=0;M<c;M++){let y=M*d-n;m.push(y,-b,0),v.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let M=b+c*p,y=b+c*(p+1),R=b+1+c*(p+1),E=b+1+c*p;f.push(M,y,E),f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xh(t.width,t.height,t.widthSegments,t.heightSegments)}},zf=class bh extends _t{constructor(t=.5,r=1,i=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:r,thetaSegments:i,phiSegments:a,thetaStart:n,thetaLength:s},i=Math.max(3,i),a=Math.max(1,a);let o=[],l=[],c=[],h=[],d=t,u=(r-t)/a,f=new U,m=new ge;for(let v=0;v<=a;v++){for(let g=0;g<=i;g++){let p=n+g/i*s;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/r+1)/2,m.y=(f.y/r+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<a;v++){let g=v*(i+1);for(let p=0;p<i;p++){let b=p+g,M=b,y=b+i+1,R=b+i+2,E=b+1;o.push(M,y,E),o.push(y,R,E)}}this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},rs=class yh extends _t{constructor(t=1,r=32,i=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new U,u=new U,f=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let b=[],M=p/i,y=s+M*o,R=t*Math.cos(y),E=Math.sqrt(t*t-R*R),_=0;p===0&&s===0?_=.5/r:p===i&&l===Math.PI&&(_=-.5/r);for(let S=0;S<=r;S++){let P=S/r,L=a+P*n;d.x=-E*Math.cos(L),d.y=R,d.z=E*Math.sin(L),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(P+_,1-M),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<r;b++){let M=h[p][b+1],y=h[p][b],R=h[p+1][b],E=h[p+1][b+1];(p!==0||s>0)&&f.push(M,y,E),(p!==i-1||l<Math.PI)&&f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},qa=class Mh extends _t{constructor(t=1,r=.4,i=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:r,radialSegments:i,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},i=Math.floor(i),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=new U,f=new U,m=new U;for(let v=0;v<=i;v++){let g=s+v/i*o;for(let p=0;p<=a;p++){let b=p/a*n;f.x=(t+r*Math.cos(g))*Math.cos(b),f.y=(t+r*Math.cos(g))*Math.sin(b),f.z=r*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(p/a),d.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=a;g++){let p=(a+1)*v+g-1,b=(a+1)*(v-1)+g-1,M=(a+1)*(v-1)+g,y=(a+1)*v+g;l.push(p,b,y),l.push(b,M,y)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function aa(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let a=e[r][i];if(Bl(a))a.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=a.clone();else if(Array.isArray(a))if(Bl(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[r][i]=n}else t[r][i]=a.slice();else t[r][i]=a}}return t}function Qt(e){let t={};for(let r=0;r<e.length;r++){let i=aa(e[r]);for(let a in i)t[a]=i[a]}return t}function Bl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Bf(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function Sh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ct.workingColorSpace}var Hf={clone:aa,merge:Qt},Gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gf,this.fragmentShader=Vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=aa(e.uniforms),this.uniformsGroups=Bf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let i=e.uniforms[r];switch(this.uniforms[r]={},i.type){case"t":this.uniforms[r].value=t[i.value]||null;break;case"c":this.uniforms[r].value=new He().setHex(i.value);break;case"v2":this.uniforms[r].value=new ge().fromArray(i.value);break;case"v3":this.uniforms[r].value=new U().fromArray(i.value);break;case"v4":this.uniforms[r].value=new Rt().fromArray(i.value);break;case"m3":this.uniforms[r].value=new Qe().fromArray(i.value);break;case"m4":this.uniforms[r].value=new Ye().fromArray(i.value);break;default:this.uniforms[r].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wf=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kf=class extends Xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},p0=class extends Xr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new He(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xf=class extends Xr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=Yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jf=class extends Xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qf=class extends Xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ki(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Nn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ya=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],a=t[r-1];r:{e:{let n;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(a=i,i=t[++r],e<i)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(r=2,a=s);for(let o=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=a,a=t[--r-1],e>=a)break e}n=r,r=0;break t}break r}for(;r<n;){let s=r+n>>>1;e<t[s]?n=s:r=s+1}if(i=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=e*i;for(let n=0;n!==i;++n)t[n]=r[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yf=class extends Ya{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:il,endingEnd:il}}intervalChanged_(e,t,r){let i=this.parameterPositions,a=e-2,n=e+1,s=i[a],o=i[n];if(s===void 0)switch(this.getSettings_().endingStart){case al:a=e,s=2*t-r;break;case nl:a=i.length-2,s=t+i[a]-i[a+1];break;default:a=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case al:n=e,o=2*r-t;break;case nl:n=1,o=r+i[1]-i[0];break;default:n=e-1,o=t}let l=(r-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(r-t)/(i-t),m=f*f,v=m*f,g=-d*v+2*d*m-d*f,p=(1+d)*v+(-1.5-2*d)*m+(-.5+d)*f+1,b=(-1-u)*v+(1.5+u)*m+.5*f,M=u*v-u*m;for(let y=0;y!==s;++y)a[y]=g*n[c+y]+p*n[l+y]+b*n[o+y]+M*n[h+y];return a}},Zf=class extends Ya{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(r-t)/(i-t),h=1-c;for(let d=0;d!==s;++d)a[d]=n[l+d]*h+n[o+d]*c;return a}},Jf=class extends Ya{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Kf=class extends Ya{interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(r-t)/(i-t),m=1-f;for(let v=0;v!==s;++v)a[v]=n[l+v]*m+n[o+v]*f;return a}let d=s*2,u=e-1;for(let f=0;f!==s;++f){let m=n[l+f],v=n[o+f],g=u*d+f*2,p=h[g],b=h[g+1],M=e*d+f*2,y=c[M],R=c[M+1],E=Qf(r,t,p,y,i);a[f]=Th(E,m,b,R,v)}return a}};function Th(e,t,r,i,a){let n=1-e;return n*n*n*t+3*n*n*e*r+3*n*e*e*i+e*e*e*a}function $f(e,t,r,i,a){let n=1-e;return 3*n*n*(r-t)+6*n*e*(i-r)+3*e*e*(a-i)}function Qf(e,t,r,i,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Th(n,t,r,i,a)-e;if(Math.abs(o)<1e-10)break;let l=$f(n,t,r,i,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var Dr=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ki(t,this.TimeBufferType),this.values=ki(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:ki(e.times,Array),values:ki(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i),Nn(e.settings)&&(r.settings={inTangents:ki(e.settings.inTangents,Array),outTangents:ki(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Jf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qn:t=this.InterpolantFactoryMethodDiscrete;break;case Bo:t=this.InterpolantFactoryMethodLinear;break;case Ts:t=this.InterpolantFactoryMethodSmooth;break;case rl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return ke("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qn;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Ts;case this.InterpolantFactoryMethodBezier:return rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e;Nn(this.settings)&&(Hl(this.settings.inTangents,e),Hl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e;Nn(this.settings)&&(Gl(this.settings.inTangents,e),Gl(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,i=r.length,a=0,n=i-1;for(;a!==i&&r[a]<e;)++a;for(;n!==-1&&r[n]>t;)--n;if(++n,a!==0||n!==i){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=r.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,a=r.length;a===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){je("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){je("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(i!==void 0&&nd(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===Ts,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(i)o=!0;else{let h=s*r,d=h-r,u=h+r;for(let f=0;f!==r;++f){let m=t[h+f];if(m!==t[d+f]||m!==t[u+f]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let h=s*r,d=n*r;for(let u=0;u!==r;++u)t[d+u]=t[h+u]}++n}}if(a>0){e[n]=e[a];for(let s=a*r,o=n*r,l=0;l!==r;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,Nn(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Hl(e,t){for(let r=0,i=e.length;r!==i;r+=2)e[r]+=t}function Gl(e,t){for(let r=0,i=e.length;r!==i;r+=2)e[r]*=t}Dr.prototype.ValueTypeName="";Dr.prototype.TimeBufferType=Float32Array;Dr.prototype.ValueBufferType=Float32Array;Dr.prototype.DefaultInterpolation=Bo;var Za=class extends Dr{constructor(e,t,r){super(e,t,r)}};Za.prototype.ValueTypeName="bool";Za.prototype.ValueBufferType=Array;Za.prototype.DefaultInterpolation=qn;Za.prototype.InterpolantFactoryMethodLinear=void 0;Za.prototype.InterpolantFactoryMethodSmooth=void 0;var ep=class extends Dr{constructor(e,t,r,i){super(e,t,r,i)}};ep.prototype.ValueTypeName="color";var tp=class extends Dr{constructor(e,t,r,i){super(e,t,r,i)}};tp.prototype.ValueTypeName="number";var rp=class extends Ya{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let c=l+s;l!==c;l+=4)Wt.slerpFlat(a,0,n,l-s,n,l,o);return a}},wh=class extends Dr{constructor(e,t,r,i){super(e,t,r,i)}InterpolantFactoryMethodLinear(e){return new rp(this.times,this.values,this.getValueSize(),e)}};wh.prototype.ValueTypeName="quaternion";wh.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Dr{constructor(e,t,r){super(e,t,r)}};Ja.prototype.ValueTypeName="string";Ja.prototype.ValueBufferType=Array;Ja.prototype.DefaultInterpolation=qn;Ja.prototype.InterpolantFactoryMethodLinear=void 0;Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var ip=class extends Dr{constructor(e,t,r,i){super(e,t,r,i)}};ip.prototype.ValueTypeName="vector";var ap=class{constructor(e,t,r){let i=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(c){s++,a===!1&&i.onStart!==void 0&&i.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,i.onProgress!==void 0&&i.onProgress(c,n,s),n===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],f=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new ap,sp=class{constructor(e){this.manager=e!==void 0?e:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,a){r.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sp.DEFAULT_MATERIAL_NAME="__DEFAULT";var is=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},op=class extends is{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Js=new Ye,Vl=new U,Wl=new U,Eh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=sr,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vl),Wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,i){Js.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(Js,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=i?i.z/a.x:1,s=i?i.w/a.y:1,o=i?i.x/a.x:0,l=i?i.y/a.y:0;e.coordinateSystem===Ba||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(Js)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},In=new U,Ln=new Wt,Sr=new U,Ah=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=_r,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(In,Ln,Sr),Sr.x===1&&Sr.y===1&&Sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(In,Ln,Sr.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(In,Ln,Sr),Sr.x===1&&Sr.y===1&&Sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(In,Ln,Sr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qr=new U,kl=new ge,Xl=new ge,cr=class extends Ah{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z),Qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z)}getViewSize(e,t){return this.getViewBounds(e,kl,Xl),t.subVectors(Xl,kl)}setViewOffset(e,t,r,i,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Na*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,a=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*i/o,t-=n.offsetY*r/l,i*=n.width/o,r*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lp=class extends Eh{constructor(){super(new cr(90,1,.5,500)),this.isPointLightShadow=!0}},cp=class extends is{constructor(e,t,r=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new lp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Rh=class extends Ah{constructor(e=-1,t=1,r=1,i=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-e,n=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hp=class extends Eh{constructor(){super(new Rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},up=class extends is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new hp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},dp=class extends is{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Xi=-90,ji=1,Xo=class extends Zt{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new cr(Xi,ji,e,t);i.layers=this.layers,this.add(i);let a=new cr(Xi,ji,e,t);a.layers=this.layers,this.add(a);let n=new cr(Xi,ji,e,t);n.layers=this.layers,this.add(n);let s=new cr(Xi,ji,e,t);s.layers=this.layers,this.add(s);let o=new cr(Xi,ji,e,t);o.layers=this.layers,this.add(o);let l=new cr(Xi,ji,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===_r)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ba)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let m=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(r,0,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(r,1,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(r,2,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,3,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(r,4,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),r.texture.mipmapsAutoUpdate=m,e.setRenderTarget(r,5,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=f,r.texture.needsPMREMUpdate=!0}},fp=class extends cr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},m0="\\[\\]\\.:\\/",pp=new RegExp("["+m0+"]","g"),g0="[^"+m0+"]",mp="[^"+m0.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",g0),vp=/(WCOD+)?/.source.replace("WCOD",mp),_p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",g0),xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",g0),bp=new RegExp("^"+gp+vp+_p+xp+"$"),yp=["material","materials","bones","map"],Mp=class{constructor(e,t,r){let i=r||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},At=class Ji{constructor(t,r,i){this.path=r,this.parsedPath=i||Ji.parseTrackName(r),this.node=Ji.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new Ji.Composite(t,r,i):new Ji(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pp,"")}static parseTrackName(t){let r=bp.exec(t);if(r===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=i.nodeName.substring(a+1);yp.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)t[r++]=i[a]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,a=r.propertyName,n=r.propertyIndex;if(t||(t=Ji.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=r.objectIndex;switch(i){case"materials":if(!t.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){let c=r.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Mp;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1),jl=new Ye,Sp=class{constructor(e,t,r=0,i=1/0){this.ray=new l0(e,t),this.near=r,this.far=i,this.camera=null,this.layers=new o0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jl),this}intersectObject(e,t=!0,r=[]){return jo(e,this,r,t),r.sort(ql),r}intersectObjects(e,t=!0,r=[]){for(let i=0,a=e.length;i<a;i++)jo(e[i],this,r,t);return r.sort(ql),r}};function ql(e,t){return e.distance-t.distance}function jo(e,t,r,i){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,r)===!1&&(a=!1),a===!0&&i===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)jo(n[s],t,r,!0)}}var Jv=class{static{this.prototype.isMatrix2=!0}constructor(e,t,r,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,i){let a=this.elements;return a[0]=e,a[2]=t,a[1]=r,a[3]=i,this}};function Yl(e,t,r,i){let a=Tp(i);switch(r){case Nc:return e*t;case Qo:return e*t/a.components*a.byteLength;case e0:return e*t/a.components*a.byteLength;case xi:return e*t*2/a.components*a.byteLength;case t0:return e*t*2/a.components*a.byteLength;case Ic:return e*t*3/a.components*a.byteLength;case Rr:return e*t*4/a.components*a.byteLength;case r0:return e*t*4/a.components*a.byteLength;case On:case Fn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case zn:case Bn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case co:case uo:return Math.max(e,16)*Math.max(t,8)/4;case lo:case ho:return Math.max(e,8)*Math.max(t,8)/2;case fo:case po:case go:case vo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mo:case Xn:case _o:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case So:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case To:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case wo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Co:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Po:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case No:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Io:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Lo:case Do:case Uo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oo:case Fo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case jn:case zo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function Tp(e){switch(e){case sr:case Ac:return{byteLength:1,components:1};case Fa:case Rc:case Ir:return{byteLength:2,components:1};case Ko:case $o:return{byteLength:2,components:4};case Nr:case Jo:case vr:return{byteLength:4,components:1};case Cc:case Pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/function Ch(){let e=null,t=!1,r=null,i=null;function a(n,s){i=e.requestAnimationFrame(a),r(n,s)}return{start:function(){t!==!0&&r!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){r=n},setContext:function(n){e=n}}}function wp(e){let t=new WeakMap;function r(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let v=d[f];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,r(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:n,update:s}}var Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,vm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Um=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,t1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,c1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,h1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,u1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,f1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,m1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,x1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,T1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,I1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,L1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,D1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,B1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,H1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,k1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,j1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,q1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,J1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ig=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ag=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:Ep,alphahash_pars_fragment:Ap,alphamap_fragment:Rp,alphamap_pars_fragment:Cp,alphatest_fragment:Pp,alphatest_pars_fragment:Np,aomap_fragment:Ip,aomap_pars_fragment:Lp,batching_pars_vertex:Dp,batching_vertex:Up,begin_vertex:Op,beginnormal_vertex:Fp,bsdfs:zp,iridescence_fragment:Bp,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:kp,color_fragment:Xp,color_pars_fragment:jp,color_pars_vertex:qp,color_vertex:Yp,common:Zp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Kp,displacementmap_vertex:$p,emissivemap_fragment:Qp,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:rm,envmap_fragment:im,envmap_common_pars_fragment:am,envmap_pars_fragment:nm,envmap_pars_vertex:sm,envmap_physical_pars_fragment:vm,envmap_vertex:om,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:_m,lights_toon_pars_fragment:xm,lights_phong_fragment:bm,lights_phong_pars_fragment:ym,lights_physical_fragment:Mm,lights_physical_pars_fragment:Sm,lights_fragment_begin:Tm,lights_fragment_maps:wm,lights_fragment_end:Em,lightprobes_pars_fragment:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Nm,map_fragment:Im,map_pars_fragment:Lm,map_particle_fragment:Dm,map_particle_pars_fragment:Um,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Fm,morphinstance_vertex:zm,morphcolor_vertex:Bm,morphnormal_vertex:Hm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Vm,normal_fragment_begin:Wm,normal_fragment_maps:km,normal_pars_fragment:Xm,normal_pars_vertex:jm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:$m,opaque_fragment:Qm,packing:e1,premultiplied_alpha_fragment:t1,project_vertex:r1,dithering_fragment:i1,dithering_pars_fragment:a1,roughnessmap_fragment:n1,roughnessmap_pars_fragment:s1,shadowmap_pars_fragment:o1,shadowmap_pars_vertex:l1,shadowmap_vertex:c1,shadowmask_pars_fragment:h1,skinbase_vertex:u1,skinning_pars_vertex:d1,skinning_vertex:f1,skinnormal_vertex:p1,specularmap_fragment:m1,specularmap_pars_fragment:g1,tonemapping_fragment:v1,tonemapping_pars_fragment:_1,transmission_fragment:x1,transmission_pars_fragment:b1,uv_pars_fragment:y1,uv_pars_vertex:M1,uv_vertex:S1,worldpos_vertex:T1,background_vert:w1,background_frag:E1,backgroundCube_vert:A1,backgroundCube_frag:R1,cube_vert:C1,cube_frag:P1,depth_vert:N1,depth_frag:I1,distance_vert:L1,distance_frag:D1,equirect_vert:U1,equirect_frag:O1,linedashed_vert:F1,linedashed_frag:z1,meshbasic_vert:B1,meshbasic_frag:H1,meshlambert_vert:G1,meshlambert_frag:V1,meshmatcap_vert:W1,meshmatcap_frag:k1,meshnormal_vert:X1,meshnormal_frag:j1,meshphong_vert:q1,meshphong_frag:Y1,meshphysical_vert:Z1,meshphysical_frag:J1,meshtoon_vert:K1,meshtoon_frag:$1,points_vert:Q1,points_frag:eg,shadow_vert:tg,shadow_frag:rg,sprite_vert:ig,sprite_frag:ag},Ce={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},wr={basic:{uniforms:Qt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Qt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Qt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Qt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Qt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new He(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Qt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Qt([Ce.points,Ce.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Qt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Qt([Ce.common,Ce.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Qt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Qt([Ce.sprite,Ce.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Qt([Ce.common,Ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Qt([Ce.lights,Ce.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};wr.physical={uniforms:Qt([wr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Dn={r:0,b:0,g:0},ng=new Ye,Ph=new Qe;Ph.set(-1,0,0,0,1,0,0,0,1);function sg(e,t,r,i,a,n){let s=new He(0),o=a===!0?0:1,l,c,h=null,d=0,u=null;function f(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let y=b.backgroundBlurriness>0;M=t.get(M,y)}return M}function m(b){let M=!1,y=f(b);y===null?g(s,o):y&&y.isColor&&(g(y,1),M=!0);let R=e.xr.getEnvironmentBlendMode();R==="additive"?r.buffers.color.setClear(0,0,0,1,n):R==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,n),(e.autoClear||M)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(b,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new Dt(new xr(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:aa(wr.backgroundCube.uniforms),vertexShader:wr.backgroundCube.vertexShader,fragmentShader:wr.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ph),c.material.toneMapped=ct.getTransfer(y.colorSpace)!==vt,(h!==y||d!==y.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=e.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Dt(new f0(2,2),new si({name:"BackgroundMaterial",uniforms:aa(wr.background.uniforms),vertexShader:wr.background.vertexShader,fragmentShader:wr.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ct.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=e.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,M){b.getRGB(Dn,Sh(e)),r.buffers.color.setClear(Dn.r,Dn.g,Dn.b,M,n)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(b,M=1){s.set(b),o=M,g(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(s,o)},render:m,addToRenderList:v,dispose:p}}function og(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=u(null),n=a,s=!1;function o(I,V,K,D,q){let re=!1,X=d(I,D,K,V);n!==X&&(n=X,c(n.object)),re=f(I,D,K,q),re&&m(I,D,K,q),q!==null&&t.update(q,e.ELEMENT_ARRAY_BUFFER),(re||s)&&(s=!1,y(I,V,K,D),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return e.createVertexArray()}function c(I){return e.bindVertexArray(I)}function h(I){return e.deleteVertexArray(I)}function d(I,V,K,D){let q=D.wireframe===!0,re=i[V.id];re===void 0&&(re={},i[V.id]=re);let X=I.isInstancedMesh===!0?I.id:0,ye=re[X];ye===void 0&&(ye={},re[X]=ye);let $=ye[K.id];$===void 0&&($={},ye[K.id]=$);let ee=$[q];return ee===void 0&&(ee=u(l()),$[q]=ee),ee}function u(I){let V=[],K=[],D=[];for(let q=0;q<r;q++)V[q]=0,K[q]=0,D[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:K,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,V,K,D){let q=n.attributes,re=V.attributes,X=0,ye=K.getAttributes();for(let $ in ye)if(ye[$].location>=0){let ee=q[$],se=re[$];if(se===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(se=I.instanceColor)),ee===void 0||ee.attribute!==se||se&&ee.data!==se.data)return!0;X++}return n.attributesNum!==X||n.index!==D}function m(I,V,K,D){let q={},re=V.attributes,X=0,ye=K.getAttributes();for(let $ in ye)if(ye[$].location>=0){let ee=re[$];ee===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor));let se={};se.attribute=ee,ee&&ee.data&&(se.data=ee.data),q[$]=se,X++}n.attributes=q,n.attributesNum=X,n.index=D}function v(){let I=n.newAttributes;for(let V=0,K=I.length;V<K;V++)I[V]=0}function g(I){p(I,0)}function p(I,V){let K=n.newAttributes,D=n.enabledAttributes,q=n.attributeDivisors;K[I]=1,D[I]===0&&(e.enableVertexAttribArray(I),D[I]=1),q[I]!==V&&(e.vertexAttribDivisor(I,V),q[I]=V)}function b(){let I=n.newAttributes,V=n.enabledAttributes;for(let K=0,D=V.length;K<D;K++)V[K]!==I[K]&&(e.disableVertexAttribArray(K),V[K]=0)}function M(I,V,K,D,q,re,X){X===!0?e.vertexAttribIPointer(I,V,K,q,re):e.vertexAttribPointer(I,V,K,D,q,re)}function y(I,V,K,D){v();let q=D.attributes,re=K.getAttributes(),X=V.defaultAttributeValues;for(let ye in re){let $=re[ye];if($.location>=0){let ee=q[ye];if(ee===void 0&&(ye==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),ye==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),ee!==void 0){let se=ee.normalized,Ee=ee.itemSize,Q=t.get(ee);if(Q===void 0)continue;let ae=Q.buffer,Pe=Q.type,Ie=Q.bytesPerElement,Ne=Pe===e.INT||Pe===e.UNSIGNED_INT||ee.gpuType===Jo;if(ee.isInterleavedBufferAttribute){let ve=ee.data,Ze=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,st=ee.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Se=0;Se<$.locationSize;Se++)p($.location+Se,ve.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Se=0;Se<$.locationSize;Se++)g($.location+Se);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let Se=0;Se<$.locationSize;Se++)M($.location+Se,Ee/$.locationSize,Pe,se,Ze*Ie,(st+Ee/$.locationSize*Se)*Ie,Ne)}else{if(ee.isInstancedBufferAttribute){for(let ve=0;ve<$.locationSize;ve++)p($.location+ve,ee.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ve=0;ve<$.locationSize;ve++)g($.location+ve);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let ve=0;ve<$.locationSize;ve++)M($.location+ve,Ee/$.locationSize,Pe,se,Ee*Ie,Ee/$.locationSize*ve*Ie,Ne)}}else if(X!==void 0){let se=X[ye];if(se!==void 0)switch(se.length){case 2:e.vertexAttrib2fv($.location,se);break;case 3:e.vertexAttrib3fv($.location,se);break;case 4:e.vertexAttrib4fv($.location,se);break;default:e.vertexAttrib1fv($.location,se)}}}}b()}function R(){P();for(let I in i){let V=i[I];for(let K in V){let D=V[K];for(let q in D){let re=D[q];for(let X in re)h(re[X].object),delete re[X];delete D[q]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let V=i[I.id];for(let K in V){let D=V[K];for(let q in D){let re=D[q];for(let X in re)h(re[X].object),delete re[X];delete D[q]}}delete i[I.id]}function _(I){for(let V in i){let K=i[V];for(let D in K){let q=K[D];if(q[I.id]===void 0)continue;let re=q[I.id];for(let X in re)h(re[X].object),delete re[X];delete q[I.id]}}}function S(I){for(let V in i){let K=i[V],D=I.isInstancedMesh===!0?I.id:0,q=K[D];if(q!==void 0){for(let re in q){let X=q[re];for(let ye in X)h(X[ye].object),delete X[ye];delete q[re]}delete K[D],Object.keys(K).length===0&&delete i[V]}}}function P(){L(),s=!0,n!==a&&(n=a,c(n.object))}function L(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:P,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function lg(e,t,r){let i;function a(l){i=l}function n(l,c){e.drawArrays(i,l,c),r.update(c,i,1)}function s(l,c,h){h!==0&&(e.drawArraysInstanced(i,l,c,h),r.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];r.update(d,i,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function cg(e,t,r,i){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(_){return!(_!==Rr&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==sr&&_!==vr&&!S&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=r.precision!==void 0?r.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=r.logarithmicDepthBuffer===!0&&d===!1;r.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),r.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,maxSamples:R,samples:E}}function hg(e){let t=this,r=null,i=0,a=!1,n=!1,s=new ei,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||a;return a=u,i=d.length,f},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){r=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=e.get(d);if(!a||m===null||m.length===0||n&&!g)n?h(null):c();else{let b=n?0:i,M=b*4,y=p.clippingState||null;l.value=y,y=h(m,u,M,f);for(let R=0;R!==M;++R)y[R]=r[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=f+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==v;++M,y+=4)s.copy(d[M]).applyMatrix4(b,o),s.normal.toArray(g,y),g[y+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var v0=class extends Pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new $c(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new xr(5,5,5),a=new si({name:"CubemapFromEquirect",uniforms:aa(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Lt,blending:Ki});a.uniforms.tEquirect.value=t;let n=new Dt(i,a),s=t.minFilter;return t.minFilter===ri&&(t.minFilter=Gt),new Xo(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,r=!0,i=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,i);e.setRenderTarget(a)}},Zl=256,ug=3,dg=20,Nh=256,Ih=16,fg=3,pg=new U,mg=new He,Jl=class Lh{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xo(1,10,null),this._boxMesh=new Dt(new xr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,r=0,i=.1,a=100,n={}){let{size:s=256,position:o=pg}=n,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);r>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(mg));let g=new Xo(i,a,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=v,r>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,r)),this._applyPMREM(c),c}fromEquirectangular(t,r=null){return this._fromTexture(t,r)}fromCubemap(t,r=null){return this._fromTexture(t,r)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,r){return r>0?1-Math.sqrt(1-t/r):0}_setSize(t){this._cubeSize=Math.max(Zl,zc(t))}_fromTexture(t,r){t.mapping===Qi||t.mapping===Oa?this._setSize(t.image.length===0?Zl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=r||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,r=Kl(t,!1,!1),i=Math.log2(t)-ug;for(let a=0;a<=i;a++)r.texture.mipmaps.push({width:t>>a,height:t>>a});return r.texture.name="PMREM",r.texture.isPMREMTexture=!0,r}_getSourceTarget(t=!1){let r=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==r||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kl(r,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,r,i){let a=this._boxMesh,n=this._cubeCamera;a.material=i,n.renderTarget=t,n.activeMipmapLevel=r;let s=t.width>>r;t.viewport.set(0,0,s,s),n.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let r;t.mapping===Qi||t.mapping===Oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$l()),r=this._equirectMaterial),r.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,r)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gg(),this._integrationMaterial=vg());let r=this._cubeSize,i=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(r/Ih);for(let s=0;s<=i;s++){let o=Lh.lodToRoughness(s,i);if(s>i-fg)n.roughness.value=o,this._renderCube(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(r)+.5*Math.log2(6/(Nh*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,r){this._blurMaterial===null&&(this._blurMaterial=_g());let i=this._blurMaterial,a=i.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(r,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._renderCube(t,0,i),a.envMap.value=t.texture,this._renderCube(n,0,i)}};function Kl(e,t,r){return new v0(e,{minFilter:ri,generateMipmaps:t,type:Ir,colorSpace:Yn,depthBuffer:r})}function Ka(e,t,r){return new si({name:e,uniforms:t,vertexShader:rt.cube_vert,fragmentShader:r,side:Lt,blending:Ki,depthTest:!1,depthWrite:!1})}function gg(){return Ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vg(){return Ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ih}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _g(){return Ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $l(){return Ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ql(){return Ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xg(e){let t=new WeakMap,r=new WeakMap,i=null;function a(u,f=!1){return u==null?null:f?s(u):n(u)}function n(u){if(u&&u.isTexture){let f=u.mapping;if(f===ys||f===Ms)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new v0(m.height);return v.fromEquirectangularTexture(e,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===ys||f===Ms,v=f===Qi||f===Oa;if(m||v){let g=r.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Jl(e)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,r.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return m&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new Jl(e)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,r.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===ys?u.mapping=Qi:f===Ms&&(u.mapping=Oa),u}function l(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=r.get(f);m!==void 0&&(r.delete(f),m.dispose())}function d(){t=new WeakMap,r=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function bg(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let a=r(i);return a===null&&Hn("WebGLRenderer: "+i+" extension not supported."),a}}}function yg(e,t,r,i){let a={},n=new WeakMap,s=new FinalizationRegistry(m=>delete a[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete a[m.id],s.unregister(m);let v=n.get(m);v&&(t.remove(v),n.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,r.memory.geometries--}function c(m,v){return a[v.id]!==void 0||(v.addEventListener("dispose",o),a[v.id]=new WeakRef(v),s.register(v,v.id,v),r.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],e.ARRAY_BUFFER)}function d(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let b=v!==null?v.array.length:g.array.length/3-1,M=g.count>=65535?Xc:kc,y=new M(Math.ceil(b/3)*6,1),R=y.array;if(v!==null){let _=v.array;p=v.version;for(let S=0,P=0;S<b;S+=3){let L=_[S+0],I=_[S+1],V=_[S+2];R[P++]=L,R[P++]=I,R[P++]=I,R[P++]=V,R[P++]=V,R[P++]=L}}else{p=g.version;for(let _=0,S=0;_<b;_+=3){let P=_+0,L=_+1,I=_+2;R[S++]=P,R[S++]=L,R[S++]=L,R[S++]=I,R[S++]=I,R[S++]=P}}y.version=p;let E=n.get(m);E&&t.remove(E),n.set(m,y)}function u(m){let v=n.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&d(m)}else d(m);return n.get(m)}function f(){for(let m in a){let v=a[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Mg(e,t,r){let i;function a(d){i=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,u){e.drawElements(i,u,n,d*s),r.update(u,i,1)}function c(d,u,f){f!==0&&(e.drawElementsInstanced(i,u,n,d*s,f),r.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,n,d,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v];r.update(m,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sg(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(n/3);break;case e.LINES:r.lines+=o*(n/2);break;case e.LINE_STRIP:r.lines+=o*(n-1);break;case e.LINE_LOOP:r.lines+=o*n;break;case e.POINTS:r.points+=o*n;break;default:je("WebGLInfo: Unknown draw mode:",s);break}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:a,update:i}}function Tg(e,t,r){let i=new WeakMap,a=new Rt;function n(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let f=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",f)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;m===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let R=o.attributes.position.count*y,E=1;R>t.maxTextureSize&&(E=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let _=new Float32Array(R*E*4*d),S=new Bc(_,R,E,d);S.type=vr,S.needsUpdate=!0;let P=y*4;for(let L=0;L<d;L++){let I=p[L],V=b[L],K=M[L],D=R*E*4*L;for(let q=0;q<I.count;q++){let re=q*P;m===!0&&(a.fromBufferAttribute(I,q),_[D+re+0]=a.x,_[D+re+1]=a.y,_[D+re+2]=a.z,_[D+re+3]=0),v===!0&&(a.fromBufferAttribute(V,q),_[D+re+4]=a.x,_[D+re+5]=a.y,_[D+re+6]=a.z,_[D+re+7]=0),g===!0&&(a.fromBufferAttribute(K,q),_[D+re+8]=a.x,_[D+re+9]=a.y,_[D+re+10]=a.z,_[D+re+11]=K.itemSize===4?a.w:1)}}u={count:d,texture:S,size:new ge(R,E)},i.set(o,u),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function wg(e,t,r,i,a){let n=new WeakMap;function s(c){let h=a.render.frame,d=c.geometry,u=t.get(c,d);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(r.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&r.update(c.instanceColor,e.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;n.get(f)!==h&&(f.update(),n.set(f,h))}return u}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),r.remove(h.instanceMatrix),h.instanceColor!==null&&r.remove(h.instanceColor)}return{update:s,dispose:o}}var Eg={[bc]:"LINEAR_TONE_MAPPING",[yc]:"REINHARD_TONE_MAPPING",[Mc]:"CINEON_TONE_MAPPING",[Zo]:"ACES_FILMIC_TONE_MAPPING",[Tc]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[Sc]:"CUSTOM_TONE_MAPPING"};function Ag(e,t,r,i,a,n){let s=new Pr(t,r,{type:e,depthBuffer:a,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _t;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let d=new Wf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Dt(h,d),f=new Rh(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,b=null,M=[],y=!1;this.setSize=function(R,E){s.setSize(R,E),o!==null&&o.setSize(R,E),l!==null&&l.setSize(R,E);for(let _=0;_<M.length;_++){let S=M[_];S.setSize&&S.setSize(R,E)}},this.setEffects=function(R){M=R,y=M.length>0&&M[0].isRenderPass===!0;let E=s.width,_=s.height;M.length>0&&o===null&&(o=new Pr(E,_,{type:Ir,depthBuffer:!1,stencilBuffer:!1}),l=new Pr(E,_,{type:Ir,depthBuffer:!1,stencilBuffer:!1}));let S=a===!0&&M.some(P=>P.needsDepthTexture===!0);S!==(s.depthTexture!==null)&&(S===!0&&c===null&&(c=new ra(E,_),n===!0&&(c.format=ii,c.type=ea)),s.dispose(),s.depthTexture=S?c:null,s.resolveDepthBuffer=S,s.storeMultisampledDepthBuffer=S);for(let P=0;P<M.length;P++){let L=M[P];L.setSize&&L.setSize(E,_),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(R,E){if(g||R.toneMapping===Cr&&M.length===0)return!1;if(b=E,E!==null){let _=E.width,S=E.height;(s.width!==_||s.height!==S)&&this.setSize(_,S)}return y===!1&&R.setRenderTarget(s),p=R.toneMapping,R.toneMapping=Cr,!0},this.hasRenderPass=function(){return y},this.end=function(R,E){R.toneMapping=p,g=!0;let _=s,S=o;for(let P=0;P<M.length;P++){let L=M[P];L.enabled!==!1&&(L.render(R,S,_,E),L.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(m!==R.outputColorSpace||v!==R.toneMapping){m=R.outputColorSpace,v=R.toneMapping,d.defines={},ct.getTransfer(m)===vt&&(d.defines.SRGB_TRANSFER="");let P=Eg[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(b),R.render(u,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Dh=new hr,Uh=new ra(1,1),Oh=new Qc(1),Fh=new Bc,zh=new Pd,Bh=new $c,ec=[],tc=[],rc=new Float32Array(16),ic=new Float32Array(9),ac=new Float32Array(4);function sa(e,t,r){let i=e[0];if(i<=0||i>0)return e;let a=t*r,n=ec[a];if(n===void 0&&(n=new Float32Array(a),ec[a]=n),t!==0){i.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(n,o)}return n}function Ut(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function Ot(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function as(e,t){let r=tc[t];r===void 0&&(r=new Int32Array(t),tc[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function Rg(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function Cg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Ut(r,t))return;e.uniform2fv(this.addr,t),Ot(r,t)}}function Pg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(Ut(r,t))return;e.uniform3fv(this.addr,t),Ot(r,t)}}function Ng(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Ut(r,t))return;e.uniform4fv(this.addr,t),Ot(r,t)}}function Ig(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Ut(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ot(r,t)}else{if(Ut(r,i))return;ac.set(i),e.uniformMatrix2fv(this.addr,!1,ac),Ot(r,i)}}function Lg(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Ut(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ot(r,t)}else{if(Ut(r,i))return;ic.set(i),e.uniformMatrix3fv(this.addr,!1,ic),Ot(r,i)}}function Dg(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Ut(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ot(r,t)}else{if(Ut(r,i))return;rc.set(i),e.uniformMatrix4fv(this.addr,!1,rc),Ot(r,i)}}function Ug(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function Og(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Ut(r,t))return;e.uniform2iv(this.addr,t),Ot(r,t)}}function Fg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Ut(r,t))return;e.uniform3iv(this.addr,t),Ot(r,t)}}function zg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Ut(r,t))return;e.uniform4iv(this.addr,t),Ot(r,t)}}function Bg(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function Hg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Ut(r,t))return;e.uniform2uiv(this.addr,t),Ot(r,t)}}function Gg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Ut(r,t))return;e.uniform3uiv(this.addr,t),Ot(r,t)}}function Vg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Ut(r,t))return;e.uniform4uiv(this.addr,t),Ot(r,t)}}function ns(e){return e.version===0&&(e.compareFunction=Uc,e.needsUpdate=!0),e}function Wg(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=ns(Uh):n=Dh,r.setTexture2D(t||n,a)}function kg(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture3D(t||zh,a)}function Xg(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=ns(Oh):n=Bh,r.setTextureCube(t||n,a)}function jg(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture2DArray(t||Fh,a)}function qg(e){switch(e){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Ng;case 35674:return Ig;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ug;case 35667:case 35671:return Og;case 35668:case 35672:return Fg;case 35669:case 35673:return zg;case 5125:return Bg;case 36294:return Hg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return jg}}function Yg(e,t){e.uniform1fv(this.addr,t)}function Zg(e,t){let r=sa(t,this.size,2);e.uniform2fv(this.addr,r)}function Jg(e,t){let r=sa(t,this.size,3);e.uniform3fv(this.addr,r)}function Kg(e,t){let r=sa(t,this.size,4);e.uniform4fv(this.addr,r)}function $g(e,t){let r=sa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function Qg(e,t){let r=sa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function e2(e,t){let r=sa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function t2(e,t){e.uniform1iv(this.addr,t)}function r2(e,t){e.uniform2iv(this.addr,t)}function i2(e,t){e.uniform3iv(this.addr,t)}function a2(e,t){e.uniform4iv(this.addr,t)}function n2(e,t){e.uniform1uiv(this.addr,t)}function s2(e,t){e.uniform2uiv(this.addr,t)}function o2(e,t){e.uniform3uiv(this.addr,t)}function l2(e,t){e.uniform4uiv(this.addr,t)}function c2(e,t,r){let i=this.cache,a=t.length,n=as(r,a);Ut(i,n)||(e.uniform1iv(this.addr,n),Ot(i,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=ns(Uh):s=Dh;for(let o=0;o!==a;++o)r.setTexture2D(t[o]||s,n[o])}function h2(e,t,r){let i=this.cache,a=t.length,n=as(r,a);Ut(i,n)||(e.uniform1iv(this.addr,n),Ot(i,n));for(let s=0;s!==a;++s)r.setTexture3D(t[s]||zh,n[s])}function u2(e,t,r){let i=this.cache,a=t.length,n=as(r,a);Ut(i,n)||(e.uniform1iv(this.addr,n),Ot(i,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=ns(Oh):s=Bh;for(let o=0;o!==a;++o)r.setTextureCube(t[o]||s,n[o])}function d2(e,t,r){let i=this.cache,a=t.length,n=as(r,a);Ut(i,n)||(e.uniform1iv(this.addr,n),Ot(i,n));for(let s=0;s!==a;++s)r.setTexture2DArray(t[s]||Fh,n[s])}function f2(e){switch(e){case 5126:return Yg;case 35664:return Zg;case 35665:return Jg;case 35666:return Kg;case 35674:return $g;case 35675:return Qg;case 35676:return e2;case 5124:case 35670:return t2;case 35667:case 35671:return r2;case 35668:case 35672:return i2;case 35669:case 35673:return a2;case 5125:return n2;case 36294:return s2;case 36295:return o2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return h2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return d2}}var p2=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=qg(t.type)}},m2=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f2(t.type)}},g2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let a=0,n=i.length;a!==n;++a){let s=i[a];s.setValue(e,t[s.id],r)}}},Ks=/(\w+)(\])?(\[|\.)?/g;function nc(e,t){e.seq.push(t),e.map[t.id]=t}function v2(e,t,r){let i=e.name,a=i.length;for(Ks.lastIndex=0;;){let n=Ks.exec(i),s=Ks.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){nc(r,c===void 0?new p2(o,e,t):new m2(o,e,t));break}else{let h=r.map[o];h===void 0&&(h=new g2(o),nc(r,h)),r=h}}}var Wn=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<r;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);v2(s,o,this)}let i=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(n):a.push(n);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,r,i){let a=this.map[t];a!==void 0&&a.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,a=e.length;i!==a;++i){let n=e[i];n.id in t&&r.push(n)}return r}};function sc(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var _2=37297,x2=0;function b2(e,t){let r=e.split(`
`),i=[],a=Math.max(t-6,0),n=Math.min(t+6,r.length);for(let s=a;s<n;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}var oc=new Qe;function y2(e){ct._getMatrix(oc,ct.workingColorSpace,e);let t=`mat3( ${oc.elements.map(r=>r.toFixed(4))} )`;switch(ct.getTransfer(e)){case Zn:return[t,"LinearTransferOETF"];case vt:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function lc(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return r.toUpperCase()+`

`+a+`

`+b2(e.getShaderSource(t),s)}else return a}function M2(e,t){let r=y2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( ${r[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S2={[bc]:"Linear",[yc]:"Reinhard",[Mc]:"Cineon",[Zo]:"ACESFilmic",[Tc]:"AgX",[wc]:"Neutral",[Sc]:"Custom"};function T2(e,t){let r=S2[t];return r===void 0?(ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var Un=new U;function w2(){ct.getLuminanceCoefficients(Un);let e=Un.x.toFixed(4),t=Un.y.toFixed(4),r=Un.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E2(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function A2(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function R2(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),r[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function Ra(e){return e!==""}function cc(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C2=/^[ \t]*#include +<([\w\d./]+)>/gm;function qo(e){return e.replace(C2,P2)}function P2(e,t){let r=rt[t];if(r===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qo(r)}var N2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(e){return e.replace(N2,I2)}function I2(e,t,r,i){let a="";for(let n=parseInt(t);n<parseInt(r);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function dc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var L2={[Ca]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};function D2(e){return L2[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U2={[Oa]:"ENVMAP_MODE_REFRACTION"};function O2(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":U2[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F2={[Yo]:"ENVMAP_BLENDING_MULTIPLY",[ju]:"ENVMAP_BLENDING_MIX",[qu]:"ENVMAP_BLENDING_ADD"};function z2(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":F2[e.combine]||"ENVMAP_BLENDING_NONE"}function B2(e,t,r,i){let a=e.getContext(),n=r.defines,s=r.vertexShader,o=r.fragmentShader,l=D2(r),c=r.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=O2(r),d=z2(r),u=E2(r),f=A2(n),m=a.createProgram(),v,g,p=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(v=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,f].filter(Ra).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,f].filter(Ra).join(`
`),g.length>0&&(g+=`
`)):(v=[dc(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,f,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+r.diffuseRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexNormals?"#define HAS_NORMAL":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),g=[dc(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,f,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.envMap?"#define "+h:"",r.envMap?"#define "+d:"",r.envMapPMREM?"#define ENVMAP_MAX_LOD "+r.envMapMaxLod+".0":"",r.envMapPMREM?"#define ENVMAP_SIZE "+r.envMapSize+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.retroreflection?"#define USE_RETROREFLECTION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas||r.batchingColor?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==Cr?"#define TONE_MAPPING":"",r.toneMapping!==Cr?rt.tonemapping_pars_fragment:"",r.toneMapping!==Cr?T2("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,M2("linearToOutputTexel",r.outputColorSpace),w2(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(Ra).join(`
`)),s=qo(s),s=cc(s,r),s=hc(s,r),o=qo(o),o=cc(o,r),o=hc(o,r),s=uc(s),o=uc(o),r.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",r.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=p+v+s,M=p+g+o,y=sc(a,a.VERTEX_SHADER,b),R=sc(a,a.FRAGMENT_SHADER,M);a.attachShader(m,y),a.attachShader(m,R),r.index0AttributeName!==void 0?a.bindAttribLocation(m,0,r.index0AttributeName):r.hasPositionAttribute===!0&&a.bindAttribLocation(m,0,"position"),a.linkProgram(m);function E(L){if(e.debug.checkShaderErrors){let I=a.getProgramInfoLog(m)||"",V=a.getShaderInfoLog(y)||"",K=a.getShaderInfoLog(R)||"",D=I.trim(),q=V.trim(),re=K.trim(),X=!0,ye=!0;if(a.getProgramParameter(m,a.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,m,y,R);else{let $=lc(a,y,"vertex"),ee=lc(a,R,"fragment");je("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(m,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+$+`
`+ee)}else D!==""?ke("WebGLProgram: Program Info Log:",D):(q===""||re==="")&&(ye=!1);ye&&(L.diagnostics={runnable:X,programLog:D,vertexShader:{log:q,prefix:v},fragmentShader:{log:re,prefix:g}})}a.deleteShader(y),a.deleteShader(R),_=new Wn(a,m),S=R2(a,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=a.getProgramParameter(m,_2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(m),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=x2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=R,this}var H2=0,G2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(r)===!1&&(i.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new V2(e),t.set(e,r)),r}},V2=class{constructor(e){this.id=H2++,this.code=e,this.usedTimes=0}};function W2(e){return e===xi||e===Xn||e===jn}function k2(e,t,r,i,a,n){let s=new o0,o=new G2,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,P,L,I,V){let K=L.fog,D=I.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,re=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||q,re),ye=u[_.type],$=i.precision;_.precision!==null&&($=i.getMaxPrecision(_.precision),$!==_.precision&&ke("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));let ee=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,se=ee!==void 0?ee.length:0,Ee=0;D.morphAttributes.position!==void 0&&(Ee=1),D.morphAttributes.normal!==void 0&&(Ee=2),D.morphAttributes.color!==void 0&&(Ee=3);let Q,ae,Pe,Ie;if(ye){let Ue=wr[ye];Q=Ue.vertexShader,ae=Ue.fragmentShader}else{Q=_.vertexShader,ae=_.fragmentShader;let Ue=o.getVertexShaderStage(_),St=o.getFragmentShaderStage(_);o.update(_,Ue,St),Pe=Ue.id,Ie=St.id}let Ne=e.getRenderTarget(),ve=e.state.buffers.depth.getReversed(),Ze=I.isInstancedMesh===!0,st=I.isBatchedMesh===!0,Se=!!_.map,gt=!!_.matcap,ue=!!X,_e=ue&&X.isPMREMTexture===!0,pe=!!_.aoMap,Le=!!_.lightMap,xe=!!_.bumpMap&&_.wireframe===!1,Fe=!!_.normalMap,ze=!!_.displacementMap,et=!!_.emissiveMap,$e=!!_.metalnessMap,ot=!!_.roughnessMap,G=_.anisotropy>0,It=_.clearcoat>0,Je=_.diffuseRoughness>0,yt=_.dispersion>0,C=_.retroreflectivity>0,A=_.iridescence>0,B=_.sheen>0,te=_.transmission>0,ne=G&&!!_.anisotropyMap,w=It&&!!_.clearcoatMap,x=It&&!!_.clearcoatNormalMap,z=It&&!!_.clearcoatRoughnessMap,ie=Je&&!!_.diffuseRoughnessMap,Z=A&&!!_.iridescenceMap,de=A&&!!_.iridescenceThicknessMap,le=B&&!!_.sheenColorMap,F=B&&!!_.sheenRoughnessMap,W=!!_.specularMap,ce=!!_.specularColorMap,N=!!_.specularIntensityMap,Y=te&&!!_.transmissionMap,oe=te&&!!_.thicknessMap,he=!!_.gradientMap,Me=!!_.alphaMap,Te=_.alphaTest>0,Ge=!!_.alphaHash,me=!!_.extensions,Ke=Cr;_.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(Ke=e.toneMapping);let Xe=_e?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,lt={shaderID:ye,shaderType:_.type,shaderName:_.name,vertexShader:Q,fragmentShader:ae,defines:_.defines,customVertexShaderID:Pe,customFragmentShaderID:Ie,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:st,batchingColor:st&&I._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&I.instanceColor!==null,instancingMorph:Ze&&I.morphTexture!==null,outputColorSpace:Ne===null?e.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Se,matcap:gt,envMap:ue,envMapMode:ue&&X.mapping,envMapPMREM:_e,envMapMaxLod:_e?Xe.length-1:null,envMapSize:_e?Xe[0].width:null,aoMap:pe,lightMap:Le,bumpMap:xe,normalMap:Fe,displacementMap:ze,emissiveMap:et,normalMapObjectSpace:Fe&&_.normalMapType===Ju,normalMapTangentSpace:Fe&&_.normalMapType===za,packedNormalMap:Fe&&_.normalMapType===za&&W2(_.normalMap.format),metalnessMap:$e,roughnessMap:ot,anisotropy:G,anisotropyMap:ne,clearcoat:It,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:Je,diffuseRoughnessMap:ie,dispersion:yt,retroreflection:C,iridescence:A,iridescenceMap:Z,iridescenceThicknessMap:de,sheen:B,sheenColorMap:le,sheenRoughnessMap:F,specularMap:W,specularColorMap:ce,specularIntensityMap:N,transmission:te,transmissionMap:Y,thicknessMap:oe,gradientMap:he,opaque:_.transparent===!1&&_.blending===Pa&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:Te,alphaHash:Ge,combine:_.combine,mapUv:Se&&f(_.map.channel),aoMapUv:pe&&f(_.aoMap.channel),lightMapUv:Le&&f(_.lightMap.channel),bumpMapUv:xe&&f(_.bumpMap.channel),normalMapUv:Fe&&f(_.normalMap.channel),displacementMapUv:ze&&f(_.displacementMap.channel),emissiveMapUv:et&&f(_.emissiveMap.channel),metalnessMapUv:$e&&f(_.metalnessMap.channel),roughnessMapUv:ot&&f(_.roughnessMap.channel),anisotropyMapUv:ne&&f(_.anisotropyMap.channel),clearcoatMapUv:w&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:F&&f(_.sheenRoughnessMap.channel),specularMapUv:W&&f(_.specularMap.channel),specularColorMapUv:ce&&f(_.specularColorMap.channel),specularIntensityMapUv:N&&f(_.specularIntensityMap.channel),transmissionMapUv:Y&&f(_.transmissionMap.channel),thicknessMapUv:oe&&f(_.thicknessMap.channel),alphaMapUv:Me&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Fe||G),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Se||Me),fog:!!K,useFog:_.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:V.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Se&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:et&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Er,flipSided:_.side===Lt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:me&&_.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&_.extensions.multiDraw===!0||st)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function v(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(S,_),p(S,_),S.push(e.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function p(_,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function b(_){let S=u[_.type],P;if(S){let L=wr[S];P=Hf.clone(L.uniforms)}else P=_.uniforms;return P}function M(_,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new B2(e,S,_,a),c.push(P),h.set(S,P)),P}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:b,acquireProgram:M,releaseProgram:y,releaseShaderCache:R,programs:c,dispose:E}}function X2(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:r,remove:i,update:a,dispose:n}}function j2(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function fc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function pc(){let e=[],t=0,r=[],i=[],a=[];function n(){t=0,r.length=0,i.length=0,a.length=0}function s(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,v,g,p){let b=e[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:m,materialVariant:s(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},e[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=m,b.materialVariant=s(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=g,b.group=p),t++,b}function l(u,f,m,v,g,p,b){b.reversedDepth===!0&&(g=-g);let M=o(u,f,m,v,g,p);m.transmission>0?i.push(M):m.transparent===!0?a.push(M):r.push(M)}function c(u,f,m,v,g,p){let b=o(u,f,m,v,g,p);m.transmission>0?i.unshift(b):m.transparent===!0?a.unshift(b):r.unshift(b)}function h(u,f){r.length>1&&r.sort(u||j2),i.length>1&&i.sort(f||fc),a.length>1&&a.sort(f||fc)}function d(){for(let u=t,f=e.length;u<f;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:r,transmissive:i,transparent:a,init:n,push:l,unshift:c,finish:d,sort:h}}function q2(){let e=new WeakMap;function t(i,a){let n=e.get(i),s;return n===void 0?(s=new pc,e.set(i,[s])):a>=n.length?(s=new pc,n.push(s)):s=n[a],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function Y2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={direction:new U,color:new He};break;case"SpotLight":r={position:new U,direction:new U,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new U,color:new He,distance:0,decay:0};break;case"HemisphereLight":r={direction:new U,skyColor:new He,groundColor:new He};break;case"RectAreaLight":r={color:new He,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=r,r}}}function Z2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var J2=0;function K2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function $2(e){let t=new Y2,r=Z2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let a=new U,n=new Ye,s=new Ye;function o(c){let h=0,d=0,u=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,b=0,M=0,y=0,R=0,E=0,_=0,S=0,P=0,L=0;c.sort(K2);for(let V=0,K=c.length;V<K;V++){let D=c[V],q=D.color,re=D.intensity,X=D.distance,ye=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===xi?ye=D.shadow.map.texture:ye=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=q.r*re,d+=q.g*re,u+=q.b*re;else if(D.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(D.sh.coefficients[$],re);L++}else if(D.isSunLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,se=r.get(D);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[m]=se,i.sunShadowMap[m]=ye;let Ee=ee.getViewportCount();for(let Q=0;Q<Ee;Q++)i.sunShadowMatrix[v+Q]=ee.getMatrix(Q),i.sunShadowCascade[v+Q]=ee._cascadeData[Q];v+=Ee,m++}i.sun[f]=$,f++}else if(D.isDirectionalLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,se=r.get(D);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,i.directionalShadow[g]=se,i.directionalShadowMap[g]=ye,i.directionalShadowMatrix[g]=D.shadow.matrix,R++}i.directional[g]=$,g++}else if(D.isSpotLight){let $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(q).multiplyScalar(re),$.distance=X,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,i.spot[b]=$;let ee=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,ee.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[b]=ee.matrix,D.castShadow){let se=r.get(D);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,i.spotShadow[b]=se,i.spotShadowMap[b]=ye,_++}b++}else if(D.isRectAreaLight){let $=t.get(D);$.color.copy(q).multiplyScalar(re),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=$,M++}else if(D.isPointLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let ee=D.shadow,se=r.get(D);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,se.shadowCameraNear=ee.camera.near,se.shadowCameraFar=ee.camera.far,i.pointShadow[p]=se,i.pointShadowMap[p]=ye,i.pointShadowMatrix[p]=D.shadow.matrix,E++}i.point[p]=$,p++}else if(D.isHemisphereLight){let $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(re),$.groundColor.copy(D.groundColor).multiplyScalar(re),i.hemi[y]=$,y++}}M>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==b||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==R||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==S||I.numLightProbes!==L)&&(i.sun.length=f,i.directional.length=g,i.spot.length=b,i.rectArea.length=M,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=L,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=b,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=R,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=S,I.numLightProbes=L,i.version=J2++)}function l(c,h){let d=0,u=0,f=0,m=0,v=0,g=0,p=h.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let y=c[b];if(y.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(p),u++}else if(y.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),s.identity(),n.copy(y.matrixWorld),n.premultiply(p),s.extractRotation(n),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(s),R.halfHeight.applyMatrix4(s),v++}else if(y.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function mc(e){let t=new $2(e),r=[],i=[],a=[];function n(d){h.camera=d,r.length=0,i.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):r.push(d)}function o(d){i.push(d)}function l(){t.setup(r),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(r,d)}let h={lightsArray:r,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function Q2(e){let t=new WeakMap;function r(a,n=0){let s=t.get(a),o;return s===void 0?(o=new mc(e),t.set(a,[o])):n>=s.length?(o=new mc(e),s.push(o)):o=s[n],o}function i(){t=new WeakMap}return{get:r,dispose:i}}var ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],iv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],gc=new Ye,wa=new U,$s=new U;function av(e,t,r){let i=new Ga,a=new ge,n=new ge,s=new Rt,o=new jf,l=new qf,c={},h=r.maxTextureSize,d={[ai]:Lt,[Lt]:ai,[Er]:Er},u=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:ev,fragmentShader:tv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new _t;m.setAttribute("position",new or(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Dt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ca;let p=this.type;this.render=function(E,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Au&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ca);let P=e.getRenderTarget(),L=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),V=e.state;V.setBlending(Ki),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let K=p!==this.type;K&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(q=>q.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,q=E.length;D<q;D++){let re=E[D],X=re.shadow;if(X===void 0){ke("WebGLShadowMap:",re,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;a.copy(X.mapSize);let ye=X.getFrameExtents();a.multiply(ye),n.copy(X.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/ye.x),a.x=n.x*ye.x,X.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/ye.y),a.y=n.y*ye.y,X.mapSize.y=n.y));let $=e.state.buffers.depth.getReversed();if(X.camera._reversedDepth=$,X.map===null||K===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ea){if(re.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Pr(a.x,a.y,{format:xi,type:Ir,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),X.map.texture.name=re.name+".shadowMap",X.map.depthTexture=new ra(a.x,a.y,vr),X.map.depthTexture.name=re.name+".shadowMapDepth",X.map.depthTexture.format=ni,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ht,X.map.depthTexture.magFilter=Ht}else re.isPointLight?(X.map=new v0(a.x),X.map.depthTexture=new Qc(a.x,Nr)):(X.map=new Pr(a.x,a.y),X.map.depthTexture=new ra(a.x,a.y,Nr)),X.map.depthTexture.name=re.name+".shadowMap",X.map.depthTexture.format=ni,this.type===Ca?(X.map.depthTexture.compareFunction=$?Dc:Lc,X.map.depthTexture.minFilter=Gt,X.map.depthTexture.magFilter=Gt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ht,X.map.depthTexture.magFilter=Ht);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==a.x||X.map.height!==a.y)&&X.map.setSize(a.x,a.y);let ee=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();re.isPointLight!==!0&&X.updateMatrices(re,S);let se=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let Ee=0;Ee<ee;Ee++){let Q=X.getCamera(Ee);if(re.isPointLight){let ae=X.camera,Pe=X.matrix,Ie=re.distance||ae.far;Ie!==ae.far&&(ae.far=Ie,ae.updateProjectionMatrix()),wa.setFromMatrixPosition(re.matrixWorld),ae.position.copy(wa),$s.copy(ae.position),$s.add(rv[Ee]),ae.up.copy(iv[Ee]),ae.lookAt($s),ae.updateMatrixWorld(),Pe.makeTranslation(-wa.x,-wa.y,-wa.z),gc.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),X._frustum.setFromProjectionMatrix(gc,ae.coordinateSystem,ae.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)e.setRenderTarget(X.map,Ee),e.clear();else{Ee===0&&(e.setRenderTarget(X.map),e.clear());let ae=X.getViewport(Ee);s.set(n.x*ae.x,n.y*ae.y,n.x*ae.z,n.y*ae.w),V.viewport(s)}i=X.getFrustum(Ee),y(_,S,Q,re,se,this.type)}X.isPointLightShadow!==!0&&this.type===Ea&&b(X,S),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,e.setRenderTarget(P,L,I)};function b(E,_){let S=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Pr(a.x,a.y,{format:xi,type:Ir}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(_,null,S,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(_,null,S,f,v,null)}function M(E,_,S,P){let L=null,I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)L=I;else if(L=S.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let V=L.uuid,K=_.uuid,D=c[V];D===void 0&&(D={},c[V]=D);let q=D[K];q===void 0&&(q=L.clone(),D[K]=q,_.addEventListener("dispose",R)),L=q}if(L.visible=_.visible,L.wireframe=_.wireframe,P===Ea?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:d[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let V=e.properties.get(L);V.light=S}return L}function y(E,_,S,P,L,I){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Ea)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let K=t.update(E),D=E.material;if(Array.isArray(D)){let q=K.groups;for(let re=0,X=q.length;re<X;re++){let ye=q[re],$=D[ye.materialIndex];if($&&$.visible){let ee=M(E,$,P,I);E.onBeforeShadow(e,E,_,S,K,ee,ye),e.renderBufferDirect(S,null,K,ee,E,ye),E.onAfterShadow(e,E,_,S,K,ee,ye)}}}else if(D.visible){let q=M(E,D,P,I);E.onBeforeShadow(e,E,_,S,K,q,null),e.renderBufferDirect(S,null,K,q,E,null),E.onAfterShadow(e,E,_,S,K,q,null)}}let V=E.children;for(let K=0,D=V.length;K<D;K++)y(V[K],_,S,P,L,I)}function R(E){E.target.removeEventListener("dispose",R);for(let _ in c){let S=c[_],P=E.target.uuid;P in S&&(S[P].dispose(),delete S[P])}}}function nv(e,t){function r(){let N=!1,Y=new Rt,oe=null,he=new Rt(0,0,0,0);return{setMask:function(Me){oe!==Me&&!N&&(e.colorMask(Me,Me,Me,Me),oe=Me)},setLocked:function(Me){N=Me},setClear:function(Me,Te,Ge,me,Ke){Ke===!0&&(Me*=me,Te*=me,Ge*=me),Y.set(Me,Te,Ge,me),he.equals(Y)===!1&&(e.clearColor(Me,Te,Ge,me),he.copy(Y))},reset:function(){N=!1,oe=null,he.set(-1,0,0,0)}}}function i(){let N=!1,Y=!1,oe=null,he=null,Me=null;return{setReversed:function(Te){if(Y!==Te){let Ge=t.get("EXT_clip_control");Te?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Y=Te;let me=Me;Me=null,this.setClear(me)}},getReversed:function(){return Y},setTest:function(Te){Te?ve(e.DEPTH_TEST):Ze(e.DEPTH_TEST)},setMask:function(Te){oe!==Te&&!N&&(e.depthMask(Te),oe=Te)},setFunc:function(Te){if(Y&&(Te=ld[Te]),he!==Te){switch(Te){case eo:e.depthFunc(e.NEVER);break;case to:e.depthFunc(e.ALWAYS);break;case ro:e.depthFunc(e.LESS);break;case Ua:e.depthFunc(e.LEQUAL);break;case io:e.depthFunc(e.EQUAL);break;case ao:e.depthFunc(e.GEQUAL);break;case no:e.depthFunc(e.GREATER);break;case so:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=Te}},setLocked:function(Te){N=Te},setClear:function(Te){Me!==Te&&(Me=Te,Y&&(Te=1-Te),e.clearDepth(Te))},reset:function(){N=!1,oe=null,he=null,Me=null,Y=!1}}}function a(){let N=!1,Y=null,oe=null,he=null,Me=null,Te=null,Ge=null,me=null,Ke=null;return{setTest:function(Xe){N||(Xe?ve(e.STENCIL_TEST):Ze(e.STENCIL_TEST))},setMask:function(Xe){Y!==Xe&&!N&&(e.stencilMask(Xe),Y=Xe)},setFunc:function(Xe,lt,Ue){(oe!==Xe||he!==lt||Me!==Ue)&&(e.stencilFunc(Xe,lt,Ue),oe=Xe,he=lt,Me=Ue)},setOp:function(Xe,lt,Ue){(Te!==Xe||Ge!==lt||me!==Ue)&&(e.stencilOp(Xe,lt,Ue),Te=Xe,Ge=lt,me=Ue)},setLocked:function(Xe){N=Xe},setClear:function(Xe){Ke!==Xe&&(e.clearStencil(Xe),Ke=Xe)},reset:function(){N=!1,Y=null,oe=null,he=null,Me=null,Te=null,Ge=null,me=null,Ke=null}}}let n=new r,s=new i,o=new a,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],v=null,g=!1,p=null,b=null,M=null,y=null,R=null,E=null,_=null,S=new He(0,0,0),P=0,L=!1,I=null,V=null,K=null,D=null,q=null,re=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ye=0,$=e.getParameter(e.VERSION);$.indexOf("WebGL")!==-1?(ye=parseFloat(/^WebGL (\d)/.exec($)[1]),X=ye>=1):$.indexOf("OpenGL ES")!==-1&&(ye=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=ye>=2);let ee=null,se={},Ee=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),ae=new Rt().fromArray(Ee),Pe=new Rt().fromArray(Q);function Ie(N,Y,oe,he){let Me=new Uint8Array(4),Te=e.createTexture();e.bindTexture(N,Te),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ge=0;Ge<oe;Ge++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(Y,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,Me):e.texImage2D(Y+Ge,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Me);return Te}let Ne={};Ne[e.TEXTURE_2D]=Ie(e.TEXTURE_2D,e.TEXTURE_2D,1),Ne[e.TEXTURE_CUBE_MAP]=Ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[e.TEXTURE_2D_ARRAY]=Ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ne[e.TEXTURE_3D]=Ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ve(e.DEPTH_TEST),s.setFunc(Ua),xe(!1),Fe(Q0),ve(e.CULL_FACE),pe(Ki);function ve(N){h[N]!==!0&&(e.enable(N),h[N]=!0)}function Ze(N){h[N]!==!1&&(e.disable(N),h[N]=!1)}function st(N,Y){return u[N]!==Y?(e.bindFramebuffer(N,Y),u[N]=Y,N===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=Y),N===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=Y),!0):!1}function Se(N,Y){let oe=m,he=!1;if(N){oe=f.get(Y),oe===void 0&&(oe=[],f.set(Y,oe));let Me=N.textures;if(oe.length!==Me.length||oe[0]!==e.COLOR_ATTACHMENT0){for(let Te=0,Ge=Me.length;Te<Ge;Te++)oe[Te]=e.COLOR_ATTACHMENT0+Te;oe.length=Me.length,he=!0}}else oe[0]!==e.BACK&&(oe[0]=e.BACK,he=!0);he&&e.drawBuffers(oe)}function gt(N){return v!==N?(e.useProgram(N),v=N,!0):!1}let ue={[qi]:e.FUNC_ADD,[Cu]:e.FUNC_SUBTRACT,[Pu]:e.FUNC_REVERSE_SUBTRACT};ue[Nu]=e.MIN,ue[Iu]=e.MAX;let _e={[Lu]:e.ZERO,[Du]:e.ONE,[Uu]:e.SRC_COLOR,[_c]:e.SRC_ALPHA,[Gu]:e.SRC_ALPHA_SATURATE,[Bu]:e.DST_COLOR,[Fu]:e.DST_ALPHA,[Ou]:e.ONE_MINUS_SRC_COLOR,[xc]:e.ONE_MINUS_SRC_ALPHA,[Hu]:e.ONE_MINUS_DST_COLOR,[zu]:e.ONE_MINUS_DST_ALPHA,[Vu]:e.CONSTANT_COLOR,[Wu]:e.ONE_MINUS_CONSTANT_COLOR,[ku]:e.CONSTANT_ALPHA,[Xu]:e.ONE_MINUS_CONSTANT_ALPHA};function pe(N,Y,oe,he,Me,Te,Ge,me,Ke,Xe){if(N===Ki){g===!0&&(Ze(e.BLEND),g=!1);return}if(g===!1&&(ve(e.BLEND),g=!0),N!==Ru){if(N!==p||Xe!==L){if((b!==qi||R!==qi)&&(e.blendEquation(e.FUNC_ADD),b=qi,R=qi),Xe)switch(N){case Pa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qs:e.blendFunc(e.ONE,e.ONE);break;case el:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case tl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:je("WebGLState: Invalid blending: ",N);break}else switch(N){case Pa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case el:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tl:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",N);break}M=null,y=null,E=null,_=null,S.set(0,0,0),P=0,p=N,L=Xe}return}Me=Me||Y,Te=Te||oe,Ge=Ge||he,(Y!==b||Me!==R)&&(e.blendEquationSeparate(ue[Y],ue[Me]),b=Y,R=Me),(oe!==M||he!==y||Te!==E||Ge!==_)&&(e.blendFuncSeparate(_e[oe],_e[he],_e[Te],_e[Ge]),M=oe,y=he,E=Te,_=Ge),(me.equals(S)===!1||Ke!==P)&&(e.blendColor(me.r,me.g,me.b,Ke),S.copy(me),P=Ke),p=N,L=!1}function Le(N,Y){N.side===Er?Ze(e.CULL_FACE):ve(e.CULL_FACE);let oe=N.side===Lt;Y&&(oe=!oe),xe(oe),N.blending===Pa&&N.transparent===!1?pe(Ki):pe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),n.setMask(N.colorWrite);let he=N.stencilWrite;o.setTest(he),he&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),et(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(e.SAMPLE_ALPHA_TO_COVERAGE):Ze(e.SAMPLE_ALPHA_TO_COVERAGE)}function xe(N){I!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),I=N)}function Fe(N){N!==wu?(ve(e.CULL_FACE),N!==V&&(N===Q0?e.cullFace(e.BACK):N===Eu?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ze(e.CULL_FACE),V=N}function ze(N){N!==K&&(X&&e.lineWidth(N),K=N)}function et(N,Y,oe){N?(ve(e.POLYGON_OFFSET_FILL),(D!==Y||q!==oe)&&(D=Y,q=oe,s.getReversed()&&(Y=-Y,oe=-oe),e.polygonOffset(Y,oe))):Ze(e.POLYGON_OFFSET_FILL)}function $e(N){N?ve(e.SCISSOR_TEST):Ze(e.SCISSOR_TEST)}function ot(N){N===void 0&&(N=e.TEXTURE0+re-1),ee!==N&&(e.activeTexture(N),ee=N)}function G(N,Y,oe){oe===void 0&&(ee===null?oe=e.TEXTURE0+re-1:oe=ee);let he=se[oe];he===void 0&&(he={type:void 0,texture:void 0},se[oe]=he),(he.type!==N||he.texture!==Y)&&(ee!==oe&&(e.activeTexture(oe),ee=oe),e.bindTexture(N,Y||Ne[N]),he.type=N,he.texture=Y)}function It(){let N=se[ee];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Je(){try{e.compressedTexImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function yt(){try{e.compressedTexImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function C(){try{e.texSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function A(){try{e.texSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function B(){try{e.compressedTexSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function te(){try{e.compressedTexSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function ne(){try{e.texStorage2D(...arguments)}catch(N){je("WebGLState:",N)}}function w(){try{e.texStorage3D(...arguments)}catch(N){je("WebGLState:",N)}}function x(){try{e.texImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function z(){try{e.texImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function ie(N){return d[N]!==void 0?d[N]:e.getParameter(N)}function Z(N,Y){d[N]!==Y&&(e.pixelStorei(N,Y),d[N]=Y)}function de(N){ae.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),ae.copy(N))}function le(N){Pe.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),Pe.copy(N))}function F(N,Y){let oe=c.get(Y);oe===void 0&&(oe=new WeakMap,c.set(Y,oe));let he=oe.get(N);he===void 0&&(he=e.getUniformBlockIndex(Y,N.name),e.uniformBlockBinding(Y,he,he),oe.set(N,he))}function W(N,Y,oe){let he=c.get(Y).get(N);l[he]!==oe&&(e.bindBufferBase(e.UNIFORM_BUFFER,he,oe),l[he]=oe)}function ce(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},ee=null,se={},u={},l={},f=new WeakMap,m=[],v=null,g=!1,p=null,b=null,M=null,y=null,R=null,E=null,_=null,S=new He(0,0,0),P=0,L=!1,I=null,V=null,K=null,D=null,q=null,ae.set(0,0,e.canvas.width,e.canvas.height),Pe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:ve,disable:Ze,bindFramebuffer:st,drawBuffers:Se,useProgram:gt,setBlending:pe,setMaterial:Le,setFlipSided:xe,setCullFace:Fe,setLineWidth:ze,setPolygonOffset:et,setScissorTest:$e,activeTexture:ot,bindTexture:G,unbindTexture:It,compressedTexImage2D:Je,compressedTexImage3D:yt,texImage2D:x,texImage3D:z,pixelStorei:Z,getParameter:ie,updateUBOMapping:F,uniformBlockBinding:W,texStorage2D:ne,texStorage3D:w,texSubImage2D:C,texSubImage3D:A,compressedTexSubImage2D:B,compressedTexSubImage3D:te,scissor:de,viewport:le,reset:ce}}function sv(e,t,r,i,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(w=>m.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return g?new OffscreenCanvas(w,x):Jn("canvas")}function b(w,x,z){let ie=1,Z=ne(w);if((Z.width>z||Z.height>z)&&(ie=z/Math.max(Z.width,Z.height)),ie<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let de=Math.floor(ie*Z.width),le=Math.floor(ie*Z.height);u===void 0&&(u=p(de,le));let F=x?p(de,le):u;return F.width=de,F.height=le,F.getContext("2d").drawImage(w,0,0,de,le),ke("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+de+"x"+le+")."),F}else return"data"in w&&ke("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function M(w){return w.generateMipmaps}function y(w){e.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(w,x,z,ie,Z,de=!1){if(w!==null){if(e[w]!==void 0)return e[w];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let le;ie&&(le=t.get("EXT_texture_norm16"),le||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=x;if(x===e.RED&&(z===e.FLOAT&&(F=e.R32F),z===e.HALF_FLOAT&&(F=e.R16F),z===e.UNSIGNED_BYTE&&(F=e.R8),z===e.UNSIGNED_SHORT&&le&&(F=le.R16_EXT),z===e.SHORT&&le&&(F=le.R16_SNORM_EXT)),x===e.RED_INTEGER&&(z===e.UNSIGNED_BYTE&&(F=e.R8UI),z===e.UNSIGNED_SHORT&&(F=e.R16UI),z===e.UNSIGNED_INT&&(F=e.R32UI),z===e.BYTE&&(F=e.R8I),z===e.SHORT&&(F=e.R16I),z===e.INT&&(F=e.R32I)),x===e.RG&&(z===e.FLOAT&&(F=e.RG32F),z===e.HALF_FLOAT&&(F=e.RG16F),z===e.UNSIGNED_BYTE&&(F=e.RG8),z===e.UNSIGNED_SHORT&&le&&(F=le.RG16_EXT),z===e.SHORT&&le&&(F=le.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(z===e.UNSIGNED_BYTE&&(F=e.RG8UI),z===e.UNSIGNED_SHORT&&(F=e.RG16UI),z===e.UNSIGNED_INT&&(F=e.RG32UI),z===e.BYTE&&(F=e.RG8I),z===e.SHORT&&(F=e.RG16I),z===e.INT&&(F=e.RG32I)),x===e.RGB_INTEGER&&(z===e.UNSIGNED_BYTE&&(F=e.RGB8UI),z===e.UNSIGNED_SHORT&&(F=e.RGB16UI),z===e.UNSIGNED_INT&&(F=e.RGB32UI),z===e.BYTE&&(F=e.RGB8I),z===e.SHORT&&(F=e.RGB16I),z===e.INT&&(F=e.RGB32I)),x===e.RGBA_INTEGER&&(z===e.UNSIGNED_BYTE&&(F=e.RGBA8UI),z===e.UNSIGNED_SHORT&&(F=e.RGBA16UI),z===e.UNSIGNED_INT&&(F=e.RGBA32UI),z===e.BYTE&&(F=e.RGBA8I),z===e.SHORT&&(F=e.RGBA16I),z===e.INT&&(F=e.RGBA32I)),x===e.RGB&&(z===e.UNSIGNED_SHORT&&le&&(F=le.RGB16_EXT),z===e.SHORT&&le&&(F=le.RGB16_SNORM_EXT),z===e.UNSIGNED_INT_5_9_9_9_REV&&(F=e.RGB9_E5),z===e.UNSIGNED_INT_10F_11F_11F_REV&&(F=e.R11F_G11F_B10F)),x===e.RGBA){let W=de?Zn:ct.getTransfer(Z);z===e.FLOAT&&(F=e.RGBA32F),z===e.HALF_FLOAT&&(F=e.RGBA16F),z===e.UNSIGNED_BYTE&&(F=W===vt?e.SRGB8_ALPHA8:e.RGBA8),z===e.UNSIGNED_SHORT&&le&&(F=le.RGBA16_EXT),z===e.SHORT&&le&&(F=le.RGBA16_SNORM_EXT),z===e.UNSIGNED_SHORT_4_4_4_4&&(F=e.RGBA4),z===e.UNSIGNED_SHORT_5_5_5_1&&(F=e.RGB5_A1)}return(F===e.R16F||F===e.R32F||F===e.RG16F||F===e.RG32F||F===e.RGBA16F||F===e.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function _(w,x){let z;return w?x===null||x===Nr||x===ea?z=e.DEPTH24_STENCIL8:x===vr?z=e.DEPTH32F_STENCIL8:x===Fa&&(z=e.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Nr||x===ea?z=e.DEPTH_COMPONENT24:x===vr?z=e.DEPTH_COMPONENT32F:x===Fa&&(z=e.DEPTH_COMPONENT16),z}function S(w,x){return M(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ht&&w.minFilter!==Gt?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function P(w){let x=new WeakRef(w);i.get(w).__ref=x,m.add(x),v.register(w,x,x)}function L(w){let x=i.get(w).__ref;x!==void 0&&(m.delete(x),v.unregister(x))}function I(w){K(w.target)}function V(w){D(w.target)}function K(w){w.removeEventListener("dispose",I),L(w),re(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function D(w){w.removeEventListener("dispose",V),L(w),ye(w)}function q(){for(let w of m){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?D(x):K(x))}m.clear(),d.clear()}function re(w){let x=i.get(w);if(x.__webglInit===void 0)return;let z=w.source,ie=f.get(z);if(ie){let Z=ie[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&X(w),Object.keys(ie).length===0&&f.delete(z)}i.remove(w)}function X(w){let x=i.get(w);e.deleteTexture(x.__webglTexture);let z=w.source,ie=f.get(z);delete ie[x.__cacheKey],s.memory.textures--}function ye(w){let x=i.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&K(z),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let de=0;de<x.__webglFramebuffer[Z].length;de++)e.deleteFramebuffer(x.__webglFramebuffer[Z][de]);else e.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)e.deleteFramebuffer(x.__webglFramebuffer[Z]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ie=w.textures;for(let Z=0,de=ie.length;Z<de;Z++){let le=i.get(ie[Z]);le.__webglTexture&&(e.deleteTexture(le.__webglTexture),s.memory.textures--),i.remove(ie[Z])}i.remove(w)}let $=0;function ee(){$=0}function se(){return $}function Ee(w){$=w}function Q(){let w=$;return w>=a.maxTextures&&ke("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+a.maxTextures),$+=1,w}function ae(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function Pe(w,x){let z=i.get(w);if(w.isVideoTexture&&B(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let ie=w.image;if(ie===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(z,w,x);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+x)}function Ie(w,x){let z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Le(z,w,x);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);r.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+x)}function Ne(w,x){let z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Le(z,w,x);return}r.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+x)}function ve(w,x){let z=i.get(w);if(w.version>0&&z.__version!==w.version){xe(z,w,x);return}r.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+x)}let Ze={[kn]:e.REPEAT,[Ar]:e.CLAMP_TO_EDGE,[oo]:e.MIRRORED_REPEAT},st={[Ht]:e.NEAREST,[Yu]:e.NEAREST_MIPMAP_NEAREST,[an]:e.NEAREST_MIPMAP_LINEAR,[Gt]:e.LINEAR,[Ss]:e.LINEAR_MIPMAP_NEAREST,[ri]:e.LINEAR_MIPMAP_LINEAR},Se={[$u]:e.NEVER,[Uc]:e.ALWAYS,[Qu]:e.LESS,[Lc]:e.LEQUAL,[ed]:e.EQUAL,[Dc]:e.GEQUAL,[td]:e.GREATER,[rd]:e.NOTEQUAL};function gt(w,x){if(x.type===vr&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Gt||x.magFilter===Ss||x.magFilter===an||x.magFilter===ri||x.minFilter===Gt||x.minFilter===Ss||x.minFilter===an||x.minFilter===ri)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,Ze[x.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,Ze[x.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,Ze[x.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,st[x.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,st[x.minFilter]),x.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Se[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ht||x.minFilter!==an&&x.minFilter!==ri||x.type===vr&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ue(w,x){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",I),P(x));let ie=x.source,Z=f.get(ie);Z===void 0&&(Z={},f.set(ie,Z));let de=ae(x);if(de!==w.__cacheKey){Z[de]===void 0&&(Z[de]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,z=!0),Z[de].usedTimes++;let le=Z[w.__cacheKey];le!==void 0&&(Z[w.__cacheKey].usedTimes--,le.usedTimes===0&&X(x)),w.__cacheKey=de,w.__webglTexture=Z[de].texture}return z}function _e(w,x,z){return Math.floor(Math.floor(w/z)/x)}function pe(w,x,z,ie){let Z=w.updateRanges;if(Z.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,z,ie,x.data);else{Z.sort((ce,N)=>ce.start-N.start);let de=0;for(let ce=1;ce<Z.length;ce++){let N=Z[de],Y=Z[ce],oe=N.start+N.count,he=_e(Y.start,x.width,4),Me=_e(N.start,x.width,4);Y.start<=oe+1&&he===Me&&_e(Y.start+Y.count-1,x.width,4)===he?N.count=Math.max(N.count,Y.start+Y.count-N.start):(++de,Z[de]=Y)}Z.length=de+1;let le=r.getParameter(e.UNPACK_ROW_LENGTH),F=r.getParameter(e.UNPACK_SKIP_PIXELS),W=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let ce=0,N=Z.length;ce<N;ce++){let Y=Z[ce],oe=Math.floor(Y.start/4),he=Math.ceil(Y.count/4),Me=oe%x.width,Te=Math.floor(oe/x.width),Ge=he;r.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),r.pixelStorei(e.UNPACK_SKIP_ROWS,Te),r.texSubImage2D(e.TEXTURE_2D,0,Me,Te,Ge,1,z,ie,x.data)}w.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,le),r.pixelStorei(e.UNPACK_SKIP_PIXELS,F),r.pixelStorei(e.UNPACK_SKIP_ROWS,W)}}function Le(w,x,z){let ie=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ie=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ie=e.TEXTURE_3D);let Z=ue(w,x),de=x.source;r.bindTexture(ie,w.__webglTexture,e.TEXTURE0+z);let le=i.get(de);if(de.version!==le.__version||Z===!0){if(r.activeTexture(e.TEXTURE0+z),!(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)){let me=ct.getPrimaries(ct.workingColorSpace),Ke=x.colorSpace===ti?null:ct.getPrimaries(x.colorSpace),Xe=x.colorSpace===ti||me===Ke?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}r.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let F=b(x.image,!1,a.maxTextureSize);F=te(x,F);let W=n.convert(x.format,x.colorSpace),ce=n.convert(x.type),N=E(x.internalFormat,W,ce,x.normalized,x.colorSpace,x.isVideoTexture);gt(ie,x);let Y,oe=x.mipmaps,he=x.isVideoTexture!==!0,Me=le.__version===void 0||Z===!0,Te=de.dataReady,Ge=S(x,F);if(x.isDepthTexture)N=_(x.format===ii,x.type),Me&&(he?r.texStorage2D(e.TEXTURE_2D,1,N,F.width,F.height):r.texImage2D(e.TEXTURE_2D,0,N,F.width,F.height,0,W,ce,null));else if(x.isDataTexture)if(oe.length>0){he&&Me&&r.texStorage2D(e.TEXTURE_2D,Ge,N,oe[0].width,oe[0].height);for(let me=0,Ke=oe.length;me<Ke;me++)Y=oe[me],he?Te&&r.texSubImage2D(e.TEXTURE_2D,me,0,0,Y.width,Y.height,W,ce,Y.data):r.texImage2D(e.TEXTURE_2D,me,N,Y.width,Y.height,0,W,ce,Y.data);x.generateMipmaps=!1}else he?(Me&&r.texStorage2D(e.TEXTURE_2D,Ge,N,F.width,F.height),Te&&pe(x,F,W,ce)):r.texImage2D(e.TEXTURE_2D,0,N,F.width,F.height,0,W,ce,F.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){he&&Me&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Ge,N,oe[0].width,oe[0].height,F.depth);for(let me=0,Ke=oe.length;me<Ke;me++)if(Y=oe[me],x.format!==Rr)if(W!==null)if(he){if(Te)if(x.layerUpdates.size>0){let Xe=Yl(Y.width,Y.height,x.format,x.type);for(let lt of x.layerUpdates){let Ue=Y.data.subarray(lt*Xe/Y.data.BYTES_PER_ELEMENT,(lt+1)*Xe/Y.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,lt,Y.width,Y.height,1,W,Ue)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,Y.width,Y.height,F.depth,W,Y.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,me,N,Y.width,Y.height,F.depth,0,Y.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Te&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,Y.width,Y.height,F.depth,W,ce,Y.data):r.texImage3D(e.TEXTURE_2D_ARRAY,me,N,Y.width,Y.height,F.depth,0,W,ce,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{he&&Me&&r.texStorage2D(e.TEXTURE_2D,Ge,N,oe[0].width,oe[0].height);for(let me=0,Ke=oe.length;me<Ke;me++)Y=oe[me],x.format!==Rr?W!==null?he?Te&&r.compressedTexSubImage2D(e.TEXTURE_2D,me,0,0,Y.width,Y.height,W,Y.data):r.compressedTexImage2D(e.TEXTURE_2D,me,N,Y.width,Y.height,0,Y.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Te&&r.texSubImage2D(e.TEXTURE_2D,me,0,0,Y.width,Y.height,W,ce,Y.data):r.texImage2D(e.TEXTURE_2D,me,N,Y.width,Y.height,0,W,ce,Y.data)}else if(x.isDataArrayTexture)if(he){if(Me&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Ge,N,F.width,F.height,F.depth),Te)if(x.layerUpdates.size>0){let me=Yl(F.width,F.height,x.format,x.type);for(let Ke of x.layerUpdates){let Xe=F.data.subarray(Ke*me/F.data.BYTES_PER_ELEMENT,(Ke+1)*me/F.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ke,F.width,F.height,1,W,ce,Xe)}x.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,W,ce,F.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,N,F.width,F.height,F.depth,0,W,ce,F.data);else if(x.isData3DTexture)he?(Me&&r.texStorage3D(e.TEXTURE_3D,Ge,N,F.width,F.height,F.depth),Te&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,W,ce,F.data)):r.texImage3D(e.TEXTURE_3D,0,N,F.width,F.height,F.depth,0,W,ce,F.data);else if(x.isFramebufferTexture){if(Me)if(he)r.texStorage2D(e.TEXTURE_2D,Ge,N,F.width,F.height);else{let me=F.width,Ke=F.height;for(let Xe=0;Xe<Ge;Xe++)r.texImage2D(e.TEXTURE_2D,Xe,N,me,Ke,0,W,ce,null),me>>=1,Ke>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){let me=e.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),F.parentNode!==me){me.appendChild(F),d.add(x),me.onpaint=Ke=>{let Xe=Ke.changedElements;for(let lt of d)Xe.includes(lt.image)&&(lt.needsUpdate=!0)},me.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,F);else{let Ke=e.RGBA,Xe=e.RGBA,lt=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ke,Xe,lt,F)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(oe.length>0){if(he&&Me){let me=ne(oe[0]);r.texStorage2D(e.TEXTURE_2D,Ge,N,me.width,me.height)}for(let me=0,Ke=oe.length;me<Ke;me++)Y=oe[me],he?Te&&r.texSubImage2D(e.TEXTURE_2D,me,0,0,W,ce,Y):r.texImage2D(e.TEXTURE_2D,me,N,W,ce,Y);x.generateMipmaps=!1}else if(he){if(Me){let me=ne(F);r.texStorage2D(e.TEXTURE_2D,Ge,N,me.width,me.height)}Te&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,W,ce,F)}else r.texImage2D(e.TEXTURE_2D,0,N,W,ce,F);M(x)&&x.mipmapsAutoUpdate===!0&&y(ie),le.__version=de.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function xe(w,x,z){if(x.image.length!==6)return;let ie=ue(w,x),Z=x.source;r.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+z);let de=i.get(Z);if(Z.version!==de.__version||ie===!0){r.activeTexture(e.TEXTURE0+z);let le=ct.getPrimaries(ct.workingColorSpace),F=x.colorSpace===ti?null:ct.getPrimaries(x.colorSpace),W=x.colorSpace===ti||le===F?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let ce=x.isCompressedTexture||x.image[0].isCompressedTexture,N=x.image[0]&&x.image[0].isDataTexture,Y=[];for(let Ue=0;Ue<6;Ue++)!ce&&!N?Y[Ue]=b(x.image[Ue],!0,a.maxCubemapSize):Y[Ue]=N?x.image[Ue].image:x.image[Ue],Y[Ue]=te(x,Y[Ue]);let oe=Y[0],he=n.convert(x.format,x.colorSpace),Me=n.convert(x.type),Te=E(x.internalFormat,he,Me,x.normalized,x.colorSpace),Ge=x.isVideoTexture!==!0,me=de.__version===void 0||ie===!0,Ke=Z.dataReady,Xe=S(x,oe);gt(e.TEXTURE_CUBE_MAP,x);let lt;if(x.isDepthTexture){if(Te=_(x.format===ii,x.type),me)if(Ge)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,Te,oe.width,oe.height);else for(let Ue=0;Ue<6;Ue++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Te,oe.width,oe.height,0,he,Me,null)}else if(ce){Ge&&me&&r.texStorage2D(e.TEXTURE_CUBE_MAP,Xe,Te,oe.width,oe.height);for(let Ue=0;Ue<6;Ue++){lt=Y[Ue].mipmaps;for(let St=0;St<lt.length;St++){let Tt=lt[St];x.format!==Rr?he!==null?Ge?Ke&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St,0,0,Tt.width,Tt.height,he,Tt.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St,Te,Tt.width,Tt.height,0,Tt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?Ke&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St,0,0,Tt.width,Tt.height,he,Me,Tt.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St,Te,Tt.width,Tt.height,0,he,Me,Tt.data)}}}else{if(lt=x.mipmaps,Ge&&me){lt.length>0&&Xe++;let Ue=ne(Y[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,Xe,Te,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(N){Ge?Ke&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Y[Ue].width,Y[Ue].height,he,Me,Y[Ue].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Te,Y[Ue].width,Y[Ue].height,0,he,Me,Y[Ue].data);for(let St=0;St<lt.length;St++){let Tt=lt[St].image[Ue].image;Ge?Ke&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St+1,0,0,Tt.width,Tt.height,he,Me,Tt.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St+1,Te,Tt.width,Tt.height,0,he,Me,Tt.data)}}else{Ge?Ke&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,he,Me,Y[Ue]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Te,he,Me,Y[Ue]);for(let St=0;St<lt.length;St++){let Tt=lt[St];Ge?Ke&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St+1,0,0,he,Me,Tt.image[Ue]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St+1,Te,he,Me,Tt.image[Ue])}}}M(x)&&x.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),de.__version=Z.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Fe(w,x,z,ie,Z,de){let le=n.convert(z.format,z.colorSpace),F=n.convert(z.type),W=E(z.internalFormat,le,F,z.normalized,z.colorSpace),ce=i.get(x),N=i.get(z);if(N.__renderTarget=x,!ce.__hasExternalTextures){let Y=Math.max(1,x.width>>de),oe=Math.max(1,x.height>>de);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?r.texImage3D(Z,de,W,Y,oe,x.depth,0,le,F,null):r.texImage2D(Z,de,W,Y,oe,0,le,F,null)}r.bindFramebuffer(e.FRAMEBUFFER,w),A(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,Z,N.__webglTexture,0,C(x)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ie,Z,N.__webglTexture,de),r.bindFramebuffer(e.FRAMEBUFFER,null)}function ze(w,x,z){if(e.bindRenderbuffer(e.RENDERBUFFER,w),x.depthBuffer){let ie=x.depthTexture,Z=ie&&ie.isDepthTexture?ie.type:null,de=_(x.stencilBuffer,Z),le=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;A(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,C(x),de,x.width,x.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,C(x),de,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,de,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,w)}else{let ie=x.textures;for(let Z=0;Z<ie.length;Z++){let de=ie[Z],le=n.convert(de.format,de.colorSpace),F=n.convert(de.type),W=E(de.internalFormat,le,F,de.normalized,de.colorSpace);A(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,C(x),W,x.width,x.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,C(x),W,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,W,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function et(w,x,z){let ie=x.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(x.depthTexture);Z.__renderTarget=x;let de=ie?x.depthTexture.image[0]:x.depthTexture.image;(!Z.__webglTexture||de.width!==x.width||de.height!==x.height)&&(de.width=x.width,de.height=x.height,x.depthTexture.needsUpdate=!0),ie?ve(x.depthTexture,0):Pe(x.depthTexture,0);let le=Z.__webglTexture,F=C(x),W=ie?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,ce=x.depthTexture.format===ii?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===ni)A(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,W,le,0,F):e.framebufferTexture2D(e.FRAMEBUFFER,ce,W,le,0);else if(x.depthTexture.format===ii)A(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,W,le,0,F):e.framebufferTexture2D(e.FRAMEBUFFER,ce,W,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(w){let x=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let ie=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ie){let Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ie.removeEventListener("dispose",Z)};ie.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=ie}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let ie=0;ie<6;ie++)et(x.__webglFramebuffer[ie],w,ie);else w.texture.mipmaps.length>0?et(x.__webglFramebuffer[0],w,0):et(x.__webglFramebuffer,w,0);else if(z){x.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(r.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[ie]),x.__webglDepthbuffer[ie]===void 0)x.__webglDepthbuffer[ie]=e.createRenderbuffer(),ze(x.__webglDepthbuffer[ie],w,!1);else{let Z=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,de)}}else if(w.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),ze(x.__webglDepthbuffer,w,!1);else{let ie=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,Z)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function ot(w,x,z){let ie=i.get(w);x!==void 0&&Fe(ie.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),z!==void 0&&$e(w)}function G(w){let x=w.texture,z=i.get(w),ie=i.get(x);w.addEventListener("dispose",V),P(w);let Z=w.textures,de=w.isWebGLCubeRenderTarget===!0,le=Z.length>1;if(le||(ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture()),ie.__version=x.version,s.memory.textures++),de){z.__webglFramebuffer=[];for(let F=0;F<6;F++)if(x.mipmaps.length>0){z.__webglFramebuffer[F]=[];for(let W=0;W<x.mipmaps.length;W++)z.__webglFramebuffer[F][W]=e.createFramebuffer()}else z.__webglFramebuffer[F]=e.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let F=0;F<x.mipmaps.length;F++)z.__webglFramebuffer[F]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(le)for(let F=0,W=Z.length;F<W;F++){let ce=i.get(Z[F]);ce.__webglTexture===void 0&&(ce.__webglTexture=e.createTexture(),s.memory.textures++)}if(w.samples>0&&A(w)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let F=0;F<Z.length;F++){let W=Z[F];z.__webglColorRenderbuffer[F]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[F]);let ce=n.convert(W.format,W.colorSpace),N=n.convert(W.type),Y=E(W.internalFormat,ce,N,W.normalized,W.colorSpace,w.isXRRenderTarget===!0),oe=C(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,oe,Y,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+F,e.RENDERBUFFER,z.__webglColorRenderbuffer[F])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=e.createRenderbuffer(),ze(z.__webglDepthRenderbuffer,w,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(de){r.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),gt(e.TEXTURE_CUBE_MAP,x);for(let F=0;F<6;F++)if(x.mipmaps.length>0)for(let W=0;W<x.mipmaps.length;W++)Fe(z.__webglFramebuffer[F][W],w,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+F,W);else Fe(z.__webglFramebuffer[F],w,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);M(x)?y(e.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),r.unbindTexture()}else if(le){for(let F=0,W=Z.length;F<W;F++){let ce=Z[F],N=i.get(ce),Y=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(Y,N.__webglTexture),gt(Y,ce),Fe(z.__webglFramebuffer,w,ce,e.COLOR_ATTACHMENT0+F,Y,0),M(ce)&&y(Y)}r.unbindTexture()}else{let F=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(F=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(F,ie.__webglTexture),gt(F,x),x.mipmaps.length>0)for(let W=0;W<x.mipmaps.length;W++)Fe(z.__webglFramebuffer[W],w,x,e.COLOR_ATTACHMENT0,F,W);else Fe(z.__webglFramebuffer,w,x,e.COLOR_ATTACHMENT0,F,0);M(x)?y(F):x.mipmaps.length>0&&e.texParameteri(F,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),r.unbindTexture()}w.depthBuffer&&$e(w)}function It(w){let x=w.textures;for(let z=0,ie=x.length;z<ie;z++){let Z=x[z];if(M(Z)&&Z.mipmapsAutoUpdate===!0){let de=R(w),le=i.get(Z).__webglTexture;r.bindTexture(de,le),y(de),r.unbindTexture()}}}let Je=[];function yt(w){if(w.samples>0){if(A(w)===!1){let x=w.textures,z=w.width,ie=w.height,Z=e.COLOR_BUFFER_BIT,de=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=i.get(w),F=x.length>1;if(F)for(let W=0;W<x.length;W++)r.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let W=0;W<x.length;W++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),F){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,le.__webglColorRenderbuffer[W]);let ce=i.get(x[W]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ce,0)}e.blitFramebuffer(0,0,z,ie,0,0,z,ie,Z,e.NEAREST),l===!0&&(Je.length=0,Je.push(e.COLOR_ATTACHMENT0+W),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Je.push(de),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Je))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),F)for(let W=0;W<x.length;W++){r.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.RENDERBUFFER,le.__webglColorRenderbuffer[W]);let ce=i.get(x[W]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.TEXTURE_2D,ce,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function C(w){return Math.min(a.maxSamples,w.samples)}function A(w){let x=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function B(w){let x=s.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function te(w,x){let z=w.colorSpace,ie=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Yn&&z!==ti&&(ct.getTransfer(z)===vt?(ie!==Rr||Z!==sr)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",z)),x}function ne(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=ee,this.getTextureUnits=se,this.setTextureUnits=Ee,this.setTexture2D=Pe,this.setTexture2DArray=Ie,this.setTexture3D=Ne,this.setTextureCube=ve,this.rebindTextures=ot,this.setupRenderTarget=G,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=A,this.dispose=q}function ov(e,t){function r(i,a=ti){let n,s=ct.getTransfer(a);if(i===sr)return e.UNSIGNED_BYTE;if(i===Ko)return e.UNSIGNED_SHORT_4_4_4_4;if(i===$o)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Cc)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Pc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ac)return e.BYTE;if(i===Rc)return e.SHORT;if(i===Fa)return e.UNSIGNED_SHORT;if(i===Jo)return e.INT;if(i===Nr)return e.UNSIGNED_INT;if(i===vr)return e.FLOAT;if(i===Ir)return e.HALF_FLOAT;if(i===Nc)return e.ALPHA;if(i===Ic)return e.RGB;if(i===Rr)return e.RGBA;if(i===ni)return e.DEPTH_COMPONENT;if(i===ii)return e.DEPTH_STENCIL;if(i===Qo)return e.RED;if(i===e0)return e.RED_INTEGER;if(i===xi)return e.RG;if(i===t0)return e.RG_INTEGER;if(i===r0)return e.RGBA_INTEGER;if(i===On||i===Fn||i===zn||i===Bn)if(s===vt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===On)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===On)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lo||i===co||i===ho||i===uo)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===lo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===co)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ho)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fo||i===po||i===mo||i===go||i===vo||i===Xn||i===_o)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===fo||i===po)return s===vt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===mo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===go)return n.COMPRESSED_R11_EAC;if(i===vo)return n.COMPRESSED_SIGNED_R11_EAC;if(i===Xn)return n.COMPRESSED_RG11_EAC;if(i===_o)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xo||i===bo||i===yo||i===Mo||i===So||i===To||i===wo||i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===No||i===Io)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===xo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===So)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===To)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ao)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ro)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Co)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Po)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===No)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Io)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lo||i===Do||i===Uo)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===Lo)return s===vt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Do)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uo)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oo||i===Fo||i===jn||i===zo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===Oo)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Fo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ea?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}var lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new eh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new si({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new f0(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uv=class extends yi{constructor(e,t){super();let r=this,i=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,f=null,m=typeof XRWebGLBinding<"u",v=new hv,g={},p=t.getContextAttributes(),b=null,M=null,y=[],R=[],E=new ge,_=null,S=null,P=new cr;P.viewport=new Rt;let L=new cr;L.viewport=new Rt;let I=[P,L],V=new fp,K=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ae=y[Q];return ae===void 0&&(ae=new Ns,y[Q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Q){let ae=y[Q];return ae===void 0&&(ae=new Ns,y[Q]=ae),ae.getGripSpace()},this.getHand=function(Q){let ae=y[Q];return ae===void 0&&(ae=new Ns,y[Q]=ae),ae.getHandSpace()};function q(Q){let ae=R.indexOf(Q.inputSource);if(ae===-1)return;let Pe=y[ae];Pe!==void 0&&(Pe.update(Q.inputSource,Q.frame,l||n),Pe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function re(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",re),i.removeEventListener("inputsourceschange",X);for(let Q=0;Q<y.length;Q++){let ae=R[Q];ae!==null&&(R[Q]=null,y[Q].disconnect(ae))}K=null,D=null,v.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(b),u=null,d=null,h=null,i=null,M=null,Ee.stop(),r.isPresenting=!1,e.setPixelRatio(_),e.setSize(E.width,E.height,!1),S!==null){let Q=S.camera;Q.fov=S.fov,Q.zoom=S.zoom,Q.updateProjectionMatrix(),S=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,r.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){s=Q,r.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",re),i.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(E),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Pe=null,Ie=null;p.depth&&(Ie=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=p.stencil?ii:ni,Pe=p.stencil?ea:Nr);let Ne={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(Ne),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Pr(d.textureWidth,d.textureHeight,{format:Rr,type:sr,depthTexture:new ra(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(i,t,ae),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Pr(u.framebufferWidth,u.framebufferHeight,{format:Rr,type:sr,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await i.requestReferenceSpace(s),Ee.setContext(i),Ee.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(Q){for(let ae=0;ae<Q.removed.length;ae++){let Pe=Q.removed[ae],Ie=R.indexOf(Pe);Ie>=0&&(R[Ie]=null,y[Ie].disconnect(Pe))}for(let ae=0;ae<Q.added.length;ae++){let Pe=Q.added[ae],Ie=R.indexOf(Pe);if(Ie===-1){for(let ve=0;ve<y.length;ve++)if(ve>=R.length){R.push(Pe),Ie=ve;break}else if(R[ve]===null){R[ve]=Pe,Ie=ve;break}if(Ie===-1)break}let Ne=y[Ie];Ne&&Ne.connect(Pe)}}function ye(Q,ae){ae===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ae.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let ae=Q.near,Pe=Q.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(Pe=v.depthFar)),V.near=L.near=P.near=ae,V.far=L.far=P.far=Pe,(K!==V.near||D!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),K=V.near,D=V.far),V.layers.mask=Q.layers.mask|6,P.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;let Ie=Q.parent,Ne=V.cameras;ye(V,Ie);for(let ve=0;ve<Ne.length;ve++)ye(Ne[ve],Ie);V.projectionMatrix.copy(P.projectionMatrix),V.projectionMatrixInverse.copy(P.projectionMatrixInverse),S===null&&Q.isPerspectiveCamera&&(S={camera:Q,fov:Q.fov,zoom:Q.zoom}),$(Q,V,Ie)};function $(Q,ae,Pe){Pe===null?Q.matrix.copy(ae.matrixWorld):(Q.matrix.copy(Pe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ae.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ae.projectionMatrix),Q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ha*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(Q){o=Q,d!==null&&(d.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(V)},this.getCameraTexture=function(Q){return g[Q]};let ee=null;function se(Q,ae){if(c=ae.getViewerPose(l||n),f=ae,c!==null){let Pe=c.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let Ie=!1;Pe.length!==V.cameras.length&&(V.cameras.length=0,Ie=!0);for(let ve=0;ve<Pe.length;ve++){let Ze=Pe[ve],st=null;if(u!==null)st=u.getViewport(Ze);else{let gt=h.getViewSubImage(d,Ze);st=gt.viewport,ve===0&&(e.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(M))}let Se=I[ve];Se===void 0&&(Se=new cr,Se.layers.enable(ve),Se.viewport=new Rt,I[ve]=Se),Se.matrix.fromArray(Ze.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Ze.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(st.x,st.y,st.width,st.height),ve===0&&(V.matrix.copy(Se.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ie===!0&&V.cameras.push(Se)}let Ne=i.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){h=r.getBinding();let ve=h.getDepthInformation(Pe[0]);ve&&ve.isValid&&ve.texture&&v.init(ve,i.renderState)}if(Ne&&Ne.includes("camera-access")&&m){e.state.unbindTexture(),h=r.getBinding();for(let ve=0;ve<Pe.length;ve++){let Ze=Pe[ve].camera;if(Ze){let st=g[Ze];st||(st=new eh,g[Ze]=st);let Se=h.getCameraImage(Ze);st.sourceTexture=Se}}}}for(let Pe=0;Pe<y.length;Pe++){let Ie=R[Pe],Ne=y[Pe];Ie!==null&&Ne!==void 0&&Ne.update(Ie,ae,l||n)}ee&&ee(Q,ae),ae.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ae}),f=null}let Ee=new Ch;Ee.setAnimationLoop(se),this.setAnimationLoop=function(Q){ee=Q},this.dispose=function(){}}},dv=new Ye,Hh=new Qe;Hh.set(-1,0,0,0,1,0,0,0,1);function fv(e,t){function r(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Sh(e)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function a(g,p,b,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?n(g,p):p.isMeshLambertMaterial?(n(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(n(g,p),d(g,p)):p.isMeshPhongMaterial?(n(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(n(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(n(g,p),m(g,p)):p.isMeshDepthMaterial?n(g,p):p.isMeshDistanceMaterial?(n(g,p),v(g,p)):p.isMeshNormalMaterial?n(g,p):p.isLineBasicMaterial?(s(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,b,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,r(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,r(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,r(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Lt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,r(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Lt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,r(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,r(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,r(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),M=b.envMap,y=b.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hh),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,r(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,r(p.aoMap,g.aoMapTransform))}function s(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,r(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=M*.5,p.map&&(g.map.value=p.map,r(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,r(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,r(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,r(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,r(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,r(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,r(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,r(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,r(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,r(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,r(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,r(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Lt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,r(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,r(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,r(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,r(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,r(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,r(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,r(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function pv(e,t,r,i){let a={},n={};function s(b,M){let y=M.program;i.uniformBlockBinding(b,y,a[b.id])}function o(b,M){let y=a[b.id];y===void 0&&(m(b),y=l(b),a[b.id]=y,b.addEventListener("dispose",g));let R=M.program;i.updateUBOMapping(b,R);let E=t.render.frame;n[b.id]!==E&&(c(b),n[b.id]=E)}function l(b){let M=e.createBuffer(),y=b.__size,R=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,y,R),e.bindBuffer(e.UNIFORM_BUFFER,null),M}function c(b){let M=a[b.id],y=b.uniforms,R=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let E=0,_=y.length;E<_;E++){let S=y[E];if(Array.isArray(S))for(let P=0,L=S.length;P<L;P++)h(S[P],E,P,R);else h(S,E,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(b,M,y,R){if(u(b,M,y,R)===!0){let E=b.__offset,_=b.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){let L=_[P],I=v(L,!0);d(L,b.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,b.__data)}}function d(b,M,y){typeof b=="number"||typeof b=="boolean"?M[y]=b:b.isMatrix3?(M[y]=b.elements[0],M[y+1]=b.elements[1],M[y+2]=b.elements[2],M[y+3]=0,M[y+4]=b.elements[3],M[y+5]=b.elements[4],M[y+6]=b.elements[5],M[y+7]=0,M[y+8]=b.elements[6],M[y+9]=b.elements[7],M[y+10]=b.elements[8],M[y+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-y),y):b.toArray(M,y)}function u(b,M,y,R){let E=b.value,_=M+"_"+y;if(Array.isArray(E)){R[_]===void 0&&(R[_]=[]);let S=R[_],P=!1;for(let L=0;L<E.length;L++)f(E[L],S,L)===!0&&(P=!0);return P}return f(E,R,_)}function f(b,M,y){if(M[y]===void 0)return typeof b=="number"||typeof b=="boolean"?M[y]=b:ArrayBuffer.isView(b)?M[y]=b.slice():M[y]=b.clone(),!0;{let R=M[y];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return M[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function m(b){let M=b.uniforms,y=0,R=16;for(let _=0,S=M.length;_<S;_++){let P=Array.isArray(M[_])?M[_]:[M[_]];for(let L=0,I=P.length;L<I;L++){let V=P[L],K=Array.isArray(V.value)?V.value:[V.value],D=Array.isArray(M[_])||Array.isArray(V.value),q=y;for(let X=0,ye=K.length;X<ye;X++){let $=K[X],ee=v($,D),se=y%R,Ee=se%ee.boundary,Q=se+Ee;y+=Ee,Q!==0&&R-Q<ee.storage&&(y+=R-Q),X===0&&(q=y),y+=ee.storage}let re=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new re((y-q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=q}}let E=y%R;return E>0&&(y+=R-E),b.__size=y,b.__cache={},this}function v(b,M){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(b){let M=b.target;M.removeEventListener("dispose",g),e.deleteBuffer(a[M.id]),delete a[M.id],delete n[M.id]}function p(){for(let b in a)e.deleteBuffer(a[b]);a={},n={}}return{bind:s,update:o,dispose:p}}var mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tr=null;function gv(){return Tr===null&&(Tr=new Xa(mv,16,16,xi,Ir),Tr.name="DFG_LUT",Tr.minFilter=Gt,Tr.magFilter=Gt,Tr.wrapS=Ar,Tr.wrapT=Ar,Tr.generateMipmaps=!1,Tr.needsUpdate=!0),Tr}var vv=class{constructor(e={}){let{canvas:t=sd(),context:r=null,depth:i=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=sr}=e;this.isWebGLRenderer=!0;let f;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=r.getContextAttributes().alpha}else f=n;let m=u,v=new Set([r0,t0,e0]),g=new Set([sr,Nr,Fa,ea,Ko,$o]),p=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},y=null,R=null,E=[],_=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,I=null,V=null,K=null,D=null;this._outputColorSpace=nr;let q=0,re=0,X=null,ye=-1,$=null,ee=new Rt,se=new Rt,Ee=null,Q=new He(0),ae=0,Pe=t.width,Ie=t.height,Ne=1,ve=null,Ze=null,st=new Rt(0,0,Pe,Ie),Se=new Rt(0,0,Pe,Ie),gt=!1,ue=new Ga,_e=new $d,pe=!1,Le=!1,xe=new Ye,Fe=new U,ze=new Rt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function ot(){return X===null?Ne:1}let G=r;function It(T,H){return t.getContext(T,H)}let Je,yt,C,A,B,te,ne,w,x,z,ie,Z,de,le,F,W,ce,N,Y,oe,he,Me,Te;try{let T={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",lt,!1),G===null){let H="webgl2";if(G=It(H,T),G===null)throw It(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(T){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),je("WebGLRenderer: "+T.message),T}function Ge(){Je=new bg(G),Je.init(),he=new ov(G,Je),yt=new cg(G,Je,e,he),C=new nv(G,Je),yt.reversedDepthBuffer&&d&&C.buffers.depth.setReversed(!0),V=G.createFramebuffer(),K=G.createFramebuffer(),D=G.createFramebuffer(),A=new Sg(G),B=new X2,te=new sv(G,Je,C,B,yt,he,A),ne=new xg(P),w=new wp(G),Me=new og(G,w),x=new yg(G,w,A,Me),z=new wg(G,x,w,Me,A),N=new Tg(G,yt,te),F=new hg(B),ie=new k2(P,ne,Je,yt,Me,F),Z=new fv(P,B),de=new q2,le=new Q2(Je),ce=new sg(P,ne,C,z,f,o),W=new av(P,z,yt),Te=new pv(G,A,yt,C),Y=new lg(G,Je,A),oe=new Mg(G,Je,A),A.programs=ie.programs,P.capabilities=yt,P.extensions=Je,P.properties=B,P.renderLists=de,P.shadowMap=W,P.state=C,P.info=A}m!==sr&&(S=new Ag(m,t.width,t.height,s,i,a));let me=new uv(P,G);this.xr=me,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=Je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ne},this.setPixelRatio=function(T){T!==void 0&&(Ne=T,this.setSize(Pe,Ie,!1))},this.getSize=function(T){return T.set(Pe,Ie)},this.setSize=function(T,H,J=!0){if(me.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=T,Ie=H,t.width=Math.floor(T*Ne),t.height=Math.floor(H*Ne),J===!0&&(t.style.width=T+"px",t.style.height=H+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(Pe*Ne,Ie*Ne).floor()},this.setDrawingBufferSize=function(T,H,J){Pe=T,Ie=H,Ne=J,t.width=Math.floor(T*J),t.height=Math.floor(H*J),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(m===sr){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(st)},this.setViewport=function(T,H,J,j){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,H,J,j),C.viewport(ee.copy(st).multiplyScalar(ot()).round())},this.getScissor=function(T){return T.copy(Se)},this.setScissor=function(T,H,J,j){T.isVector4?Se.set(T.x,T.y,T.z,T.w):Se.set(T,H,J,j),C.scissor(se.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(T){C.setScissorTest(gt=T)},this.setOpaqueSort=function(T){ve=T},this.setTransparentSort=function(T){Ze=T},this.getClearColor=function(T){return T.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,J=!0){let j=0;if(T){let k=!1;if(X!==null){let be=X.texture.format;k=v.has(be)}if(k){let be=X.texture.type,Ae=g.has(be),we=ce.getClearColor(),De=ce.getClearAlpha(),Ve=we.r,nt=we.g,dt=we.b;Ae?(p[0]=Ve,p[1]=nt,p[2]=dt,p[3]=De,G.clearBufferuiv(G.COLOR,0,p)):(b[0]=Ve,b[1]=nt,b[2]=dt,b[3]=De,G.clearBufferiv(G.COLOR,0,b))}else j|=G.COLOR_BUFFER_BIT}H&&(j|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(j|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&G.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),ce.dispose(),de.dispose(),le.dispose(),te.dispose(),B.dispose(),ne.dispose(),z.dispose(),x.dispose(),Me.dispose(),Te.dispose(),ie.dispose(),me.dispose(),me.removeEventListener("sessionstart",V0),me.removeEventListener("sessionend",W0),ui.stop()};function Ke(T){T.preventDefault(),Kn("WebGLRenderer: Context Lost."),L=!0}function Xe(){Kn("WebGLRenderer: Context Restored."),L=!1;let T=A.autoReset,H=W.enabled,J=W.autoUpdate,j=W.needsUpdate,k=W.type;Ge(),A.autoReset=T,W.enabled=H,W.autoUpdate=J,W.needsUpdate=j,W.type=k}function lt(T){je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ue(T){let H=T.target;H.removeEventListener("dispose",Ue),St(H)}function St(T){Tt(T),B.remove(T)}function Tt(T){let H=B.get(T).programs;H!==void 0&&(H.forEach(function(J){ie.releaseProgram(J)}),T.isShaderMaterial&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,J,j,k,be){H===null&&(H=et);let Ae=k.isMesh&&k.matrixWorld.determinantAffine()<0,we=gu(T,H,J,j,k);C.setMaterial(j,Ae);let De=J.index,Ve=1;if(j.wireframe===!0){if(De=x.getWireframeAttribute(J),De===void 0)return;Ve=2}let nt=J.drawRange,dt=J.attributes.position,Oe=nt.start*Ve,pt=(nt.start+nt.count)*Ve;be!==null&&(Oe=Math.max(Oe,be.start*Ve),pt=Math.min(pt,(be.start+be.count)*Ve)),De!==null?(Oe=Math.max(Oe,0),pt=Math.min(pt,De.count)):dt!=null&&(Oe=Math.max(Oe,0),pt=Math.min(pt,dt.count));let Pt=pt-Oe;if(Pt<0||Pt===1/0)return;Me.setup(k,j,we,J,De);let xt,bt=Y;if(De!==null&&(xt=w.get(De),bt=oe,bt.setIndex(xt)),k.isMesh)j.wireframe===!0?(C.setLineWidth(j.wireframeLinewidth*ot()),bt.setMode(G.LINES)):bt.setMode(G.TRIANGLES);else if(k.isLine){let Et=j.linewidth;Et===void 0&&(Et=1),C.setLineWidth(Et*ot()),k.isLineSegments?bt.setMode(G.LINES):k.isLineLoop?bt.setMode(G.LINE_LOOP):bt.setMode(G.LINE_STRIP)}else k.isPoints?bt.setMode(G.POINTS):k.isSprite&&bt.setMode(G.TRIANGLES);if(k.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))bt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Et=k._multiDrawStarts,Be=k._multiDrawCounts,Jt=k._multiDrawCount,di=De?w.get(De).bytesPerElement:1,fi=B.get(j).currentProgram.getUniforms();for(let Xt=0;Xt<Jt;Xt++)fi.setValue(G,"_gl_DrawID",Xt),bt.render(Et[Xt]/di,Be[Xt])}else if(k.isInstancedMesh)bt.renderInstances(Oe,Pt,k.count);else if(J.isInstancedBufferGeometry){let Et=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Be=Math.min(J.instanceCount,Et);bt.renderInstances(Oe,Pt,Be)}else bt.render(Oe,Pt)};function G0(T,H,J,j){I!==null&&T.isNodeMaterial&&I.setObject(j,T),pe===!0&&F.setState(T,J,!1),T.transparent===!0&&T.side===Er&&T.forceSinglePass===!1?(T.side=Lt,T.needsUpdate=!0,ma(T,H,j),T.side=ai,T.needsUpdate=!0,ma(T,H,j),T.side=Er):ma(T,H,j)}this.compile=function(T,H,J=null){J===null&&(J=T),I!==null&&I.renderStart(T,H,J),R=le.get(J),R.init(H),_.push(R),J.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(R.pushLight(k),k.castShadow&&R.pushShadow(k))}),T!==J&&T.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(R.pushLight(k),k.castShadow&&R.pushShadow(k))}),R.setupLights(),I!==null&&I.updateLights(R.state.lightsArray),Le=this.localClippingEnabled,pe=F.init(this.clippingPlanes,Le),pe===!0&&F.setGlobalState(this.clippingPlanes,H),I!==null&&W.render(R.state.shadowsArray,J,H);let j=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let be=k.material;if(be)if(Array.isArray(be))for(let Ae=0;Ae<be.length;Ae++){let we=be[Ae];G0(we,J,H,k),j.add(we)}else G0(be,J,H,k),j.add(be)}),R=_.pop(),I!==null&&I.renderEnd(),j},this.compileAsync=function(T,H,J=null){let j=this.compile(T,H,J);return new Promise(k=>{function be(){if(j.forEach(function(Ae){let we=B.get(Ae).currentProgram;(we===void 0||we.isReady())&&j.delete(Ae)}),j.size===0){k(T);return}setTimeout(be,10)}Je.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let _s=null;function pu(T){_s&&_s(T)}function V0(){ui.stop()}function W0(){ui.start()}let ui=new Ch;ui.setAnimationLoop(pu),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(T){_s=T,me.setAnimationLoop(T),T===null?ui.stop():ui.start()},me.addEventListener("sessionstart",V0),me.addEventListener("sessionend",W0),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(T,H);let J=me.enabled===!0&&me.isPresenting===!0,j=S!==null&&(X===null||J)&&S.begin(P,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(H),H=me.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,H,X),R=le.get(T,_.length),R.init(H),R.state.textureUnits=te.getTextureUnits(),_.push(R),xe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?_e.setFromArrayCamera(H):ue.setFromProjectionMatrix(xe,_r,H.reversedDepth),Le=this.localClippingEnabled,pe=F.init(this.clippingPlanes,Le),y=de.get(T,E.length),y.init(),E.push(y),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let be=P.xr.getDepthSensingMesh();be!==null&&xs(be,H,-1/0,P.sortObjects)}xs(T,H,0,P.sortObjects),y.finish(),I!==null&&I.updateLights(R.state.lightsArray),P.sortObjects===!0&&y.sort(ve,Ze),$e=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,$e&&ce.addToRenderList(y,T),this.info.autoReset===!0&&this.info.reset(),pe===!0&&F.beginShadows();let k=R.state.shadowsArray;if(W.render(k,T,H),pe===!0&&F.endShadows(),(j&&S.hasRenderPass())===!1){let be=y.opaque,Ae=y.transmissive;if(R.setupLights(),H.isArrayCamera){let we=H.cameras;if(Ae.length>0)for(let De=0,Ve=we.length;De<Ve;De++){let nt=we[De];X0(be,Ae,T,nt)}$e&&ce.render(T);for(let De=0,Ve=we.length;De<Ve;De++){let nt=we[De];k0(y,T,nt,nt.viewport)}}else Ae.length>0&&X0(be,Ae,T,H),$e&&ce.render(T),k0(y,T,H)}X!==null&&re===0&&(te.updateMultisampleRenderTarget(X),te.updateRenderTargetMipmap(X)),j&&S.end(P),T.isScene===!0&&T.onAfterRender(P,T,H),Me.resetDefaultState(),ye=-1,$=null,_.pop(),_.length>0?(R=_[_.length-1],te.setTextureUnits(R.state.textureUnits),pe===!0&&F.setGlobalState(P.clippingPlanes,R.state.camera)):R=null,E.pop(),E.length>0?y=E[E.length-1]:y=null,I!==null&&I.renderEnd()};function xs(T,H,J,j){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){let be=H.isArrayCamera?_e:ue;if(!T.frustumCulled||T.intersectsFrustum(be)){j&&ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xe);let Ae=z.update(T),we=T.material;we.visible&&y.push(T,Ae,we,J,ze.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let be=H.isArrayCamera?_e:ue;if(!T.frustumCulled||T.intersectsFrustum(be)){let Ae=z.update(T),we=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ze.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ze.copy(Ae.boundingSphere.center)),ze.applyMatrix4(T.matrixWorld).applyMatrix4(xe)),Array.isArray(we)){let De=Ae.groups;for(let Ve=0,nt=De.length;Ve<nt;Ve++){let dt=De[Ve],Oe=we[dt.materialIndex];Oe&&Oe.visible&&y.push(T,Ae,Oe,J,ze.z,dt,H)}}else we.visible&&y.push(T,Ae,we,J,ze.z,null,H)}}}let k=T.children;for(let be=0,Ae=k.length;be<Ae;be++)xs(k[be],H,J,j)}function k0(T,H,J,j){let{opaque:k,transmissive:be,transparent:Ae}=T;R.setupLightsView(J),pe===!0&&F.setGlobalState(P.clippingPlanes,J),j&&C.viewport(ee.copy(j)),k.length>0&&tn(k,H,J),be.length>0&&tn(be,H,J),Ae.length>0&&tn(Ae,H,J),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function X0(T,H,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[j.id]===void 0){let dt=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[j.id]=new Pr(1,1,{generateMipmaps:!0,type:dt?Ir:sr,minFilter:ri,samples:Math.max(4,yt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let k=R.state.transmissionRenderTarget[j.id],be=j.viewport||ee;k.setSize(be.z*P.transmissionResolutionScale,be.w*P.transmissionResolutionScale);let Ae=P.getRenderTarget(),we=P.getActiveCubeFace(),De=P.getActiveMipmapLevel();P.setRenderTarget(k),P.getClearColor(Q),ae=P.getClearAlpha(),ae<1&&P.setClearColor(16777215,.5),P.clear(),$e&&ce.render(J);let Ve=P.toneMapping;P.toneMapping=Cr;let nt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),R.setupLightsView(j),pe===!0&&F.setGlobalState(P.clippingPlanes,j),tn(T,J,j),te.updateMultisampleRenderTarget(k),te.updateRenderTargetMipmap(k),Je.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Oe=0,pt=H.length;Oe<pt;Oe++){let Pt=H[Oe],{object:xt,geometry:bt,material:Et,group:Be}=Pt;if(Et.side===Er&&xt.layers.test(j.layers)){let Jt=Et.side;Et.side=Lt,Et.needsUpdate=!0,j0(xt,J,j,bt,Et,Be),Et.side=Jt,Et.needsUpdate=!0,dt=!0}}dt===!0&&(te.updateMultisampleRenderTarget(k),te.updateRenderTargetMipmap(k))}P.setRenderTarget(Ae,we,De),P.setClearColor(Q,ae),nt!==void 0&&(j.viewport=nt),P.toneMapping=Ve}function tn(T,H,J){let j=H.isScene===!0?H.overrideMaterial:null;for(let k=0,be=T.length;k<be;k++){let Ae=T[k],{object:we,geometry:De,group:Ve}=Ae,nt=Ae.material;nt.allowOverride===!0&&j!==null&&(nt=j),we.layers.test(J.layers)&&j0(we,H,J,De,nt,Ve)}}function j0(T,H,J,j,k,be){I!==null&&k.isNodeMaterial&&I.setObject(T,k),T.onBeforeRender(P,H,J,j,k,be),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(P,H,J,j,T,be),k.transparent===!0&&k.side===Er&&k.forceSinglePass===!1?(k.side=Lt,k.needsUpdate=!0,P.renderBufferDirect(J,H,j,k,T,be),k.side=ai,k.needsUpdate=!0,P.renderBufferDirect(J,H,j,k,T,be),k.side=Er):P.renderBufferDirect(J,H,j,k,T,be),T.onAfterRender(P,H,J,j,k,be)}function q0(T){let H=0;for(let J of T)J.texture!==null&&H++;return H}function ma(T,H,J){H.isScene!==!0&&(H=et);let j=B.get(T),k=R.state.lights,be=R.state.shadowsArray,Ae=k.state.version,we=ie.getParameters(T,k.state,be,H,J,R.state.lightProbeGridArray),De=ie.getProgramCacheKey(we),Ve=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,j.fog=H.fog;let nt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=ne.get(T.envMap||j.environment,nt),j.envMapRotation=j.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",Ue),Ve=new Map,j.programs=Ve,j.programVariants=new Map);let dt=Ve.get(De);if(dt!==void 0){if(j.currentProgram===dt&&j.lightsStateVersion===Ae)return Z0(T,we),dt}else we.uniforms=ie.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,J,we),T.onBeforeCompile(we,P),dt=ie.acquireProgram(we,De),Ve.set(De,dt),j.uniforms=we.uniforms;let Oe=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=F.uniform),Z0(T,we),j.needsLights=_u(T),j.lightsStateVersion=Ae,j.needsLights&&(Oe.ambientLightColor.value=k.state.ambient,Oe.lightProbe.value=k.state.probe,Oe.sunLights.value=k.state.sun,Oe.sunLightShadows.value=k.state.sunShadow,Oe.directionalLights.value=k.state.directional,Oe.directionalLightShadows.value=k.state.directionalShadow,Oe.spotLights.value=k.state.spot,Oe.spotLightShadows.value=k.state.spotShadow,Oe.rectAreaLights.value=k.state.rectArea,Oe.ltc_1.value=k.state.rectAreaLTC1,Oe.ltc_2.value=k.state.rectAreaLTC2,Oe.pointLights.value=k.state.point,Oe.pointLightShadows.value=k.state.pointShadow,Oe.hemisphereLights.value=k.state.hemi,Oe.sunShadowMatrix.value=k.state.sunShadowMatrix,Oe.sunShadowCascade.value=k.state.sunShadowCascade,Oe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Oe.spotLightMatrix.value=k.state.spotLightMatrix,Oe.spotLightMap.value=k.state.spotLightMap,Oe.pointShadowMatrix.value=k.state.pointShadowMatrix),j.numLightProbeGrids=q0(R.state.lightProbeGridArray),j.currentProgram=dt,j.uniformsList=null,dt}function mu(T,H,J,j,k){let be=B.get(T),Ae=be.currentProgram.id+","+j+","+k,we=be.programVariants.get(Ae);return we===void 0?(we=ma(T,H,J),be.programVariants.set(Ae,we)):(be.currentProgram=we,be.uniformsList=null,be.outputColorSpace=j,be.toneMapping=k),we}function Y0(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Wn.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Z0(T,H){let J=B.get(T);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function gu(T,H,J,j,k){H.isScene!==!0&&(H=et),te.resetTextureUnits();let be=H.fog,Ae=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?H.environment:null,we=X===null?P.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ct.workingColorSpace,De=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ve=ne.get(j.envMap||Ae,De),nt=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,dt=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Oe=!!J.morphAttributes.position,pt=!!J.morphAttributes.normal,Pt=!!J.morphAttributes.color,xt=Cr;j.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(xt=P.toneMapping);let bt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Et=bt!==void 0?bt.length:0,Be=B.get(j),Jt=R.state.lights;if(pe===!0&&(Le===!0||T!==$)){let Mt=T===$&&j.id===ye;F.setState(j,T,Mt)}let di=!1,fi=!1;j.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Jt.state.version||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isBatchedMesh&&Be.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Be.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Be.instancingMorph===!1&&k.morphTexture!==null||Be.envMap!==Ve||j.fog===!0&&Be.fog!==be||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==F.numPlanes||Be.numIntersection!==F.numIntersection)||Be.vertexAlphas!==nt||Be.vertexTangents!==dt||Be.morphTargets!==Oe||Be.morphNormals!==pt||Be.morphColors!==Pt||Be.morphTargetsCount!==Et||Be.numLightProbeGrids!==q0(R.state.lightProbeGridArray)?di=!0:(Be.outputColorSpace!==we||Be.toneMapping!==xt)&&(fi=!0):(di=!0,Be.__version=j.version);let Xt=Be.currentProgram;(di===!0||fi===!0)&&(Xt=fi===!0?mu(j,H,k,we,xt):ma(j,H,k),I&&j.isNodeMaterial&&I.onUpdateProgram(j,Xt,Be));let rn=!1,Yr=!1,pi=!1,ft=Xt.getUniforms(),Bt=Be.uniforms;if(C.useProgram(Xt.program)&&(rn=!0,Yr=!0,pi=!0),j.id!==ye&&(ye=j.id,Yr=!0),rn||$!==T){C.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ft.setValue(G,"projectionMatrix",T.projectionMatrix),ft.setValue(G,"viewMatrix",T.matrixWorldInverse);let Mt=ft.map.cameraPosition;Mt!==void 0&&Mt.setValue(G,Fe.setFromMatrixPosition(T.matrixWorld)),yt.logarithmicDepthBuffer&&ft.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ft.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,Yr=!0,pi=!0)}if(Be.needsLights&&(Jt.state.sunShadowMap.length>0&&ft.setValue(G,"sunShadowMap",Jt.state.sunShadowMap,te),Jt.state.directionalShadowMap.length>0&&ft.setValue(G,"directionalShadowMap",Jt.state.directionalShadowMap,te),Jt.state.spotShadowMap.length>0&&ft.setValue(G,"spotShadowMap",Jt.state.spotShadowMap,te),Jt.state.pointShadowMap.length>0&&ft.setValue(G,"pointShadowMap",Jt.state.pointShadowMap,te)),k.isSkinnedMesh){ft.setOptional(G,k,"bindMatrix"),ft.setOptional(G,k,"bindMatrixInverse");let Mt=k.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),ft.setValue(G,"boneTexture",Mt.boneTexture,te))}k.isBatchedMesh&&(ft.setOptional(G,k,"batchingTexture"),ft.setValue(G,"batchingTexture",k._matricesTexture,te),ft.setOptional(G,k,"batchingIdTexture"),ft.setValue(G,"batchingIdTexture",k._indirectTexture,te),ft.setOptional(G,k,"batchingColorTexture"),k._colorsTexture!==null&&ft.setValue(G,"batchingColorTexture",k._colorsTexture,te));let fr=J.morphAttributes;if((fr.position!==void 0||fr.normal!==void 0||fr.color!==void 0)&&N.update(k,J,Xt),(Yr||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,ft.setValue(G,"receiveShadow",k.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&H.environment!==null&&(Bt.envMapIntensity.value=H.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=gv()),Yr){if(ft.setValue(G,"toneMappingExposure",P.toneMappingExposure),Be.needsLights&&vu(Bt,pi),be&&j.fog===!0&&Z.refreshFogUniforms(Bt,be),Z.refreshMaterialUniforms(Bt,j,Ne,Ie,R.state.transmissionRenderTarget[T.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Mt=M,Kt=0;for(let Fr of R.state.lightProbeGridArray)Fr.texture!==null&&(Mt.textures[Kt]=Fr.texture,Mt.min[Kt]=Fr.boundingBox.min,Mt.max[Kt]=Fr.boundingBox.max,Mt.resolution[Kt]=Fr.resolution,Kt++);for(let Fr in Mt)Mt[Fr].length=Kt;Bt.probesSH.value=Mt.textures,Bt.probesMin.value=Mt.min,Bt.probesMax.value=Mt.max,Bt.probesResolution.value=Mt.resolution}Wn.upload(G,Y0(Be),Bt,te)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Wn.upload(G,Y0(Be),Bt,te),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ft.setValue(G,"center",k.center),ft.setValue(G,"modelViewMatrix",k.modelViewMatrix),ft.setValue(G,"normalMatrix",k.normalMatrix),ft.setValue(G,"modelMatrix",k.matrixWorld),j.uniformsGroups!==void 0){let Mt=j.uniformsGroups;for(let Kt=0,Fr=Mt.length;Kt<Fr;Kt++){let K0=Mt[Kt];Te.update(K0,Xt),Te.bind(K0,Xt)}}return Xt}function vu(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function _u(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,H,J){let j=B.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),B.get(T.texture).__webglTexture=H,B.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:J,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let J=B.get(T);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,J=0){X=T,q=H,re=J;let j=null,k=!1,be=!1;if(T){let Ae=B.get(T);if(Ae.__useDefaultFramebuffer!==void 0){C.bindFramebuffer(G.FRAMEBUFFER,Ae.__webglFramebuffer),ee.copy(T.viewport),se.copy(T.scissor),Ee=T.scissorTest,C.viewport(ee),C.scissor(se),C.setScissorTest(Ee),ye=-1;return}else if(Ae.__webglFramebuffer===void 0)te.setupRenderTarget(T);else if(Ae.__hasExternalTextures)te.rebindTextures(T,B.get(T.texture).__webglTexture,B.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ve=T.depthTexture;if(Ae.__boundDepthTexture!==Ve){if(Ve!==null&&B.has(Ve)&&(T.width!==Ve.image.width||T.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(T)}}let we=T.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(be=!0);let De=B.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(De[H])?j=De[H][J]:j=De[H],k=!0):T.samples>0&&te.useMultisampledRTT(T)===!1?j=B.get(T).__webglMultisampledFramebuffer:Array.isArray(De)?j=De[J]:j=De,ee.copy(T.viewport),se.copy(T.scissor),Ee=T.scissorTest}else ee.copy(st).multiplyScalar(Ne).floor(),se.copy(Se).multiplyScalar(Ne).floor(),Ee=gt;if(J!==0&&(j=V),C.bindFramebuffer(G.FRAMEBUFFER,j)&&C.drawBuffers(T,j),C.viewport(ee),C.scissor(se),C.setScissorTest(Ee),k){let Ae=B.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ae.__webglTexture,J)}else if(be){let Ae=H;for(let we=0;we<T.textures.length;we++){let De=B.get(T.textures[we]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+we,De.__webglTexture,J,Ae)}}else if(T!==null&&J!==0){let Ae=B.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ae.__webglTexture,J)}ye=-1};function J0(T){let H=B.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=yt.textureFormatReadable(T.format),H.__typeReadable=yt.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,J,j,k,be,Ae,we=0){if(!(T&&T.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=B.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae],Array.isArray(De)&&(De=De[0])),De){C.bindFramebuffer(G.FRAMEBUFFER,De);try{let Ve=T.textures[we],nt=Ve.format,dt=Ve.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+we);let Oe=J0(Ve);if(Oe.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-j&&J>=0&&J<=T.height-k&&G.readPixels(H,J,j,k,he.convert(nt),he.convert(dt),be)}finally{let Ve=X!==null?B.get(X).__webglFramebuffer:null;C.bindFramebuffer(G.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,H,J,j,k,be,Ae,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=B.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae],Array.isArray(De)&&(De=De[0])),De)if(H>=0&&H<=T.width-j&&J>=0&&J<=T.height-k){C.bindFramebuffer(G.FRAMEBUFFER,De);let Ve=T.textures[we],nt=Ve.format,dt=Ve.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+we);let Oe=J0(Ve);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,pt),G.bufferData(G.PIXEL_PACK_BUFFER,be.byteLength,G.STREAM_READ),G.readPixels(H,J,j,k,he.convert(nt),he.convert(dt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Pt=X!==null?B.get(X).__webglFramebuffer:null;C.bindFramebuffer(G.FRAMEBUFFER,Pt);let xt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await od(G,xt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,pt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,be),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(pt),G.deleteSync(xt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,J=0){let j=Math.pow(2,-J),k=Math.floor(T.image.width*j),be=Math.floor(T.image.height*j),Ae=H!==null?H.x:0,we=H!==null?H.y:0;te.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Ae,we,k,be),C.unbindTexture()},this.copyTextureToTexture=function(T,H,J=null,j=null,k=0,be=0){let Ae,we,De,Ve,nt,dt,Oe,pt,Pt,xt=T.isCompressedTexture?T.mipmaps[be]:T.image;if(J!==null)Ae=J.max.x-J.min.x,we=J.max.y-J.min.y,De=J.isBox3?J.max.z-J.min.z:1,Ve=J.min.x,nt=J.min.y,dt=J.isBox3?J.min.z:0;else{let ft=Math.pow(2,-k);Ae=Math.floor(xt.width*ft),we=Math.floor(xt.height*ft),T.isDataArrayTexture?De=xt.depth:T.isData3DTexture?De=Math.floor(xt.depth*ft):De=1,Ve=0,nt=0,dt=0}j!==null?(Oe=j.x,pt=j.y,Pt=j.z):(Oe=0,pt=0,Pt=0);let bt=he.convert(H.format),Et=he.convert(H.type),Be;H.isData3DTexture?(te.setTexture3D(H,0),Be=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(te.setTexture2DArray(H,0),Be=G.TEXTURE_2D_ARRAY):(te.setTexture2D(H,0),Be=G.TEXTURE_2D),C.activeTexture(G.TEXTURE0),C.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),C.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),C.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Jt=C.getParameter(G.UNPACK_ROW_LENGTH),di=C.getParameter(G.UNPACK_IMAGE_HEIGHT),fi=C.getParameter(G.UNPACK_SKIP_PIXELS),Xt=C.getParameter(G.UNPACK_SKIP_ROWS),rn=C.getParameter(G.UNPACK_SKIP_IMAGES);C.pixelStorei(G.UNPACK_ROW_LENGTH,xt.width),C.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xt.height),C.pixelStorei(G.UNPACK_SKIP_PIXELS,Ve),C.pixelStorei(G.UNPACK_SKIP_ROWS,nt),C.pixelStorei(G.UNPACK_SKIP_IMAGES,dt);let Yr=T.isDataArrayTexture||T.isData3DTexture,pi=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let ft=B.get(T),Bt=B.get(H),fr=B.get(ft.__renderTarget),Mt=B.get(Bt.__renderTarget);C.bindFramebuffer(G.READ_FRAMEBUFFER,fr.__webglFramebuffer),C.bindFramebuffer(G.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Kt=0;Kt<De;Kt++)Yr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,B.get(T).__webglTexture,k,dt+Kt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,B.get(H).__webglTexture,be,Pt+Kt)),G.blitFramebuffer(Ve,nt,Ve+Ae,nt+we,Oe,pt,Oe+Ae,pt+we,G.DEPTH_BUFFER_BIT,G.NEAREST);C.bindFramebuffer(G.READ_FRAMEBUFFER,null),C.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||B.has(T)){let ft=B.get(T),Bt=B.get(H);C.bindFramebuffer(G.READ_FRAMEBUFFER,K),C.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let fr=0;fr<De;fr++)Yr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ft.__webglTexture,k,dt+fr):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ft.__webglTexture,k),pi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Bt.__webglTexture,be,Pt+fr):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Bt.__webglTexture,be),k!==0?G.blitFramebuffer(Ve,nt,Ve+Ae,nt+we,Oe,pt,Oe+Ae,pt+we,G.COLOR_BUFFER_BIT,G.NEAREST):pi?G.copyTexSubImage3D(Be,be,Oe,pt,Pt+fr,Ve,nt,Ae,we):G.copyTexSubImage2D(Be,be,Oe,pt,Ve,nt,Ae,we);C.bindFramebuffer(G.READ_FRAMEBUFFER,null),C.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else pi?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Be,be,Oe,pt,Pt,Ae,we,De,bt,Et,xt.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Be,be,Oe,pt,Pt,Ae,we,De,bt,xt.data):G.texSubImage3D(Be,be,Oe,pt,Pt,Ae,we,De,bt,Et,xt):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,be,Oe,pt,Ae,we,bt,Et,xt.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,be,Oe,pt,xt.width,xt.height,bt,xt.data):G.texSubImage2D(G.TEXTURE_2D,be,Oe,pt,Ae,we,bt,Et,xt);C.pixelStorei(G.UNPACK_ROW_LENGTH,Jt),C.pixelStorei(G.UNPACK_IMAGE_HEIGHT,di),C.pixelStorei(G.UNPACK_SKIP_PIXELS,fi),C.pixelStorei(G.UNPACK_SKIP_ROWS,Xt),C.pixelStorei(G.UNPACK_SKIP_IMAGES,rn),be===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Be),C.unbindTexture()},this.initRenderTarget=function(T){B.get(T).__webglFramebuffer===void 0&&te.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?te.setTextureCube(T,0):T.isData3DTexture?te.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?te.setTexture2DArray(T,0):te.setTexture2D(T,0),C.unbindTexture()},this.resetState=function(){q=0,re=0,X=null,C.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _r}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function Si(e,t=!1){let r=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},s={},o=e[0].morphTargetsRelative,l=new _t;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let d=e[h],u=0,f=0;if(r!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;n[m]===void 0&&(n[m]=[]),n[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!a.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==e[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(d.morphAttributes[m]),f++}if(f!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(r)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(r){let h=0,d=[];for(let u=0;u<e.length;++u){let f=e[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=e[u].attributes.position.count}l.setIndex(d)}for(let h in n){let d=vc(n[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in s){let d=s[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<s[h].length;++v)f.push(s[h][v][u]);let m=vc(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function vc(e){let t,r,i,a=-1,n=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(r===void 0&&(r=h.itemSize),r!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=h.gpuType),a!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=h.count*r}let s=new t(n),o=new or(s,r,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let d=l/r;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<r;m++){let v=h.getComponent(u,m);o.setComponent(u+d,m,v)}}else s.set(h.array,l);l+=h.count*r}return a!==void 0&&(o.gpuType=a),o}var _0=new Map,oa=(e,t)=>{if(!_0.has(e)){let r=t();_0.set(e,r.index?r.toNonIndexed():r)}return _0.get(e)},x0=new Map,S0=e=>e instanceof He?e:(x0.has(e)||x0.set(e,new He(e)),x0.get(e));function ha(e){return()=>((e=e*16807%2147483647)-1)/2147483646}var b0=new He("#eaf1fb"),li=[new U,new U,new U],_v=new U,xv=new U,Ti=new U,ci=new Ye,Gh=new Ye,la=new Wt,ca=new Vt,y0=new U,M0=new U,yr=class{constructor({snow:t=0}={}){this.p=[],this.n=[],this.c=[],this.m=new Ye,this.snow=t,this.windows=[],this.glows=[],this.signs=[],this.spots=[],this.sector=0}at(t,r,i,a,n,s=1){let o=this.m.clone();return ca.set(0,a,0),la.setFromEuler(ca),ci.compose(y0.set(t,r,i),la,M0.set(s,s,s)),this.m.multiply(ci),n(this),this.m.copy(o),this}point(t,r,i){return new U(t,r,i).applyMatrix4(this.m)}geo(t,r,{x:i=0,y:a=0,z:n=0,rx:s=0,ry:o=0,rz:l=0,sx:c=1,sy:h=1,sz:d=1,shade:u=.16,snow:f=1,top:m=null}={}){ca.set(s,o,l),la.setFromEuler(ca),ci.compose(y0.set(i,a,n),la,M0.set(c,h,d)),Gh.multiplyMatrices(this.m,ci);let v=t.attributes.position;t.boundingBox||t.computeBoundingBox();let g=t.boundingBox.min.y,p=Math.max(1e-6,t.boundingBox.max.y-g),b=S0(r),M=m?S0(m):b;for(let y=0;y<v.count;y+=3){for(let E=0;E<3;E++)li[E].fromBufferAttribute(v,y+E).applyMatrix4(Gh);if(Ti.crossVectors(_v.subVectors(li[1],li[0]),xv.subVectors(li[2],li[0])).normalize(),!Number.isFinite(Ti.x)||Ti.lengthSq()<.5)continue;let R=this.snow*f*Math.max(0,Math.min(1,(Ti.y-.42)*3.2));for(let E=0;E<3;E++){let _=(v.getY(y+E)-g)/p,S=1-u*(1-_);this.p.push(li[E].x,li[E].y,li[E].z),this.n.push(Ti.x,Ti.y,Ti.z);let P=(b.r+(M.r-b.r)*_)*S,L=(b.g+(M.g-b.g)*_)*S,I=(b.b+(M.b-b.b)*_)*S;this.c.push(P+(b0.r-P)*R,L+(b0.g-L)*R,I+(b0.b-I)*R)}}return this}box(t,r,i,a,n,s,o,l={}){return this.geo(oa("box",()=>new xr(1,1,1)),o,{x:t,y:r+n/2,z:i,sx:a,sy:n,sz:s,...l})}cyl(t,r,i,a,n,s,o,l={}){let c=l.seg||8,h=Math.round(n/a*100)/100;return this.geo(oa(`cyl${c}|${h}`,()=>new oi(h,1,1,c)),o,{x:t,y:r+s/2,z:i,sx:a,sy:s,sz:a,...l})}cone(t,r,i,a,n,s,o={}){let l=o.seg||7;return this.geo(oa(`cone${l}`,()=>new es(1,1,l)),s,{x:t,y:r+n/2,z:i,sx:a,sy:n,sz:a,...o})}ball(t,r,i,a,n,s={}){let o=s.det??1;return this.geo(oa(`ico${o}`,()=>new ja(1,o)),n,{x:t,y:r,z:i,sx:a*(s.kx||1),sy:a*(s.ky||1),sz:a*(s.kz||1),rx:s.rx||0,ry:s.ry||0,rz:s.rz||0,shade:s.shade??.2,snow:s.snow??1,top:s.top})}ring(t,r,i,a,n,s,o={}){let l=`tor${Math.round(n/a*100)}|${o.seg||14}|${o.arc||0}`;return this.geo(oa(l,()=>new qa(1,n/a,6,o.seg||14,o.arc||Math.PI*2)),s,{x:t,y:r,z:i,sx:a,sy:a,sz:a,shade:0,...o})}slab(t,r,i,a,n={}){let s=new ts;t.forEach(([l,c],h)=>h?s.lineTo(l,c):s.moveTo(l,c));let o=new d0(s,{depth:i-r,bevelEnabled:!1,steps:1});return this.geo(o.index?o.toNonIndexed():o,a,{z:r,...n}),o.dispose(),this}roof(t,r,i,a,n,s,o,l="x",c={}){let h=l==="x"?s:a,d=l==="x"?a:s,u=[[-h/2,0],[h/2,0],[0,n]];return this.at(t,r,i,l==="x"?Math.PI/2:0,()=>this.slab(u,-d/2,d/2,o,{shade:.1,...c}))}hip(t,r,i,a,n,s,o,l={}){return this.geo(oa("cone4",()=>{let c=new es(Math.SQRT1_2,1,4);return c.rotateY(Math.PI/4),c}),o,{x:t,y:r+n/2,z:i,sx:a,sy:n,sz:s,shade:.1,...l})}pane(t,r,i,a=.42,n=.62,s="#f3ead8",o={}){return s&&(this.box(t,r-n/2-.06,i-.03,a+.14,n+.12,.08,s,{snow:0,shade:.05}),o.sill!==!1&&this.box(t,r-n/2-.11,i+.03,a+.22,.06,.16,s)),ca.set(0,o.ry||0,0),la.setFromEuler(ca),ci.compose(y0.set(t,r,i+.022),la,M0.set(a,n,1)),this.windows.push({m:new Ye().multiplyMatrices(this.m,ci),sector:o.sector??this.sector,always:!!o.always}),this}glow(t,r,i,a,n="#ffb95a"){let s=this.point(t,r,i);return this.glows.push({x:s.x,y:s.y,z:s.z,size:a,color:n}),this}sign(t,r,i,a,n,s,o="#fff6df",l="#7d1f2c"){return ci.makeTranslation(r,i,a),this.signs.push({m:new Ye().multiplyMatrices(this.m,ci),text:t,w:n,h:s,color:o,back:l}),this}spot(t,r,i,a,n=.8){let s=this.point(r,i,a);return this.spots.push({word:t,x:s.x,y:s.y,z:s.z,r:n}),this}mesh(t,{cast:r=!0,receive:i=!0}={}){let a=new _t;a.setAttribute("position",new We(this.p,3)),a.setAttribute("normal",new We(this.n,3)),a.setAttribute("color",new We(this.c,3));let n=new Dt(a,t);return n.castShadow=r,n.receiveShadow=i,this.p=[],this.n=[],this.c=[],n}};var ss=[{id:"rynek",polish:"Rynek",gloss:"town square",topics:["Greetings & Essentials","Everyday","Feelings & Qualities","Conversation & Opinions"]},{id:"kawiarnia",polish:"Kawiarnia",topics:["Food & Drink"]},{id:"targ",polish:"Targ",topics:["Shopping & Money","Clothing & Appearance","Banking"]},{id:"dworzec",polish:"Dworzec",topics:["Travel & Transport","Places & Directions","Getting Around","Hotel"]},{id:"apteka",polish:"Apteka",topics:["Health & Body","Emergencies & Safety","Emergency"]},{id:"szkola",polish:"Szkoła",route:"#/course"},{id:"park",polish:"Park",topics:["Nature & Animals","Weather & Nature","Activities & Sports","Sports & Hobbies"]},{id:"dom",polish:"Dom",topics:["Home & Daily Life","People & Family","Home & Housing","Cleaning & Household"]},{id:"poczta",polish:"Poczta",topics:["Work & School","Technology & Media","Administration & Services","Personal Data & Forms"]},{id:"kino",polish:"Kino",route:"#/videos"},{id:"ratusz",polish:"Ratusz",gloss:"town hall",topics:["Time & Calendar","Numbers & Measures","Measurements & Units","Religion & Culture"]},{id:"biblioteka",polish:"Biblioteka",topics:["General Core","Grammar & Function Words","Verbs"]}],Vh=[{id:"galeria",polish:"Galeria",gloss:"shopping centre",far:!0},{id:"teatr",polish:"Teatr",gloss:"theatre",far:!0},{id:"stadion",polish:"Stadion",gloss:"stadium",far:!0},{id:"lotnisko",polish:"Lotnisko",gloss:"airport",far:!0},{id:"szpital",polish:"Szpital",gloss:"hospital",far:!0},{id:"plaza",polish:"Plaża",gloss:"beach",far:!0},{id:"zoo",polish:"Zoo",gloss:"zoo",far:!0},{id:"wies",polish:"Wieś",gloss:"village",far:!0},{id:"warsztat",polish:"Warsztat",gloss:"workshop",far:!0},{id:"lunapark",polish:"Lunapark",gloss:"funfair",far:!0},{id:"planetarium",polish:"Planetarium",gloss:"planetarium",far:!0},{id:"biurowiec",polish:"Biurowiec",gloss:"office building",far:!0}],K3=[...ss,...Vh];var bv=new Map;ss.forEach(e=>(e.topics||[]).forEach(t=>bv.set(t,e.id)));var ix=new He;function hi(e,t,r,i,a){let n=i.leaves[Math.floor(a()*i.leaves.length)],s=i.bare;if(t==="fir"){e.cyl(0,0,0,.11*r,.08*r,.6*r,"#5b4030",{seg:5});for(let c=0;c<4;c++)e.cone(0,(.42+c*.52)*r,0,(.82-c*.18)*r,.95*r,c%2?"#2c5a4a":"#336653",{seg:8,ry:c,shade:.35});return}let o=t==="birch"?"#e9e4da":"#6a4a37";if(e.cyl(0,0,0,.13*r,.08*r,1.35*r,o,{seg:6}),t==="birch")for(let c=0;c<4;c++)e.box(.05*r*(c%2?1:-1),(.3+c*.27)*r,.09*r,.09*r,.05*r,.05*r,"#3b3633",{snow:0});let l=s?9:6;for(let c=0;c<l;c++){let h=c*2.4,d=(1.25+c/l*1.1)*r,u=(.55-c/l*.35)*r;s?e.cyl(Math.sin(h)*u*.5,d-.25*r,Math.cos(h)*u*.5,.045*r,.015*r,.85*r,o,{seg:4,rz:-Math.sin(h)*.75,rx:Math.cos(h)*.75,snow:2}):e.ball(Math.sin(h)*u,d,Math.cos(h)*u,(.62-c/l*.2)*r,n,{ky:.85,shade:.35,ry:h})}s&&e.cyl(0,1.3*r,0,.07*r,.02*r,1.1*r,o,{seg:5})}function Wh(e){let t=e===11||e<=1?"winter":e<=4?"spring":e<=7?"summer":"autumn";return{winter:{name:"winter",snow:1,bare:!0,peak:1,grass:"#8b9a74",woods:"#3e5f5c",leaves:["#7a5a40"],fields:["#c4b98f","#a9b07f","#b8a57f"],fall:"snow"},spring:{name:"spring",snow:0,bare:!1,peak:.7,grass:"#7fae57",woods:"#4b7f58",leaves:["#f3c4d0","#f7dde2","#a8cc6b","#8fbf5d"],fields:["#9cc265","#e8d75c","#86b45a","#b9cf77"],fall:"petal"},summer:{name:"summer",snow:0,bare:!1,peak:.25,grass:"#6f9c4a",woods:"#3f7150",leaves:["#5f9448","#6fa551","#4f8444"],fields:["#e3c564","#a7bd5b","#d9b354","#87a953"],fall:"firefly"},autumn:{name:"autumn",snow:0,bare:!1,peak:.4,grass:"#93a052",woods:"#6d6f45",leaves:["#d9782d","#e6a23a","#b9502c","#cf9138"],fields:["#b99a5a","#8a9a55","#a4804c","#c4ab66"],fall:"leaf"}}[t]}var Mv=Math.PI*2/ss.length;function os(e,t,r){let i=t/2;if(e==="step"){let n=[[-i,0],[i,0]];for(let s=0;s<4;s++){let o=i-i*s/4,l=(s+1)/4*r;n.push([o,l],[i-i*(s+1)/4+(s===3?.12:0),l])}for(let s=3;s>=0;s--){let o=-(i-i*s/4),l=(s+1)/4*r;n.push([-(i-i*(s+1)/4)-(s===3?.12:0),l],[o,l])}return n}if(e==="curve"){let a=[[i,0],[i,r*.16],[i*.8,r*.2],[i*.74,r*.36],[i*.62,r*.5],[i*.44,r*.56],[i*.42,r*.78],[i*.3,r*.92],[.001,r]];return[...a,...a.slice(0,-1).reverse().map(([n,s])=>[-n,s])]}if(e==="bell"){let a=[[i,0],[i*.92,r*.3],[i*.6,r*.42],[i*.5,r*.7],[i*.18,r*.86],[.001,r]];return[...a,...a.slice(0,-1).reverse().map(([n,s])=>[-n,s])]}return[[-i,0],[i,0],[0,r]]}function T0(e,t,r){let{w:i,floors:a,wall:n,roof:s,kind:o,d:l=2.4}=t,c=1.12,h=a*c+.35,d=t.trim||"#f6ead2",u={always:!!t.always};e.box(0,-2.4,0,i,h+2.4,l,n,{shade:.3}),e.box(0,-.1,l/2+.02,i+.04,.34,.12,"#8d7f74"),e.box(0,h-.08,l/2+.05,i+.12,.14,.2,d);let f=Math.max(2,Math.round(i/.95)),m=i/f;for(let p=0;p<a;p++)for(let b=0;b<f;b++)p===0&&b===(t.door??0)||e.pane((b-(f-1)/2)*m,.75+p*c,l/2+.03,.4,p===0?.6:.66,d,u);let v=((t.door??0)-(f-1)/2)*m;if(e.box(v,0,l/2+.02,.62,1.02,.1,d,{snow:0}),e.box(v,0,l/2+.06,.46,.9,.08,t.doorColor||"#5b3a34",{snow:0}),o==="eaves")e.roof(0,h,0,i+.1,1.5,l+.5,s),e.box(0,h+.1,l/2-.28,.86,.85,.5,n),e.roof(0,h+.95,l/2-.3,1.1,.5,.72,s,"z"),e.pane(0,h+.5,l/2-.02,.38,.46,d,u);else{let p=o==="step"?1.9:o==="tri"?1.5:1.8;e.roof(0,h,-.1,i-.1,p*.88,l,s,"z"),e.slab(os(o,i,p),l/2-.16,l/2+.06,n,{y:h,shade:.12}),e.pane(0,h+p*.4,l/2+.08,.34,.46,d,u),e.ball(0,h+p+.06,l/2-.05,.1,d,{det:0})}let g=i*(r()<.5?.28:-.28);return e.box(g,h+.4,-.35,.34,1.25,.34,"#8b5a4a"),e.box(g,h+1.65,-.35,.44,.1,.44,"#6e473b"),{smoke:[g,h+1.9,-.35],h}}function w0(e,t,r){e.cyl(t,0,r,.1,.06,.24,"#2d3138",{seg:6}),e.cyl(t,.2,r,.045,.035,1.75,"#2d3138",{seg:5}),e.box(t,1.93,r,.2,.28,.2,"#ffe3a1",{snow:0,shade:0}),e.hip(t,2.2,r,.34,.16,.34,"#2d3138"),e.glow(t,2.07,r,2.3)}function wi(e,t,r,i=0){e.at(t,0,r,i,()=>{e.box(0,.32,0,1.1,.07,.36,"#9a6236"),e.box(0,.5,-.18,1.1,.28,.06,"#9a6236"),e.box(-.42,0,0,.07,.34,.32,"#33363c"),e.box(.42,0,0,.07,.34,.32,"#33363c")})}function ua(e,t,r,i,a,n,s,o){let l=Math.max(4,Math.round(a/.3));for(let c=0;c<l;c++)e.box(t-a/2+(c+.5)*(a/l),r,i+n/2-.02,a/l+.003,.05,n,c%2?s:o,{rx:.42,snow:.5})}var kh={rynek(e,t){e.box(0,-1.5,-.6,5,4.2,2.2,"#e9c98e",{shade:.25});for(let r=0;r<5;r++){let i=-1.9+r*.95;e.cyl(i-.47,0,.95,.12,.1,1.2,"#f7ecd6",{seg:7}),r<4&&e.box(i+.02,1.2,.95,.96,.2,.3,"#f7ecd6"),e.pane(i,2,.52,.44,.72,"#f7ecd6"),r!==2&&e.pane(i,.72,.52,.46,.8,"#b98a55")}e.cyl(1.9+.47,0,.95,.12,.1,1.2,"#f7ecd6",{seg:7}),e.box(0,1.4,.72,4.95,.12,.8,"#f0dcb6"),e.box(0,2.66,.5,5.2,.16,.3,"#f7ecd6"),e.hip(0,2.7,-.6,5.4,1.5,2.7,"#a5472f"),e.box(0,2.7,.35,1.3,.9,.4,"#e9c98e"),e.slab(os("curve",1.3,.8),.35,.58,"#f7ecd6",{y:3.55}),e.pane(0,3.2,.58,.4,.5,"#f7ecd6"),t.name==="winter"?e.at(-1.65,0,2.05,0,()=>{e.cyl(0,0,0,.14,.12,.5,"#5b4030");let r=["#ff5a4d","#ffd25a","#7be0a6","#7cc4ff"];for(let i=0;i<5;i++){e.cone(0,.35+i*.56,0,1.12-i*.2,1.05,i%2?"#1f5a45":"#28684f",{seg:10,snow:.55,shade:.4});for(let a=0;a<7-i;a++){let n=a/(7-i)*6.28+i,s=1.02-i*.2;e.ball(Math.sin(n)*s,.5+i*.56,Math.cos(n)*s,.075,r[(i+a)%4],{det:0,snow:0,shade:0}),e.glow(Math.sin(n)*s,.5+i*.56,Math.cos(n)*s,.55,r[(i+a)%4])}}e.ball(0,3.75,0,.17,"#ffe07a",{det:0,snow:0,shade:0}),e.glow(0,3.75,0,2),e.spot("gwiazda",0,3.75,0,.5)}):e.at(-1.6,0,2.05,0,()=>{e.cyl(0,0,0,.75,.7,.45,"#c9bfae",{seg:10}),e.cyl(0,.4,0,.6,.6,.08,"#6fb0c4",{seg:10}),e.cyl(0,.4,0,.12,.08,1,"#c9bfae"),e.ball(0,1.45,0,.18,"#e9e0cf")}),wi(e,1.55,1.95,.2)},kawiarnia(e){e.box(0,-1.5,-.5,4,4.7,2.3,"#f3e3c3",{shade:.25}),e.box(0,.12,.66,3.7,1.36,.12,"#24433f",{snow:0});for(let t=0;t<4;t++)t!==1&&e.pane(-1.35+t*.9,.82,.73,.72,1.05,null,{always:t===2});e.box(-.45,.1,.72,.62,1.2,.08,"#6b2230",{snow:0}),ua(e,0,1.62,.72,3.8,.75,"#f6ead2","#c8203f");for(let t=0;t<4;t++)e.pane(-1.35+t*.9,2.4,.68,.42,.7,"#fffaf0");e.box(0,3.1,.66,4.2,.16,.3,"#fffaf0"),e.roof(0,3.2,-.5,4.2,1.3,2.8,"#8c3d2d"),e.at(1.25,3.25,.75,0,()=>{e.cyl(0,0,0,.32,.5,.62,"#ffffff",{seg:12,snow:0}),e.cyl(0,.58,0,.44,.44,.05,"#5a3420",{seg:12,snow:0}),e.ring(.55,.34,0,.2,.055,"#ffffff",{snow:0}),e.cyl(0,-.06,0,.62,.66,.07,"#ffffff",{seg:14,snow:0}),e.spot("kawa",0,.4,0,.6)});for(let[t,r]of[[-1.35,1.75],[.35,1.95],[1.7,1.7]]){e.cyl(t,0,r,.05,.05,.5,"#2d3138"),e.cyl(t,.5,r,.34,.34,.05,"#fffaf0",{seg:10,snow:0}),e.cyl(t,.5,r,.03,.03,.95,"#2d3138",{seg:5}),e.cone(t,1.35,r,.72,.36,"#c8203f",{seg:8});for(let i of[-1,1])e.box(t+i*.5,.24,r,.24,.05,.24,"#8a5a34"),e.box(t+i*.6,.02,r,.04,.55,.22,"#8a5a34")}e.sign("KAWIARNIA",-.55,1.95,.96,2.1,.36,"#fff3d6","#24433f")},targ(e){e.box(0,-1.5,-1,5,3.6,1.7,"#b8674b",{shade:.25}),e.roof(0,2.1,-1,5.3,1.35,2.2,"#3f6d5c");for(let r=0;r<5;r++)e.pane(-1.9+r*.95,1.45,-.12,.6,.86,"#f1ddbd");e.box(0,3.1,-1,.9,.7,.9,"#f1ddbd"),e.hip(0,3.8,-1,1.15,.7,1.15,"#3f6d5c"),e.sign("TARG",0,2.35,.02,1.2,.42,"#fff3d6","#2f5747"),[["#c8203f",["#d8402f","#e9b13a","#7fae45"]],["#2f7f79",["#e58a2e","#b7c94a","#c23b4b"]],["#e0a02e",["#8d5a9c","#e06a35","#e9d36a"]]].forEach(([r,i],a)=>e.at(-1.75+a*1.75,0,1.15+a%2*.15,0,()=>{for(let n of[-.68,.68])for(let s of[-.45,.45])e.cyl(n,0,s,.04,.04,1.55,"#8a5a34",{seg:5});e.box(0,.35,.1,1.4,.36,.8,"#a06a3c"),i.forEach((n,s)=>{for(let o=0;o<7;o++)e.ball(-.45+s*.45+(o%3-1)*.12,.76+(o>5?.1:0),.05+Math.floor(o/3)*.15,.085,n,{det:0,snow:0})}),ua(e,0,1.6,-.55,1.6,1.15,"#fff3dc",r),e.glow(0,1.3,.2,1.5),a===0&&e.spot("jabłko",-.45,.8,.3,.45)}))},dworzec(e){e.box(0,-1.5,-.7,5.6,3.9,1.9,"#c98a5b",{shade:.25}),e.roof(0,2.4,-.7,5.9,1.05,2.3,"#5d5753"),e.box(0,-1.5,-.45,1.9,4.8,2.1,"#d99a68",{shade:.2}),e.slab(os("bell",1.9,1.1),.4,.64,"#f2dfc0",{y:3.3}),e.roof(0,3.3,-.5,1.9,.9,2,"#5d5753","z"),e.cyl(0,0,0,.42,.42,.08,"#fffaf0",{rx:Math.PI/2,y:2.75,z:.64,seg:16,snow:0,shade:0}),e.box(0,2.74,.7,.04,.3,.03,"#23262c",{snow:0}),e.box(.1,2.73,.7,.22,.04,.03,"#23262c",{snow:0}),e.spot("zegar",0,2.75,.7,.55);for(let t of[-2.3,-1.5,1.5,2.3])e.pane(t,1.1,.28,.5,.95,"#f2dfc0");for(let t of[-.5,.5])e.pane(t,1.75,.63,.42,.6,"#f2dfc0");e.box(0,0,.62,.95,1.25,.1,"#4a2f28",{snow:0}),e.sign("DWORZEC",0,2.17,.67,1.7,.32,"#ffffff","#1f4f7a");for(let t of[-1,1]){e.box(t*1.95,1.95,1.25,1.9,.1,1.5,"#43525c");for(let r of[-.75,.75])e.cyl(t*1.95+r,0,1.75,.06,.05,1.95,"#43525c",{seg:6});e.glow(t*1.95,1.75,1.3,1.6)}e.box(-2.1,0,1.55,.5,.42,.26,"#8d3d32"),e.box(-1.65,0,1.6,.34,.55,.24,"#3b6a77"),wi(e,1.95,1.2),e.at(.72,0,1.75,.5,()=>{e.ring(-.3,.28,0,.26,.03,"#23262c",{snow:0}),e.ring(.38,.28,0,.26,.03,"#23262c",{snow:0}),e.box(.02,.44,0,.62,.04,.04,"#c8203f",{rz:.15,snow:0}),e.box(.36,.3,0,.04,.44,.04,"#c8203f",{snow:0}),e.box(-.18,.3,0,.04,.4,.04,"#c8203f",{snow:0}),e.box(-.18,.7,0,.2,.05,.1,"#23262c"),e.box(.36,.74,0,.05,.04,.4,"#23262c",{snow:0}),e.spot("rower",0,.4,0,.55)})},apteka(e){e.box(0,-1.5,-.4,3.7,5,2.2,"#a9cdb8",{shade:.25}),e.box(0,.1,.74,3.4,1.4,.1,"#f7f4e8",{snow:0});for(let t of[-1.15,1.15])e.pane(t,.85,.8,.86,.95,null),e.ball(t,.5,.83,.13,t<0?"#c8203f":"#2f7f79",{ky:1.4,snow:0});e.box(0,.1,.78,.7,1.22,.08,"#2c5a4a",{snow:0});for(let t=0;t<2;t++)for(let r=0;r<3;r++)e.pane(-1.15+r*1.15,2.15+t*1.05,.73,.42,.66,"#f7f4e8");e.box(0,3.5,.72,3.9,.15,.24,"#f7f4e8"),e.slab(os("curve",3.7,1.7),.5,.74,"#a9cdb8",{y:3.55}),e.roof(0,3.5,-.5,3.6,1.5,2.1,"#8c3d2d","z"),e.at(1.95,2.35,1.1,0,()=>{e.box(-.32,.1,0,.4,.05,.05,"#2d3138"),e.box(0,-.12,0,.2,.62,.12,"#38e08b",{snow:0,shade:0}),e.box(0,.09,0,.62,.2,.12,"#38e08b",{snow:0,shade:0}),e.glow(0,.2,.1,2.4,"#3bea92")}),e.sign("APTEKA",0,1.66,.8,1.7,.32,"#ffffff","#2c7a57"),wi(e,-1.2,1.9),e.at(1.25,0,1.75,0,()=>{e.cyl(0,0,0,.3,.36,.42,"#b3653f",{seg:8}),e.ball(0,.62,0,.36,"#3f7b57")})},szkola(e){e.box(0,-1.5,-.7,5.4,4.3,1.9,"#efc35a",{shade:.25});for(let t=0;t<2;t++)for(let r=0;r<6;r++)(t||r!==2&&r!==3)&&e.pane(-2.2+r*.88,.85+t*1.15,.28,.5,.74,"#fff6df");e.box(0,2.75,.26,5.6,.14,.24,"#fff6df"),e.hip(0,2.8,-.7,5.8,1.15,2.4,"#8c3d2d"),e.box(0,0,.6,1.5,1.6,.7,"#fff6df"),e.slab([[-.95,0],[.95,0],[0,.6]],.2,.98,"#8c3d2d",{y:1.6}),e.box(0,0,.93,.8,1.2,.08,"#5b3a34",{snow:0}),e.box(0,3.3,-.6,.8,1,.8,"#fff6df"),e.hip(0,4.3,-.6,1.05,.85,1.05,"#8c3d2d"),e.ball(0,3.75,-.18,.2,"#d9a02e",{ky:1.1,snow:0}),e.sign("SZKOŁA",0,1.42,.98,1.2,.28,"#7d1f2c","#fff6df"),e.cyl(2.35,0,1.35,.05,.04,3.4,"#e8e4dc",{seg:6}),e.spot("książka",-1.6,.4,1.7,.6),e.at(-1.6,0,1.7,.25,()=>{e.box(0,0,0,.85,.16,.6,"#c8203f"),e.box(.02,.03,.02,.83,.1,.6,"#fff6df",{snow:0}),e.box(.05,.16,.02,.75,.14,.55,"#2f6f9f",{ry:.2}),e.box(0,.3,0,.7,.14,.5,"#e0a02e",{ry:-.15})})},park(e,t,r){e.at(.2,0,-.2,0,()=>{e.cyl(0,-1,0,1.55,1.5,1.35,"#d8cbb4",{seg:8}),e.cone(0,2.2,0,1.95,1.05,"#3f7b6d",{seg:8}),e.ball(0,3.35,0,.14,"#f6ead2");for(let i=0;i<8;i++){let a=i/8*6.283+.39;e.cyl(Math.sin(a)*1.35,.35,Math.cos(a)*1.35,.06,.05,1.9,"#fffaf0",{seg:5})}for(let i=0;i<12;i++){let a=i/12*6.283;e.windows.push({m:$a(e,a,1.75,2.16),sector:e.sector,always:!1,bulb:!0})}});for(let[i,a,n,s]of[[-2.4,-.7,1.35,"fir"],[2.6,-.6,1.3,"linden"],[-1.95,1.1,.95,"birch"],[2.15,1.35,.85,"fir"],[-3,.7,1,"linden"],[-.9,-2.2,1.5,"linden"],[1.4,-2.3,1.5,"fir"]])e.at(i,0,a,0,()=>hi(e,s,n,t,r));if(e.spot("drzewo",-2.4,1.6,-.7,.8),t.name==="winter")e.at(.95,0,1.75,0,()=>{e.ball(0,.32,0,.42,"#eef3fb",{shade:.1}),e.ball(0,.86,0,.31,"#eef3fb",{shade:.1}),e.ball(0,1.3,0,.23,"#eef3fb",{shade:.1}),e.cone(0,1.22,.3,.045,.3,"#ea7b27",{rx:Math.PI/2,y:1.3-.15,snow:0});for(let i of[-1,1])e.ball(i*.08,1.37,.2,.03,"#17141f",{det:0,snow:0});e.cyl(0,1.46,0,.25,.25,.04,"#23262c",{seg:10}),e.cyl(0,1.48,0,.17,.17,.26,"#23262c",{seg:10}),e.ring(0,1.1,0,.22,.06,"#c8203f",{rx:Math.PI/2,snow:0});for(let i of[-1,1])e.box(i*.42,.95,0,.42,.04,.04,"#5b4030",{rz:i*.5,snow:0});e.spot("śnieg",0,.8,0,.7)});else{e.cyl(.9,0,1.9,.95,.95,.05,"#c9bfae",{seg:14}),e.cyl(.9,.03,1.9,.82,.82,.05,"#6fb0c4",{seg:14});for(let i=0;i<7;i++){let a=-1.2+r()*1.2,n=1.5+r()*.8;e.cyl(a,0,n,.02,.02,.3,"#4d8a45",{seg:4}),e.ball(a,.34,n,.09,["#e23b2e","#f2c53d","#e8759a"][i%3],{det:0})}e.spot("kwiat",-.6,.3,1.9,.6)}wi(e,-.75,1.75,-.1)},dom(e,t,r){let i=["#9a6b43","#8d5f3a"];for(let a=0;a<8;a++)e.box(0,a*.24-(a?0:1.5),-.35,3.9,.245+(a?0:1.5),2.2,i[a%2],{snow:.3});e.box(0,-1.5,-.35,4.1,1.68,2.4,"#8b8580"),e.roof(0,1.85,-.35,4.6,2.3,3.1,"#6b4a38"),e.box(0,2,.42,1.5,1.2,.7,"#a37449"),e.roof(0,3.1,.4,1.95,1,1.15,"#6b4a38","z"),e.pane(-.3,2.62,.8,.36,.5,"#f1ddbd"),e.pane(.3,2.62,.8,.36,.5,"#f1ddbd");for(let a of[-1.45,-.75,1,1.6])e.pane(a,1.12,.78,.46,.6,"#f1ddbd");e.box(.2,.2,.8,.7,1.32,.1,"#5b3a26",{snow:0}),e.box(.2,0,1.05,1,.18,.5,"#a89d90"),e.box(-1.3,3,-.5,.5,1.9,.5,"#9a8f86"),e.box(-1.3,4.9,-.5,.62,.12,.62,"#7d736b");for(let a=0;a<12;a++)a!==6&&(e.box(-2.55+a*.45,0,1.95,.1,.62,.05,"#b98a55"),e.cone(-2.55+a*.45,.6,1.95,.08,.1,"#b98a55",{seg:4}));e.box(-1.42,.38,1.93,2.35,.06,.04,"#b98a55"),e.box(1.45,.38,1.93,2,.06,.04,"#b98a55");for(let a=0;a<4;a++)for(let n=0;n<6-a;n++)e.cyl(2.35-.12,.11+a*.2,.2+n*.22+a*.11,.11,.11,.6,n%2?"#c39260":"#a9764a",{rz:Math.PI/2,y:.11+a*.2,seg:6});e.at(-2.75,0,-.9,0,()=>hi(e,"fir",1.5,t,r)),e.spot("dom",.2,1.6,.9,1),e.spot("drzwi",.2,.8,.95,.45)},poczta(e){e.box(0,-1.5,-.5,4.3,4.9,2.1,"#a8483d",{shade:.25});for(let t=0;t<2;t++)for(let r=0;r<4;r++)e.pane(-1.5+r*1,1.95+t*.98,.58,.46,.62,"#f2dfc0");for(let t of[-1.5,-.5,1.5])e.pane(t,.82,.58,.62,.84,"#f2dfc0");e.box(.5,0,.58,.7,1.24,.1,"#23323f",{snow:0}),e.box(0,1.42,.58,4.45,.1,.2,"#f2dfc0"),e.box(0,3.4,.52,4.6,.18,.34,"#f2dfc0"),e.hip(0,3.5,-.5,4.6,1.2,2.5,"#5d5753"),e.sign("POCZTA",-.95,1.6,.72,1.6,.34,"#ffffff","#c8203f"),e.at(1.95,0,1.55,0,()=>{e.box(0,0,0,.1,.55,.1,"#2d3138"),e.box(0,.5,0,.5,.62,.38,"#c8203f"),e.box(0,.9,.2,.34,.05,.02,"#23262c",{snow:0}),e.cyl(0,1.02,-.19,.25,.25,.38,"#c8203f",{rx:Math.PI/2,y:1.12,z:0,seg:10}),e.spot("list",0,.9,.2,.5)}),e.cyl(1.3,4,-.6,.06,.03,2.6,"#d5d2cb",{seg:5});for(let t=0;t<3;t++)e.box(1.3,5.1+t*.4,-.6,.8-t*.2,.04,.04,"#d5d2cb");e.glow(1.3,6.65,-.6,1.3,"#ff4a4a"),e.at(-1.6,0,1.75,.3,()=>{e.box(0,0,0,.55,.4,.42,"#c79a62",{snow:.6}),e.box(.1,.4,0,.36,.28,.32,"#d9ae74",{ry:.3}),e.box(0,.16,.215,.55,.05,.01,"#8d3d32",{snow:0})})},kino(e){e.box(0,-1.5,-.6,4.7,4.9,2.1,"#27435c",{shade:.25}),e.box(0,0,.5,4.3,1.3,.16,"#142737",{snow:0});for(let t of[-1.55,-.75,.75,1.55])e.pane(t,.72,.6,.62,.96,"#d9a94e",{always:!0});e.box(0,0,.6,.86,1.2,.06,"#8d1f33",{snow:0}),e.box(0,1.42,1,4.6,.34,1,"#f0c25a"),e.box(0,1.76,1,4.7,.06,1.1,"#c8203f");for(let t=0;t<15;t++)e.windows.push({m:Sv(e,-2.17+t*.31,1.59,1.52,.13),sector:e.sector,always:!0,bulb:!0,chase:t});for(let t of[-1,1])for(let r=0;r<3;r++)e.box(t*(.95+r*.42),1.9,.5,.2,2.3-r*.4,.16,"#e9dcc0",{snow:0});e.box(0,1.8,.58,1.5,3.1,.3,"#c8203f"),e.sign("KINO",0,3.05,.75,1.36,.56,"#fff3d6","#c8203f"),e.glow(0,3.1,1,3.2,"#ff8a66");for(let t of[-.42,.42])e.box(t,2.1,.735,.55,.6,.02,t<0?"#f2c53d":"#7cc4c0",{snow:0}),e.ball(t,2.4,.75,.14,"#23262c",{kz:.2,snow:0});e.box(0,4.9,.55,1.7,.12,.4,"#e9dcc0")},ratusz(e){e.box(0,-1.5,-.5,4.8,5,2.2,"#f0d9ac",{shade:.22});for(let t=0;t<3;t++)for(let r=0;r<5;r++)(t||r!==2)&&e.pane(-1.8+r*.9,.82+t*1.02,.63,.44,.68,"#ffffff");for(let t=1;t<3;t++)e.box(0,t*1.02+.28,.62,4.9,.08,.14,"#ffffff");e.box(0,3.45,-.5,4.95,.7,2.35,"#e3c078");for(let t=0;t<10;t++){let r=-2.2+t*.49;e.box(r,4.15,.55,.3,.3+t%2*.18,.2,"#ffffff"),e.ball(r,4.6+t%2*.18,.55,.09,"#ffffff",{det:0})}for(let t=0;t<8;t++)e.box(-1.95+t*.557,3.58,.68,.34,.42,.04,t%2?"#b8674b":"#2f7f79",{snow:0});e.box(0,0,.72,.9,1.3,.16,"#ffffff",{snow:0}),e.box(0,0,.8,.66,1.12,.08,"#4a2f28",{snow:0});for(let t=0;t<3;t++)e.box(0,0,1+t*.22,1.6-0,.3-t*.1,.24,"#c9bfae");e.sign("RATUSZ",0,1.5,.82,1.2,.28,"#fff3d6","#7d1f2c");for(let t of[-1,1])e.cyl(t*1.55,1.35,.9,.03,.03,1.2,"#e8e4dc",{rx:.7,y:1.75,z:1})},biblioteka(e){e.box(0,-1.5,-.7,4.9,4.2,2,"#ded3bd",{shade:.22});for(let t=0;t<3;t++)e.box(0,-.4,.9+t*.24,4-t*.12,.72-t*.12,.26,"#c9bfae");for(let t=0;t<6;t++){let r=-1.75+t*.7;e.cyl(r,.3,.85,.16,.13,1.95,"#fbf4e4",{seg:9}),e.box(r,2.2,.85,.36,.1,.36,"#fbf4e4"),t<5&&t!==2&&e.pane(r+.35,1.25,.32,.36,1.1,"#b7a88c")}e.box(0,.3,.33,.5,1.4,.08,"#4a2f28",{snow:0});for(let t of[-2.15,2.15])for(let r of[.9,2])e.pane(t,r,.33,.36,.66,"#fbf4e4");e.box(0,2.3,.4,4.3,.34,1.3,"#fbf4e4"),e.slab([[-2.2,0],[2.2,0],[0,.95]],0,1.05,"#ded3bd",{y:2.64}),e.box(0,2.7,-.8,5.1,.12,2.2,"#fbf4e4"),e.cyl(0,2.7,-.9,1.15,1.15,.7,"#ded3bd",{seg:14}),e.ball(0,3.4,-.9,1.15,"#4f8a7a",{det:2,ky:.95}),e.cyl(0,4.4,-.9,.16,.12,.4,"#fbf4e4"),e.cone(0,4.8,-.9,.18,.35,"#4f8a7a");for(let t=0;t<6;t++)e.windows.push({m:$a(e,(t-2.5)*.36,1.17,3.05,0,-.9,.26,.42),sector:e.sector,always:!1});e.sign("BIBLIOTEKA",0,2.47,1.07,2.2,.27,"#7d1f2c","#fbf4e4")}};function $a(e,t,r,i,a=0,n=0,s=.13,o=.13){let l=new Ye().makeRotationY(t).setPosition(a+Math.sin(t)*(r+.02),i,n+Math.cos(t)*(r+.02));return l.scale(new U(s,o,1)),l.premultiply(e.m)}var Sv=(e,t,r,i,a)=>new Ye().makeScale(a,a,1).setPosition(t,r,i).premultiply(e.m);var Mr={always:!0};function da(e,t,r,i,a,n,s,{trim:o="#f3efe6",balcony:l=!1,both:c=!1}={}){let d=a*1.02+.5,u=Math.max(2,Math.round(i/.82));e.box(t,0,r,i,d,n,s,{shade:.22}),e.box(t,d,r,i+.14,.16,n+.14,o),e.box(t+i*.2,d+.1,r-n*.15,i*.26,.55,n*.35,"#8b8f97");for(let f=0;f<a;f++){for(let m=0;m<u;m++){let v=t+(m-(u-1)/2)*(i/u);(f||m!==u>>1)&&e.pane(v,.78+f*1.02,r+n/2+.03,.42,.56,o,Mr),c&&e.at(v,0,r-n/2,Math.PI,()=>e.pane(0,.78+f*1.02,.03,.42,.56,o,Mr))}l&&f&&e.box(t,.36+f*1.02,r+n/2+.16,i*.46,.26,.32,o,{snow:.6})}return e.box(t,0,r+n/2+.03,.6,1,.1,"#3d4652",{snow:0}),d}var Xh={galeria(e){e.box(0,0,-1,10,3.6,4,"#d9d3c8",{shade:.2}),e.box(0,3.6,-1,10.3,.3,4.3,"#7a5bd0"),e.box(0,0,1.05,8.6,2.9,.12,"#33506e",{snow:0});for(let t=0;t<9;t++)for(let r=0;r<2;r++)(r||t!==4)&&e.pane(-3.8+t*.95,.85+r*1.35,1.14,.74,1.1,"#f6efe0",Mr);e.box(0,0,1.3,2.3,2,.7,"#7a5bd0"),e.box(0,0,1.68,1.5,1.6,.04,"#ffe7b0",{snow:0,shade:0}),e.box(0,0,1.71,.05,1.6,.03,"#5b3aa8",{snow:0}),e.sign("GALERIA",0,3.05,1.24,3.4,.62,"#ffffff","#5b3aa8");for(let[t,r]of[[-4.4,"#e5484d"],[4.4,"#f6b93f"]])e.box(t,1,1.2,.7,2.2,.08,r,{snow:0});e.glow(0,1.3,2.4,4.4,"#ffcf8a"),e.cyl(0,3.9,-1,1.7,1.5,.7,"#a9c6dc",{seg:16}),e.ball(0,4.5,-1,1.5,"#bcd8ea",{ky:.5,det:2})},teatr(e){e.box(0,0,-1.4,8,4,4.4,"#efe0c4",{shade:.22});for(let t=0;t<4;t++)e.box(0,0,1.1+t*.32,6.4-t*.2,.62-t*.15,.34,"#cfc4b2");for(let t=0;t<6;t++){let r=-2.5+t;e.cyl(r,.6,1.1,.2,.16,2.6,"#fffaf0",{seg:10}),e.box(r,3.15,1.1,.46,.14,.46,"#fffaf0"),t<5&&e.pane(r+.5,1.75,.84,.5,1.5,"#b08a50",Mr)}e.box(0,3.28,.9,6.2,.5,1.3,"#fffaf0"),e.slab([[-3.2,0],[3.2,0],[0,1.35]],.2,1.5,"#efe0c4",{y:3.78});for(let t of[-3.4,3.4])for(let r of[1.2,2.7])e.pane(t,r,.84,.5,.8,"#fffaf0",Mr);e.sign("TEATR",0,3.53,1.57,2,.4,"#8d1f33","#fffaf0"),e.box(0,.02,3.4,1.5,.05,3,"#b3202f",{snow:.1}),e.cyl(0,4,-1.6,2,1.9,.8,"#efe0c4",{seg:18}),e.ball(0,4.8,-1.6,1.9,"#4f8a7a",{ky:.8,det:3}),e.cyl(0,6.2,-1.6,.25,.2,.5,"#fffaf0"),e.cone(0,6.7,-1.6,.28,.6,"#f0c25a"),e.glow(0,1.8,2.2,4,"#ffd08a")},stadion(e){for(let r=0;r<40;r++){let i=r/40*6.2832,a=Math.sin(i)*5.6,n=Math.cos(i)*3.7-.9;Math.abs(a)<1.75&&n>0||e.at(a,0,n,Math.atan2(Math.sin(i)/5.6,Math.cos(i)/3.7),()=>{e.box(0,0,0,.98,2.5,.4,r%2?"#f4f1ea":"#e23b46",{shade:.2}),e.box(0,2.5,-.5,.98,.14,1.5,"#f4f1ea",{rx:.16}),e.box(0,.4,-.6,.98,1.2,.8,"#3d6fb0",{rx:-.5,snow:.2}),r%2&&e.pane(0,1.2,.23,.46,.7,null,Mr)})}e.cyl(0,.02,-.9,1,1,.06,"#58a04c",{seg:30,sx:4.6,sz:2.8,snow:.2}),e.box(0,0,2.5,3.7,2.9,.9,"#2c3f63"),e.box(0,0,2.97,1.6,1.7,.04,"#ffe7b0",{snow:0,shade:0}),e.sign("STADION",0,2.3,2.98,3.2,.6,"#ffffff","#c8203f");for(let r of[-5.6,5.6])for(let i of[-4,2])e.cyl(r,0,i,.12,.08,5.4,"#6b727c",{seg:6}),e.box(r,5.3,i,1.1,.6,.14,"#fff4d0",{shade:0,snow:0}),e.glow(r,5.6,i,3.2,"#fff0c8")},lotnisko(e){e.box(0,0,-1.4,10.5,2.5,3.2,"#dfe6ea",{shade:.2});for(let t=0;t<11;t++)e.pane(-4.7+t*.94,1.45,.24,.8,1.5,"#9fb6c4",Mr);for(let t=0;t<7;t++)e.box(0,2.45+Math.sin(t/6*3.14)*.7,-3+t*.62,11,.12,.66,"#f8fafb");e.sign("LOTNISKO",0,2.75,.95,3,.52,"#ffffff","#1f5d8c"),e.cyl(5.9,0,-2,.62,.48,5,"#eef1f3",{seg:12}),e.cyl(5.9,5,-2,.7,1.05,.5,"#d9604a",{seg:12}),e.cyl(5.9,5.5,-2,1,1.1,.7,"#ffe3a1",{seg:12,shade:0,snow:0}),e.cyl(5.9,6.2,-2,1.15,.8,.25,"#eef1f3",{seg:12}),e.glow(5.9,6.9,-2,2,"#ff4a4a"),e.box(0,.03,5.2,17,.05,3,"#4c5058",{snow:.15,shade:0});for(let t=0;t<9;t++)e.box(-7.4+t*1.85,.07,5.2,.9,.03,.14,"#ffffff",{shade:0,snow:0});for(let t=0;t<10;t++)for(let r of[3.6,6.8])e.glow(-8+t*1.8,.25,r,.9,t%2?"#7fd0ff":"#ffd27a")},szpital(e){da(e,0,-1.3,5.4,5,3.4,"#f6f8f8",{trim:"#8fc7c0"}),da(e,-4.4,-.9,3.2,3,3,"#e6eeee",{trim:"#8fc7c0"}),da(e,4.4,-.9,3.2,3,3,"#e6eeee",{trim:"#8fc7c0"}),e.box(0,0,.9,2.6,1.5,1.3,"#ffffff"),e.box(0,0,1.56,1.5,1.15,.04,"#ffe7b0",{snow:0,shade:0}),e.sign("SZPITAL",0,1.72,1.62,2.5,.42,"#ffffff","#c8203f"),e.box(0,1.5,1.2,2.9,.12,1.1,"#c8203f"),e.box(0,4.15,.46,.36,1.3,.08,"#d2323f",{snow:0}),e.box(0,4.62,.46,1.3,.36,.08,"#d2323f",{snow:0}),e.glow(0,4.8,.8,3,"#ff7a7a"),e.cyl(4.4,3.72,-.9,1.3,1.3,.08,"#4c5058",{seg:20,snow:0}),e.box(4.1,3.8,-.9,.16,.03,1.1,"#fff",{snow:0}),e.box(4.7,3.8,-.9,.16,.03,1.1,"#fff",{snow:0}),e.box(4.4,3.8,-.9,.5,.03,.16,"#fff",{snow:0})},plaza(e){e.cyl(0,.01,2.4,1,1,.08,"#efd9a0",{seg:34,sx:10,sz:5.4,snow:.05,shade:0}),e.cyl(1.4,.06,3.4,1,1,.07,"#3fa4c4",{seg:34,sx:7.4,sz:3.6,snow:0,shade:0}),e.cyl(1.4,.1,3.6,1,1,.05,"#62bfd6",{seg:30,sx:5.4,sz:2.4,snow:0,shade:0}),e.box(-.2,0,-2.2,6,2.2,2,"#fff3dc",{shade:.15});for(let t=0;t<12;t++)e.box(-2.95+t*.5,0,-1.18,.25,2.1,.04,t%2?"#3f97a3":"#fff3dc",{snow:0});e.roof(-.2,2.2,-2.2,6.5,1.1,2.6,"#e5735a"),ua(e,-.2,1.8,-1.2,5.6,1.1,"#3f97a3","#fff3dc"),e.sign("PLAŻA",-.2,2.35,-.86,2.2,.5,"#ffffff","#1f7f9c"),e.box(5.2,0,-.4,.12,2.4,.12,"#fff"),e.box(6.2,0,-.4,.12,2.4,.12,"#fff"),e.box(5.7,1.5,-.6,1.3,.12,1,"#e23b46"),e.roof(5.7,2.4,-.5,1.6,.5,1.3,"#e23b46"),e.glow(-.2,1.4,0,3,"#ffcf8a")},zoo(e,t,r){for(let i of[-1,1]){e.box(i*1.9,0,0,.9,3,.9,"#7a9a52"),e.cone(i*1.9,3,0,.8,1,"#5b3a2c",{seg:8}),e.box(i*5,0,0,5.4,1.1,.2,"#8d6a48");for(let a=0;a<9;a++)e.box(i*(2.6+a*.6),0,.02,.14,1.4,.26,"#a9814f")}e.slab([[-2.6,0],[2.6,0],[2.2,.8],[0,1.15],[-2.2,.8]],-.2,.2,"#c98a3c",{y:2.5}),e.sign("ZOO",0,3.02,.23,1.8,.66,"#fff3dc","#2f6b4a"),e.glow(0,3,.8,3,"#ffcf8a");for(let i=0;i<9;i++)e.at(-8+i*2,0,-3-i%3*1.3,0,()=>hi(e,i%3?"linden":"fir",1.3+r()*.5,t,r));e.cyl(5.2,.01,3.4,1,1,.07,"#5fb0c8",{seg:20,sx:2.2,sz:1.3,snow:.05,shade:0})},wies(e,t,r){e.box(-3,0,-.8,4,1.9,2.6,"#f2e6cc",{shade:.2}),e.roof(-3,1.9,-.8,4.5,1.7,3.2,"#a9733a");for(let i of[-4.2,-1.8])e.pane(i,1.1,.53,.56,.66,"#4f86b0",Mr);e.box(-3,0,.53,.7,1.35,.08,"#4f86b0",{snow:0}),e.box(-4,2.6,-1.2,.5,1.6,.5,"#9c5a44"),e.box(3,0,-1,4.4,2.5,3.2,"#b23a30",{shade:.2}),e.roof(3,2.5,-1,4.8,1.8,3.6,"#5c4a44","z"),e.slab([[-2.2,0],[2.2,0],[0,1.6]],.5,.62,"#b23a30",{x:3,y:2.5}),e.box(3,0,.64,1.9,2,.08,"#7f241f",{snow:0});for(let i of[-.8,.8])e.box(3,.95,.7,.12,2.4,.04,"#f6ead2",{rz:i,snow:0,y:.95});e.pane(3,3.2,.66,.6,.6,"#f6ead2",Mr),e.sign("WIEŚ",-6.3,1.7,1.6,1.5,.5,"#23262c","#ffffff"),e.box(-6.3,0,1.55,.09,1.6,.06,"#8d9299");for(let i=0;i<16;i++){let a=-8+i*1.07;e.box(a,0,6.6,.12,.85,.12,"#a9814f"),e.box(a+.5,.3,6.6,1.05,.1,.06,"#b98f5a"),e.box(a+.5,.6,6.6,1.05,.1,.06,"#b98f5a")}for(let i=0;i<6;i++)e.at(-9+i*3.6,0,-4-i%2*1.6,0,()=>hi(e,i%2?"linden":"birch",1.4+r()*.4,t,r))},warsztat(e){e.box(-2.2,0,-.6,6,2.8,3,"#c98a3a",{shade:.2}),e.box(-2.2,2.8,-.6,6.2,.22,3.2,"#3a4250");for(let t of[-3.9,-1.5]){e.box(t,0,.92,1.9,2,.06,"#dfe3e8",{snow:0});for(let r=0;r<5;r++)e.box(t,.3+r*.4,.96,1.9,.04,.03,"#a4abb5",{snow:0})}e.pane(.2,1.3,.93,.6,.9,"#f3efe6",Mr),e.sign("WARSZTAT",-2.4,2.42,.96,3,.46,"#fff3dc","#23303f"),e.box(4,0,-1.2,5,3,3.4,"#a9584a",{shade:.2});for(let t=0;t<4;t++)e.slab([[0,0],[1.25,0],[1.25,1]],-2.9,.5,"#7d8794",{x:1.5+t*1.25,y:3}),e.pane(2.1+t*1.25,1.7,.53,.8,1.3,"#d9c9b0",Mr);return e.cyl(6.9,0,-2.4,.55,.38,6.4,"#b5674e",{seg:12}),e.cyl(6.9,5.6,-2.4,.42,.42,.4,"#f4f1ea",{seg:12}),[[6.9,6.6,-2.4]]},lunapark(e){for(let r of[-1,1])e.box(r*2.3,0,.6,.8,3.2,.8,"#7a3fb0"),e.cone(r*2.3,3.2,.6,.75,1.2,"#f6c93f",{seg:8}),e.ball(r*2.3,4.45,.6,.14,"#e5484d");e.box(0,2.6,.6,4.2,.9,.4,"#e5487d"),e.sign("LUNAPARK",0,3.05,.84,3.6,.6,"#fff3dc","#5b2a8c");for(let r=0;r<13;r++)e.windows.push({m:$a(e,0,.86,3.58,-2+r*.334,0,.14,.14),always:!0,bulb:!1});for(let r=0;r<16;r++){let i=r/16*6.2832;e.at(-5.4+Math.sin(i)*2.2,0,-1.8+Math.cos(i)*2.2,i,()=>e.box(0,0,0,.9,1.9,.12,r%2?"#e23b46":"#fff3dc"))}e.cone(-5.4,1.85,-1.8,2.6,1.9,"#e23b46",{seg:16}),e.cone(-5.4,2.5,-1.8,1.7,1.27,"#fff3dc",{seg:16}),e.cone(-5.4,3.1,-1.8,.9,.7,"#e23b46",{seg:16});let t=r=>1.6+Math.sin(r*3.1)*1.1+Math.sin(r*1.3+1)*1.2;for(let r=0;r<34;r++){let i=-1.5+r*.33,a=r*.19,n=t(a),s=t(a+.19),o=Math.atan2(s-n,.33);for(let l of[-4.3,-3.9])e.box(i+.16,(n+s)/2,l,Math.hypot(.33,s-n)+.02,.09,.09,"#3d6fd0",{rz:o,snow:.3});r%3===0&&e.box(i,0,-4.1,.1,n,.5,"#e8e4dc")}e.glow(0,3,1.4,4,"#ff9ad0"),e.glow(-5.4,2,.6,3.6,"#ffcf8a")},planetarium(e){e.cyl(0,0,-1.2,4.2,4,1.7,"#e9e6ee",{seg:28}),e.cyl(0,1.7,-1.2,4.15,4.15,.2,"#6a62b0",{seg:28}),e.ball(0,1.85,-1.2,3.8,"#4a5fa8",{det:4,ky:.88,snow:.6}),e.box(.6,3.7,.6,.7,1.5,2,"#23264a",{rx:-.75,snow:0}),e.cyl(.6,4.4,.7,.36,.3,2.4,"#e9e6ee",{rx:.75,seg:12,snow:.3});for(let t=0;t<9;t++)e.windows.push({m:$a(e,(t-4)*.27,4.17,.95,0,-1.2,.6,.86),always:!0});e.box(0,0,2.9,2,1.7,.8,"#6a62b0"),e.box(0,0,3.32,1.1,1.3,.04,"#ffe7b0",{snow:0,shade:0}),e.sign("PLANETARIUM",0,1.95,3.1,3.2,.46,"#ffffff","#2f2a66");for(let[t,r,i]of[[-5.4,2.4,"#e08a4a"],[5.6,3,"#e8c98a"]])e.cyl(t,0,.4,.09,.06,r,"#8d9299",{seg:6}),e.ball(t,r+.6,.4,.75,i,{det:3});e.ring(5.6,3.6,.4,1.15,.07,"#d9b36a",{rx:1.3}),e.glow(0,1.2,4,3.4,"#c0b8ff")},biurowiec(e){da(e,-2.6,-1.2,3.6,8,3.2,"#5f8fb0",{trim:"#e8f0f4"}),da(e,1.8,-1.6,4,6,3,"#c9d5dc",{trim:"#5a7a90"}),da(e,5.4,-.9,2.6,4,2.8,"#6fa3a0",{trim:"#eef4f0"}),e.box(0,0,.9,3,1.5,1.2,"#2f4a63"),e.box(0,0,1.52,1.8,1.2,.04,"#ffe7b0",{snow:0,shade:0}),e.sign("BIUROWIEC",0,1.72,1.56,3,.44,"#ffffff","#1c3448"),e.cyl(-2.6,8.7,-1.2,.06,.03,2.2,"#d5d2cb",{seg:5}),e.glow(-2.6,11,-1.2,1.6,"#ff4a4a")}};var it=Math.PI*2,fa=(e,t=0,r=1)=>Math.min(r,Math.max(t,e)),ut=(e,t,r)=>e+(t-e)*r,tt=(e,t,r)=>{let i=fa((e-t)/(r-t));return i*i*(3-2*i)};var A0=46,Kh=6,Tv=it*A0/Kh,bx=Tv*Kh;var E0=new Map,Ei=(e,t)=>{if(!E0.has(e)){let r=t();r.index&&(r=r.toNonIndexed()),r.deleteAttribute("uv"),E0.set(e,r)}return E0.get(e)},jr={box:()=>Ei("box",()=>new xr(1,1,1).translate(0,.5,0)),cyl:(e,t)=>Ei(`cyl${e}/${t}`,()=>new oi(t,1,1,e).translate(0,.5,0)),ball:e=>Ei(`ball${e}`,()=>new ja(1,e)),orb:e=>Ei(`orb${e}`,()=>new rs(1,e,Math.round(e*.7))),dome:e=>Ei(`dome${e}`,()=>new rs(1,e,Math.max(3,e>>1),0,it,0,Math.PI/2)),prism:()=>Ei("prism",()=>{let e=new _t,t=[-.5,0,.5],r=[.5,0,.5],i=[0,1,.5],a=[-.5,0,-.5],n=[.5,0,-.5],s=[0,1,-.5];return e.setAttribute("position",new We([t,r,i,n,a,s,r,n,s,r,s,i,a,t,i,a,i,s].flat(),3)),e.computeVertexNormals(),e}),torus:(e,t,r,i)=>Ei(`tor${e}/${t}/${r}/${i}`,()=>new qa(1,e,t,r,i))},ls=new He,jh=new U,qh=new Wt,Yh=new Vt,Zh=new U,Jh=new Ye,cs=class{constructor(){this.flat=[],this.soft=[],this.glow=[],this.lit=[],this.base=new Ye}on(t,r,i=0,a=0,n=1){let s=t/A0;return this.base.makeRotationZ(-s).multiply(Jh.compose(jh.set(0,A0+i,r),qh.setFromEuler(Yh.set(0,a,0)),Zh.set(n,n,n))),this}local(){return this.base.identity(),this}add(t,r,i,a=1,n=[0,0,0],s="flat",o=.16){let l=t.clone(),c=typeof a=="number"?[a,a,a]:a;l.applyMatrix4(Jh.compose(jh.set(...i),qh.setFromEuler(Yh.set(...n)),Zh.set(...c))),ls.set(r);let h=l.attributes.position.count,d=new Float32Array(h*3),u=l.attributes.position;l.computeBoundingBox();let f=l.boundingBox.min.y,m=Math.max(l.boundingBox.max.y,f+.001);for(let v=0;v<h;v++){let g=s==="glow"||s==="lit"?1:1-o+o*1.35*((u.getY(v)-f)/(m-f));d[v*3]=ls.r*g,d[v*3+1]=ls.g*g,d[v*3+2]=ls.b*g}return l.setAttribute("color",new or(d,3)),l.applyMatrix4(this.base),this[s].push(l),this}box(t,r,i,a,n){return this.add(jr.box(),t,r,i,a,n)}cyl(t,r,i,a,n=8,s=1,o,l){return this.add(jr.cyl(n,s),t,r,[i,a,i],o,l)}cone(t,r,i,a,n=8,s,o){return this.add(jr.cyl(n,.001),t,r,[i,a,i],s,o)}ball(t,r,i,a,n,s=1){return this.add(jr.ball(s),t,r,i,a,n)}orb(t,r,i,a,n="soft",s=18){return this.add(jr.orb(s),t,r,i,a,n,.1)}dome(t,r,i,a,n="flat",s=12){return this.add(jr.dome(s),t,r,i,a,n)}roof(t,r,i,a,n){return this.add(jr.prism(),t,r,i,a,n)}ring(t,r,i,a=.2,n,s="flat",o=it,l=16){return this.add(jr.torus(a,6,l,o),t,r,i,n,s)}rod(t,r,i,a=.05,n="flat",s=6){let o=new U(...r),l=new U(...i),c=l.clone().sub(o),h=c.length(),d=new Vt().setFromQuaternion(new Wt().setFromUnitVectors(new U(0,1,0),c.normalize()));return this.add(jr.cyl(s,1),t,r,[a,h,a],[d.x,d.y,d.z],n)}raw(t,r="flat"){let i=t.index?t.toNonIndexed():t.clone();return i.deleteAttribute("uv"),i.applyMatrix4(this.base),this[r].push(i),this}build(t,r=!0){let i=new Yt;for(let a of["flat","soft","glow","lit"]){if(!this[a].length)continue;let n=Si(this[a]);a==="flat"&&n.computeVertexNormals();let s=new Dt(n,t[a]);s.castShadow=r&&a!=="glow"&&a!=="lit",s.receiveShadow=s.castShadow,i.add(s),this[a]=[]}return i}};var $h="#fff1df",qr="#f6ead6",ht="#f0b63f",wv="#24151a",en={alex:{kind:"fox",fur:"#f07c2c",face:$h,ear:"#3a2216",coat:"#1f7472",dark:"#155653",scarf:["#d23b2f","#f4d9b0"],hat:["bobble","#f2b63a","#e09d22"],paw:"#5b3823",eye:["#5a2c0c","#c87928"],pants:"#7b7a4e",boots:"#6d4128",prop:"camera",close:"toggle"},ola:{kind:"cat",fur:"#dfc7a4",face:"#fff8ee",ear:"#efaca4",coat:"#c5423f",dark:"#9c2f30",scarf:["#f0a79f","#f7c4bb"],hat:["beret","#bb3338","#9b262c"],paw:"#fff6ea",eye:["#3f7a26","#a4d44e"],pants:"#5b4038",boots:"#7a4930",prop:"cup",close:"button",mark:"#b99468",girl:!0,hem:.44},bruno:{kind:"bear",fur:"#9a5d2f",face:"#e0ad74",ear:"#d79f68",coat:"#83283a",dark:"#641b2b",scarf:["#3d5e9e","#cfdcf0"],hat:["bobble","#35558f","#28447a"],paw:"#74431f",eye:["#3a1e0c","#8d5526"],pants:"#4d3c37",boots:"#83502b",prop:"loaves",close:"open",wide:1.2},kasia:{kind:"rabbit",fur:"#fbf5ef",face:"#ffffff",ear:"#f6b7b9",coat:"#b48fdc",dark:"#936bc0",scarf:["#8a3a78","#a9559a"],hat:["star","#f4bd3b"],paw:"#fffaf4",eye:["#5b3596","#b88cf0"],pants:"#6a3f6c",boots:"#7a4a80",prop:"violin",close:"double",girl:!0},leon:{kind:"tux",fur:"#33303f",face:"#fbf6ee",ear:"#a88891",coat:"#2c427f",dark:"#1e2f60",scarf:["#e4ab36","#f1c763"],hat:["cap","#8a847d","#6d6761"],paw:"#ffffff",eye:["#a86408","#f6c63c"],pants:"#3b3a48",boots:"#6b4128",prop:"book",close:"double"},maja:{kind:"deer",fur:"#d2935c",face:"#fff0dd",ear:"#f4c9b0",coat:"#2f6b4a",dark:"#1f5036",scarf:["#efc452","#f7dc8a"],hat:["beret","#3f7f52","#2f6640"],paw:"#a06a3f",eye:["#4a2610","#a8683a"],pants:"#55433a",boots:"#7d4c2c",prop:"tulips",close:"toggle",girl:!0,fluffy:!0,hair:"#93482a"},iga:{kind:"squirrel",fur:"#dd6f2d",face:"#fff0dd",ear:"#f3b793",coat:"#7f4fb0",dark:"#633a91",scarf:null,hat:["bow","#a98be0","#ffd9e4"],paw:"#c65f26",eye:["#5a3480","#b387e8"],pants:"#dd6f2d",boots:"#7b4527",prop:"book",close:"dress",girl:!0,glasses:"#8b62c6",hair:"#a94a1c"},anka:{kind:"squirrel",fur:"#dd6a28",face:"#fff0dd",ear:"#f3b793",coat:"#23857d",dark:"#175e59",scarf:null,hat:["band","#ee5f4c","#d2483a"],paw:"#c65f26",eye:["#3a7a1c","#a0d64c"],pants:"#3f4b70",boots:"#fbf1e0",shoe:"skate",sock:"#fbf1e0",close:"",girl:!0,ears:"tuft",tufts:"#4a2414",freckles:"#b34a18",tail:"curl",tailE:"#f6c68c",cut:"jacket",arm:{up:(e,t,r)=>Math.abs(Math.abs(e)-1.57)<.3?"#fff6e6":"#23857d",low:(e,t,r)=>r<-.2?"#175e59":Math.abs(Math.abs(e)-1.57)<.3?"#fff6e6":"#23857d"},trim:e=>{e.panel(t=>-e.open(t),e.open,.8,1.4,"#ef6a52");for(let t of[1,-1])e.edge([[t*.34,.8],[t*.36,1.05],[t*.42,1.34]],.017,"#fff6e6");e.belt(.8,.085,"#175e59",.38),e.collar("#23857d",1.44,.24,.075,.5)}},witek:{kind:"cat",fur:"#666a7c",face:"#767a8c",mark:"#666a7c",ear:"#c99aa0",coat:"#a34c24",dark:"#76341a",scarf:null,hat:null,paw:"#5b5f70",eye:["#8a4208","#f2a531"],brow:"#3d4050",nose:"#33343f",pants:"#4d392e",boots:"#efe4cc",shoe:"sneaker",sock:"#5f483a",close:"",wide:1.2,glasses:"#dca540",smooth:!0,prop:"record",cut:"coat",shade:(e,t,r)=>t<.56?r.dark:Math.cos(e*32)>.35?"#93421d":r.coat,fine:64,trim:e=>{e.panel(t=>-e.vee(t,.95,.5),t=>e.vee(t,.95,.5),.95,1.42,"#2c5560"),e.edge([[.02,.54],[.02,.96]],.012,e.c.dark),e.buttons([[.13,.66],[.13,.86]],"#5e3a22"),e.pockets(.84,.72,.21),e.roll("#2c5560",1.45,.2,.075),e.fleece("#f3e3c4",.5)}},pola:{kind:"cat",fur:"#fcf7f1",face:"#ffffff",mark:"#fcf7f1",ear:"#f3b9b7",coat:"#a8243d",dark:"#7d172b",scarf:null,hat:null,paw:"#fffaf4",eye:["#1f66a8","#6cc4f2"],eyeL:["#9a5208","#f5b233"],brow:"#c2aca6",pants:"#352f4c",boots:"#84263a",sock:"#84263a",close:"",girl:!0,rings:["#f0b63f",1],smooth:!0,prop:"chart",cut:"skirt",fold:.06,trim:e=>{e.buttons([[0,.98],[0,1.09]],ht),e.belt(.99,.06,"#7d172b"),e.cape([[.98,.56,.47],[1.005,.565,.475],[1.16,.49,.41],[1.31,.38,.31],[1.42,.27,.23],[1.5,.21,.19]],t=>t<.09?ht:"#2b3060",.1),e.roll("#353b72",1.47,.225,.075);for(let[t,r]of[[-1.1,1.08],[-.62,1.16],[.55,1.1],[1.05,1.2],[-1.5,1.2],[1.6,1.07],[2.3,1.15],[3.1,1.09],[-2.4,1.13],[.95,1.05],[-.38,1.05]])e.star(t,r,"#ffd978",.036);e.k.orb(ht,[0,1.4,.3],[.065,.065,.03]),e.k.orb("#2b3060",[.026,1.412,.322],[.046,.046,.02],void 0,"soft")}},felek:{kind:"corgi",fur:"#dd8a3b",face:"#fffaf2",ear:"#f4b8a2",coat:"#fdf6ea",dark:"#e6d8c2",scarf:["#cf3b35","#fff1e2"],check:!0,hat:null,paw:"#fff6ea",eye:["#4a240c","#a8622a"],brow:"#7a3f14",pants:"#6e4a33",boots:"#e7ab55",shoe:"clog",sock:"#dd8a3b",close:"",wide:1.26,prop:"pierogi",cut:"coat",hem:.46,arm:{low:(e,t,r)=>r<-.1?"#dd8a3b":r<-.04?"#e6d8c2":"#fdf6ea",cuff:null},trim:e=>{let t="#6f8048",r="#55643a";e.panel(-1.75,1.75,.47,.99,t,.02,26),e.panel(i=>-.62+(i-.98)*.3,i=>.62-(i-.98)*.3,.98,1.24,t,.02,12),e.belt(.985,.05,r,0,.03),e.edge([[-1.72,.49],[-.9,.485],[0,.485],[.9,.485],[1.72,.49]],.016,r);for(let i of[1,-1])e.ribbon([[i*.5,1.22],[i*.62,1.34],[i*.9,1.42]],.07,t,.024),e.k.orb(ht,e.on(i*.5,1.2,.03),[.03,.03,.018]);e.k.orb("#7a4a2c",e.on(.1,1.3,.03),[.03,.03,.018]),e.edge([[-.42,.84],[-.4,.62],[0,.6],[.4,.62],[.42,.84],[0,.85],[-.42,.84]],.009,"#c9b46a");for(let[i,a]of[[0,0],[-.09,.5],[.09,-.5]])e.k.orb(ht,e.on(i,.72+(i?0:.02),.03),[.024,.062,.014],[0,0,a]);e.bowBack(r,.98)}},nina:{kind:"cat",coatOf:"calico",fur:"#fff6ea",face:"#ffffff",mark:"#fff6ea",dab:["#3b3034","#e8923a"],ear:"#f3b3ac",coat:"#f5b622",dark:"#cc8c14",scarf:null,hat:null,paw:"#fff6ea",eye:["#5a7a12","#c2d83e"],brow:"#4c3a34",pants:"#46547c",boots:"#2f7a77",shoe:"sneaker",sock:"#aeb9d2",close:"",girl:!0,tail:"calico",prop:"letter",seal:"#df3f3c",cut:"coat",hem:.46,trim:e=>{e.panel(-.36,.36,.47,.84,"#46547c"),e.panel(r=>-e.open(r),e.open,.84,1.4,(r,i)=>Math.sin(i*62)>0?"#fffaf0":"#3f8f8c",.012,8,30);for(let r of[1,-1])e.edge([[r*.36,.48],[r*.36,.95],[r*.42,1.36]],.02,"#cc8c14");e.buttons([[.48,.66],[.48,.9],[.5,1.12]],"#8a5a1c"),e.hood("#f5b622","#cc8c14"),e.ribbon([[.75,1.4],[.42,1.24],[0,1.02],[-.5,.88],[-.95,.82]],.075,"#4e6b55",.032);let t=e.on(-1.05,.62,.08);e.k.box("#5b7a62",t,[.34,.26,.13],[0,-1.05,0]),e.k.box("#4a6652",[t[0]-.02,t[1]+.13,t[2]+.01],[.36,.15,.15],[0,-1.05,0]);for(let r of[-.09,.09])e.k.box("#8a5a34",[t[0]-.075+r*.5,t[1]+.05,t[2]+.055+r*.87],[.035,.2,.05],[0,-1.05,0])}},lila:{kind:"cat",coatOf:"siamese",fur:"#f6e4cc",face:"#5b3c33",mark:"#f6e4cc",ear:"#c98f86",earC:"#5b3c33",tailC:"#5b3c33",coat:"#bb91cc",dark:"#9169a8",scarf:["#a8c78c","#c8dcae"],hat:null,paw:"#5b3c33",eye:["#1c5fae","#7cc6f5"],brow:"#4a2c26",nose:"#3a211d",pants:"#5b3c33",boots:"#5e2b46",sock:"#5e2b46",close:"",girl:!0,rings:["#fdfdfd",2],smooth:!0,prop:"teapot",cut:"long",under:["#7b2f52",.27],trim:e=>{e.panel(t=>-.5+tt(t,.42,.95)*.46,t=>.5-tt(t,.42,.95)*.46,.39,.93,t=>Math.sin(t*26)>0?"#7b2f52":"#652443",.01,22);for(let t of[1,-1])e.edge([[t*.5,.4],[t*.34,.6],[t*.1,.86],[t*.03,.96]],.018,"#9169a8");e.lapels("#c9a3d8","#9169a8"),e.belt(.97,.085,"#9169a8"),e.bow("#9169a8",.97,.1),e.buttons([[.2,1.08]],"#7a4a2c")}},radek:{kind:"cat",coatOf:"tabby",fur:"#b9b9c4",face:"#f7f4f0",mark:"#6d6c7a",ear:"#e6b0a8",coat:"#435a3c",dark:"#2f422c",scarf:null,hat:["beanie","#b8452f","#8f3121"],paw:"#cfcfd8",eye:["#1c7a4c","#7fdca0"],brow:"#55545f",nose:"#dd8584",pants:"#363a52",boots:"#a5662f",sock:"#565b78",close:"",wide:1.1,ears:"tuft",tufts:"#4a4954",tail:"plume",ruff:!0,prop:"binoculars",cut:"coat",hem:.6,arm:{low:(e,t,r)=>r<-.19?"#f1e4ca":"#435a3c"},trim:e=>{e.panel(t=>-e.open(t)-.06,t=>e.open(t)+.06,.6,1.4,(t,r)=>Math.cos(t*22)>.3?"#e2d1b0":"#f6ead2",.01,20,10);for(let t of[1,-1])e.edge([[t*.4,.61],[t*.4,.95],[t*.47,1.36]],.024,"#2f422c");e.pockets(.9,.78,.2),e.buttons([[.52,.72],[.52,.92],[.52,1.12]],"#d9a441"),e.roll("#f1e4ca",1.45,.215,.085),e.fold("#7a4a2c",.5)}},maks:{kind:"squirrel",fur:"#8d8894",face:"#fbf4ea",ear:"#efb9ad",coat:"#f7ca5e",dark:"#dba43a",scarf:null,hat:["cap","#8fb27a","#7a9d66"],paw:"#7d7884",eye:["#5a2c0c","#c07a34"],brow:"#4d4853",nose:"#3a3036",pants:"#6e4a33",boots:"#efe4cc",shoe:"sneaker",sock:"#7d563d",close:"",wide:1.26,ears:"round",tail:"curl",tailE:"#f3eff0",marks:[[0,.215,.04,.075,"#fbf4ea"]],teeth:!0,prop:"cone",cut:"coat",hem:.46,arm:{low:(e,t,r)=>r<-.05?"#8d8894":"#dba43a",cuff:null},trim:e=>{let t="#9ccb92",r="#76a672";e.panel(-1.75,1.75,.47,.99,t,.02,26),e.panel(-.58,.58,.98,1.2,t,.02,12),e.belt(.985,.05,r,0,.03),e.edge([[-1.72,.49],[-.9,.485],[0,.485],[.9,.485],[1.72,.49]],.016,r);for(let i of[1,-1])e.ribbon([[i*.46,1.18],[i*.58,1.32],[i*.85,1.42]],.07,t,.024),e.panel(i>0?.03:-.42,i>0?.42:-.03,a=>1.42-(1-Math.abs(Math.abs(a)-.22)*4)*.09,1.46,"#ffdf8c",.03,8,4);e.k.orb("#e2413c",e.on(0,.74,.03),[.07,.085,.028]),e.k.orb("#4f8f45",e.on(0,.815,.035),[.06,.022,.024]),e.bowBack(r,.98)}},tola:{kind:"squirrel",fur:"#54372b",face:"#e3b98c",ear:"#dda37e",coat:"#97264f",dark:"#6f1738",scarf:null,hat:null,paw:"#4a2f25",eye:["#8a4a06","#f4b52e"],brow:"#26140f",nose:"#c9716c",pants:"#2a5344",boots:"#8a2338",shoe:"mary",sock:"#54372b",close:"",girl:!0,ears:"round",tail:"curl",tailE:"#d7a577",rings:["#f0b63f",3],prop:"sax",cut:"jacket",flare:!0,trim:e=>{e.panel(t=>-e.vee(t,.84,.4),t=>e.vee(t,.84,.4),.8,1.43,"#fff3df"),e.lapels("#a93a62","#6f1738",.98),e.buttons([[.24,.88],[-.24,.88],[.27,.99],[-.27,.99]],ht),e.edge([[-.12,1.42],[-.06,1.32],[0,1.28],[.06,1.32],[.12,1.42]],.008,ht),e.k.orb("#1fa06a",e.on(0,1.265,.02),[.028,.036,.018]),e.collar("#fff3df",1.44,.2,.05,.4)}},mila:{kind:"dachshund",fur:"#6b3b26",face:"#e09a4a",ear:"#8a5038",coat:"#4a6ba3",dark:"#34507f",scarf:null,hat:["beret","#b8294f","#94203f"],bloom:["#f4b52a","#6b3b1c"],paw:"#d98f42",eye:["#5a2a0a","#c47a2a"],brow:"#e09a4a",pants:"#e5a526",boots:"#9c2333",shoe:"mary",sock:"#e5a526",close:"",girl:!0,ears:"long",earC:"#5c301f",tail:"whip",marks:[[-.36,-.2,.05,.035,"#3f9ad8"]],prop:"palette",cut:"skirt",fold:.05,shade:(e,t,r)=>t>1.03?Math.sin(t*58)>0?"#fffaf0":"#37456f":t<.55?r.dark:r.coat,subs:7,arm:{up:(e,t,r)=>Math.sin(r*58)>0?"#fffaf0":"#37456f",low:(e,t,r)=>Math.sin(r*58)>0?"#fffaf0":"#37456f",cuff:"#fffaf0",rows:7},trim:e=>{e.panel(-.5,.5,1,1.24,"#4a6ba3",.022,10);for(let t of[1,-1])e.ribbon([[t*.42,1.22],[t*.58,1.34],[t*.85,1.42]],.075,"#4a6ba3",.026),e.k.orb(ht,e.on(t*.42,1.2,.034),[.034,.034,.018]);e.edge([[-.14,1.17],[-.13,1.06],[.13,1.06],[.14,1.17],[-.14,1.17]],.008,"#e2b45c"),e.belt(1,.05,"#34507f"),e.bow("#fbeee0",.98,.075,.75);for(let[t,r,i,a]of[[-.5,.74,"#38a8e0",.055],[-.36,.66,"#e5403c",.034],[.3,.7,"#e5403c",.045],[.12,.62,"#f6c93f",.04],[-.7,.62,"#f6c93f",.03],[.55,.78,"#7ac04c",.034],[.95,.66,"#38a8e0",.04]])e.k.orb(i,e.on(t,r,.004),[a,a*.8,.016],[0,t,0],"soft",8),e.k.orb(i,e.on(t+.13,r+.05,.004),[a*.36,a*.36,.014],[0,t,0],"soft",6)}},klara:{kind:"dalmatian",fur:"#fdf9f4",face:"#ffffff",ear:"#2e2a30",coat:"#d5641f",dark:"#a34713",scarf:null,hat:null,paw:"#fdf9f4",eye:["#1a6f9c","#6cd0ea"],brow:"#2e2a30",pants:"#34706f",boots:"#cf9354",sock:"#cf9354",close:"",girl:!0,glasses:"#d8262f",ears:"flap",tail:"spots",rings:["#f0b63f",4],prop:"plans",cut:"long",marks:[[-.27,.12,.2,.24,"#332e35",1],[.12,.36,.045,.036,"#332e35"],[.3,.32,.03,.036,"#332e35"],[.42,-.1,.03,.034,"#332e35"],[.36,-.22,.026,.024,"#332e35"],[-.4,-.18,.034,.03,"#332e35"],[-.3,-.29,.024,.022,"#332e35"],[.47,.06,.026,.034,"#332e35"],[.02,.44,.03,.022,"#332e35"],[.2,-.36,.022,.02,"#332e35"]],trim:e=>{e.panel(t=>-.36+tt(t,.42,.8)*.34,t=>.36-tt(t,.42,.8)*.34,.39,.8,"#34706f",.01,10);for(let t of[1,-1])e.edge([[t*.36,.4],[t*.2,.62],[t*.03,.82]],.018,"#a34713");e.panel(t=>-e.vee(t,1.14,.42),t=>e.vee(t,1.14,.42),1.14,1.43,"#fffaf0"),e.lapels("#e2772f","#a34713",1.12),e.belt(.97,.09,"#a34713"),e.buckle(.97),e.buttons([[.22,1.09],[.24,.8]],"#7a4a2c"),e.pockets(.78,.74,.22),e.roll("#fffaf0",1.45,.195,.08)}},olek:{kind:"retriever",fur:"#e59a41",face:"#fff3df",ear:"#d98636",coat:"#4a6b48",dark:"#33503a",scarf:null,hat:["beanie","#285257","#1d3f44"],paw:"#fbe9cd",eye:["#5a2c0c","#c8782a"],brow:"#a45a1c",pants:"#383b55",boots:"#bd5530",shoe:"sneaker",sock:"#7a7f9c",close:"",ears:"wavy",earC:"#dd8c3a",tail:"brush",tailE:"#f8d9a4",freckles:"#b8743a",prop:"guitar",cut:"coat",hem:.62,shade:(e,t)=>R0(e*.42,t),fine:72,subs:8,arm:{up:(e,t,r)=>R0(e*.13,r),low:(e,t,r)=>r<-.2?"#fbe9cd":R0(e*.13,r),n:30,rows:8,cuff:null},trim:e=>{e.panel(t=>-e.open(t),e.open,.63,1.41,"#fff3df");for(let t of[1,-1])e.edge([[t*.36,.64],[t*.36,.95],[t*.42,1.36]],.018,"#33503a");e.fold("#4a6b48",.44),e.ribbon([[-.75,1.42],[-.4,1.28],[.1,1.1],[.6,.98]],.06,"#7c3a26",.03)}},roza:{kind:"fox",fur:"#e06a2c",face:$h,ear:"#3a2216",coat:"#b8212f",dark:"#8c1420",scarf:["#f6ead2","#e6d4b4"],hat:["rose","#d2243a","#9c1428"],paw:"#c25a24",eye:["#2c6a24","#8ccf58"],pants:"#4e332d",boots:"#a52432",sock:"#a52432",close:"",girl:!0,hair:"#b84a20",style:"long",prop:"flower",cut:"long",trim:e=>{e.lapels("#cc3541","#8c1420",1.1),e.belt(.97,.085,"#8c1420"),e.buckle(.97),e.edge([[.03,.4],[.03,.92]],.012,"#8c1420"),e.buttons([[.13,.8],[.13,.62],[.13,1.09]],ht)}},nika:{kind:"cat",coatOf:"plain",fur:"#dcdbe4",face:"#fbfaff",mark:"#dcdbe4",ear:"#f0b9b8",coat:"#2b7178",dark:"#1b5058",scarf:null,hat:null,paw:"#e6e5ee",eye:["#186a9c","#62cdf0"],brow:"#3d3b4c",nose:"#d98080",pants:"#37344a",boots:"#2d2a36",sock:"fluff",close:"",girl:!0,hair:"#34365a",hair2:"#2fb7bd",style:"bob",ears:"round",tail:"leopard",prop:null,cut:"jacket",hem:.78,marks:[[.4,-.12,.026,.03,"#55536a"],[.45,-.02,.022,.026,"#55536a"],[.36,-.22,.022,.02,"#55536a"],[-.4,-.12,.026,.03,"#55536a"],[-.45,-.02,.022,.026,"#55536a"],[-.36,-.22,.022,.02,"#55536a"],[.46,-.2,.02,.022,"#55536a"],[-.46,-.2,.02,.022,"#55536a"],[.12,.27,.02,.03,"#55536a"],[.03,.29,.018,.026,"#55536a"]],arm:{cuff:"fluff"},trim:e=>{e.panel(t=>-e.open(t),e.open,.8,1.42,"#2f2c3c");for(let t of[1,-1])e.edge([[t*.36,.82],[t*.37,1.05],[t*.44,1.3]],.02,"#cfd6da");for(let t of[.93,1.07,1.21])e.edge([[.42,t],[1.57,t-.01],[3.14,t],[4.71,t-.01],[5.86,t]],.012,"#1b5058");e.trimRing(qr,.79,.36),e.fleece(qr,.42),e.roll("#2f2c3c",1.45,.185,.07),e.phones("#2fb7bd","#1d2230")}},daria:{kind:"otter",fur:"#74492f",face:"#ecc695",ear:"#a9714f",coat:"#323a63",dark:"#232947",scarf:["#efb93c","#f8d674"],hat:["kerchief","#f2b838","#fff3d8"],paw:"#643d28",eye:["#5a2c0c","#c07a34"],brow:"#4a2a18",pants:"#2c3256",boots:"#cf9a5a",sock:"#e2b77c",close:"",girl:!0,hair:"#5e3420",style:"pony",tail:"otter",prop:null,cut:"coat",trim:e=>{for(let t of[.74,.89,1.04])for(let r of[1,-1])e.buttons([[.27*r,t]],ht);e.edge([[.02,.54],[.02,1.15]],.012,"#232947"),e.pockets(.92,.72,.2),e.cape([[1.13,.46,.38],[1.15,.465,.385],[1.28,.41,.335],[1.4,.29,.25],[1.47,.19,.17]],(t,r)=>Math.abs(r)>.55&&t>.08&&t<.24?"#fff8ea":"#323a63",0,8);for(let t of[1,-1])e.edge([[t*.6,1.18],[t*.42,1.15],[t*.2,1.2],[t*.03,1.3]],.017,"#fff8ea")}},jagna:{kind:"deer",fur:"#c98d58",face:"#fff0dd",ear:"#f4c9b0",coat:"#7d984f",dark:"#5f7739",scarf:["#b48cc8","#cbaedb"],hat:["jasmine","#fffaf0","#f4c648"],paw:"#a06a3f",eye:["#4a2610","#b0703c"],pants:"#5a3b2e",boots:"#7d4f34",sock:"fluff",close:"",girl:!0,hair:"#7d4426",prop:"perfume",cut:"long",trim:e=>{e.lapels("#8fab5e","#5f7739",1.12),e.belt(.97,.05,"#5f7739"),e.edge([[.03,.4],[.03,1.1]],.012,"#5f7739"),e.buttons([[.13,.82],[.13,.99],[.13,1.1]],"#7a4a2c");for(let[t,r,i]of[[-.3,.52,1],[-.62,.6,.85],[-.95,.5,1],[.34,.5,1],[.66,.62,.85],[1,.52,1],[1.5,.56,.9],[2.1,.5,1],[2.8,.58,.9],[3.5,.5,1],[4.2,.57,.9],[4.75,.5,1]])e.flower(t,r,"#fff6e0",.026*i);for(let t of[1,-1])e.edge([[t*.2,.44],[t*.45,.55],[t*.7,.53],[t*.95,.66]],.008,"#e9e4b8");e.pockets(.85,.8,.18)}},zofia:{kind:"cat",coatOf:"tabby",fur:"#c9c6cf",face:"#fffaf6",mark:"#8b8894",ear:"#f3b3b0",coat:"#ec7868",dark:"#c9574b",scarf:null,hat:["straw","#efcf83","#d9b25e"],paw:"#d8d5dd",eye:["#8a4208","#f0a42c"],brow:"#5f5c69",pants:"#fffaf2",boots:"#7b4630",shoe:"mary",sock:"#fffaf2",close:"",girl:!0,tail:"ringed",glasses:"#dca540",prop:"letter",seal:"#cf3d38",cut:"cardigan",fold:.05,shade:(e,t)=>t<.8?t<.52?"#2b6d66":"#3f9187":"#ec7868",subs:6,trim:e=>{e.panel(t=>-.12-tt(t,.9,1.4)*.2,t=>.12+tt(t,.9,1.4)*.2,.83,1.42,"#fff3e2");for(let t of[1,-1])e.edge([[t*.13,.83],[t*.15,1.05],[t*.32,1.38]],.018,"#c9574b");e.belt(.84,.06,"#c9574b",.12,.012),e.buttons([[.26,.9],[.26,1.02],[.29,1.14]],ht),e.pockets(.85,.9,.18),e.lace("#fffaf0"),e.k.orb(ht,e.on(-.62,1.22,.012),[.055,.065,.02],[0,-.6,0]),e.k.orb("#f3a6a0",e.on(-.62,1.22,.028),[.036,.045,.014],[0,-.6,0]);for(let t=0;t<13;t++)e.flower(t/13*it+.2,t%2?.61:.7,t%3?"#ffc4c0":"#fff0dc",.027)}},franek:{kind:"otter",fur:"#7c5036",face:"#edc897",ear:"#a9714f",coat:"#22a5a6",dark:"#187f83",scarf:null,hat:["goggles","#e8eef4","#2f86e8"],paw:"#6b432c",eye:["#5a2c0c","#d08a34"],brow:"#4a2a18",pants:"#22a5a6",boots:"#22a5a6",shoe:"sneaker",sock:"#187f83",close:"",wide:1.12,tail:"otter",prop:"whistle",cut:"jacket",shade:(e,t,r)=>t>1.12&&t<1.24||t<.82?"#fffaf2":r.coat,subs:7,leg:(e,t,r)=>Math.abs(Math.abs(e)-1.57)<.3?"#fffaf2":"#22a5a6",arm:{up:(e,t,r)=>Math.abs(Math.abs(e)-1.57)<.32?"#fffaf2":"#22a5a6",low:(e,t,r)=>r<-.1?r<-.17&&r>-.25?"#2f7fd8":"#7c5036":"#187f83",cuff:null,rows:6},trim:e=>{e.panel(t=>-e.open(t),e.open,.78,1.41,"#fffaf2");for(let t of[1,-1])e.edge([[t*.34,.79],[t*.36,1.05],[t*.42,1.36]],.017,"#d8e4e6");e.collar("#22a5a6",1.44,.25,.08,.5)}},bolek:{kind:"beaver",fur:"#a4683c",face:"#e6b988",ear:"#7a4a2c",coat:"#d2362f",dark:"#9c2320",scarf:null,hat:["cap","#d9c3a0","#c4ac86"],paw:"#5b382a",eye:["#5a2c0c","#c07a34"],brow:"#5a3018",pants:"#e2a22c",boots:"#7b4a30",sock:"#f0b948",close:"",wide:1.3,teeth:!0,tail:"paddle",prop:"hammer",cut:"overall",shade:(e,t)=>t<1?t>.965?"#b87e1c":"#e2a22c":C0(e*.42,t),fine:72,subs:8,arm:{up:(e,t,r)=>C0(e*.13,r),low:(e,t,r)=>r<-.08?"#a4683c":C0(e*.13,r),n:30,rows:8,cuff:null},trim:e=>{let t="#e2a22c",r="#b87e1c";e.panel(-.56,.56,.98,1.25,t,.022,12),e.edge([[-.56,1],[-.56,1.25],[0,1.26],[.56,1.25],[.56,1]],.013,r);for(let i of[1,-1])e.ribbon([[i*.44,1.22],[i*.6,1.35],[i*.9,1.42]],.09,t,.028),e.k.orb("#f3cf6e",e.on(i*.45,1.22,.036),[.045,.045,.018]);e.edge([[-.22,1.16],[-.2,1.05],[.2,1.05],[.22,1.16],[-.22,1.16]],.009,r),e.belt(.86,.085,"#7a4527",0,.03),e.k.box("#8f5530",e.on(-.62,.66,.05),[.24,.22,.1],[0,-.62,0]),e.k.box("#eeb040",e.on(.72,.64,.05),[.26,.24,.1],[0,.72,0]);for(let[i,a]of[[.6,"#d8432f"],[.72,"#f0a03a"],[.84,"#d8432f"]])e.k.rod(a,e.on(i,.82,.06),e.on(i+.02,1,.07),.018)}},ewa:{kind:"owl",fur:"#d99a42",face:"#fff1dc",ear:"#b97a2c",coat:"#2d9490",dark:"#1e6f6d",scarf:null,hat:["ribbon","#2a8d8a","#fff0d8"],paw:"#c98a38",eye:["#5a2c0c","#c8852c"],brow:"#a8702a",pants:"#fff1dc",boots:"#7b4630",shoe:"mary",sock:"#fff1dc",close:"",girl:!0,tail:"owl",wings:"#d99a42",prop:"reel",cut:"skirt",fold:.06,shade:(e,t)=>t>1?"#2d9490":t>.555&&t<.6||t>.505&&t<.53?"#f0b63f":"#30335a",subs:9,arm:{up:"#2d9490",low:(e,t,r)=>r>-.03?"#1e6f6d":"#d99a42",cuff:null},trim:e=>{e.belt(1,.07,"#232545"),e.collar("#2d9490",1.45,.24,.085,0),e.bow("#27837f",1.33,.12),e.k.orb(ht,e.on(0,1.34,.07),[.05,.062,.03]),e.k.orb("#3cc6c0",e.on(0,1.34,.095),[.034,.044,.02])}},tadek:{kind:"spaniel",fur:"#c96a2c",face:"#fff4e4",ear:"#c4622a",coat:"#7b543c",dark:"#59392a",scarf:null,hat:null,paw:"#fff0dc",eye:["#5a2c0c","#b8702c"],brow:"#8a4416",pants:"#9a7a62",boots:"#8a4a2c",sock:"#b59a80",close:"",wide:1.06,ears:"wavy",earC:"#c2612a",tail:"brush",tailE:"#fff0dc",moustache:"#b9642a",prop:null,cut:"overall",shade:(e,t)=>t<.8?Qh(e*.42,t):t<.84?"#59392a":"#7b543c",fine:64,subs:7,leg:(e,t,r)=>Qh(e*.14,r),arm:{up:"#fffaf0",low:(e,t,r)=>r<-.2?"#efe4d2":"#fffaf0",cuff:"#efe4d2"},trim:e=>{e.panel(t=>-e.vee(t,1.06,.42),t=>e.vee(t,1.06,.42),1.06,1.43,"#fffaf0");for(let t of[1,-1])e.edge([[t*.02,1.05],[t*.2,1.2],[t*.42,1.38]],.018,"#59392a");e.panel(t=>-.07-tt(t,1.38,1.08)*.05,t=>.07+tt(t,1.38,1.08)*.05,1.08,1.36,"#1f7f80",.03,5,6),e.k.orb("#238e8f",e.on(0,1.37,.05),[.06,.045,.04]),e.buttons([[.02,.88],[.02,.97],[.02,1.04]],"#d9a441"),e.edge([[.05,.96],[.25,.9],[.48,.97]],.009,ht),e.collar("#fffaf0",1.44,.2,.055,.3);for(let t of[1,-1]){e.ribbon([[t*1,1.43],[t*.72,1.3],[t*.66,1.1],[t*.64,.9],[t*.62,t>0?.74:.8]],.085,"#f6c62e",.034);for(let r=0;r<7;r++)e.k.box("#5a4210",e.on(t*.655,.86+r*.065,.045),[.04,.007,.012],[0,t*.65,0])}}}},R0=(e,t)=>{let r=(e*7.4%1+1)%1,i=(t*7.4%1+1)%1;return r>.86||i>.86?"#d8c27a":r<.36&&i<.36?"#26402f":r<.36||i<.36?"#39583c":"#55784f"},C0=(e,t)=>{let r=(e*8%1+1)%1<.5,i=(t*8%1+1)%1<.5;return r&&i?"#8e1f20":r||i?"#c23230":"#e2564a"},Qh=(e,t)=>{let r=(e*9%1+1)%1,i=(t*9%1+1)%1;return r>.8||i>.8?"#c9a47c":r<.2||i<.2?"#775c4a":"#957762"},Or={k:1},Ai=(e,t=5)=>Math.max(t,Math.round(e*Or.k)),Ur=e=>new He(e),dr=(e,t,r)=>new U(e,t,r),Ev=(e,t,r,i,a)=>.5*(2*t+(r-e)*a+(2*e-5*t+4*r-i)*a*a+(3*t-e-3*r+i)*a*a*a),pa=(e,t)=>{let r=[],i=e.length,a=n=>e[fa(n,0,i-1)];for(let n=0;n<i-1;n++)for(let s=0;s<t;s++)r.push(e[n].map((o,l)=>Ev(a(n-1)[l],a(n)[l],a(n+1)[l],a(n+2)[l],s/t)));return r.push([...e[i-1]]),r},Ri=(e,t,r,i)=>{let a=new _t;return a.setAttribute("position",new We(e,3)),a.setAttribute("color",new We(t,3)),a.setIndex(r),i?a.setAttribute("normal",new We(i,3)):a.computeVertexNormals(),a},D0=(e,t,r)=>{let i=[];for(let a=0;a<t-1;a++)for(let n=0;n<e;n++){let s=a*e+n,o=a*e+(n+1)%e,l=s+e,c=o+e;r?i.push(s,l,o,o,l,c):i.push(s,o,l,o,c,l)}return i};function mt(e,t,{n:r=28,sub:i=4,fold:a=0,folds:n=9}={}){r<60&&(r=Ai(r,8)),i=Math.max(2,Math.round(i*Math.sqrt(Or.k)));let s=pa(e.map(c=>[c[0],c[1],c[2],c[3]||0]),i),o=[],l=[];return s.forEach(([c,h,d,u],f)=>{let m=f/(s.length-1);for(let v=0;v<r;v++){let g=v/r*it,p=1+a*Math.pow(1-m,2)*Math.cos(g*n);o.push(Math.sin(g)*Math.max(0,h)*p,c,Math.cos(g)*Math.max(0,d)*p+u);let b=Ur(t(g>Math.PI?g-it:g,m,c));l.push(b.r,b.g,b.b)}}),Ri(o,l,D0(r,s.length))}function Re(e,t,{n:r=12,sub:i=5,flat:a=1}={}){r=Ai(r),i=Math.max(1,Math.round(i*Math.sqrt(Or.k)));let n=pa(e,i),s=[],o=[],l=dr(1,0,0);return n.forEach(([c,h,d,u],f)=>{let m=n[Math.max(0,f-1)],v=n[Math.min(n.length-1,f+1)],g=dr(v[0]-m[0],v[1]-m[1],v[2]-m[2]).normalize();l=l.clone().sub(g.clone().multiplyScalar(l.dot(g))).normalize();let p=l.clone().cross(g),b=f/(n.length-1);for(let M=0;M<r;M++){let y=M/r*it,R=Math.cos(y)*Math.max(.002,u),E=Math.sin(y)*Math.max(.002,u)*a;s.push(c+l.x*R+p.x*E,h+l.y*R+p.y*E,d+l.z*R+p.z*E);let _=Ur(t(b,y));o.push(_.r,_.g,_.b)}}),Ri(s,o,D0(r,n.length,!0))}var qe=(e,t,r)=>"#"+Ur(e).lerp(Ur(t),fa(r)).getHexString(),U0={fox:{size:[.6,.53,.52],push:[[0,-.3,1,.62,.05],[.78,-.42,.45,.16,.06]],nose:[0,-.1,.075],mouth:-.225,eye:[.235,.085]},cat:{size:[.62,.53,.53],push:[[.16,-.34,1,.1,.03],[.85,-.35,.35,.12,.06]],nose:[0,-.115,.05],mouth:-.24,eye:[.25,.05]},tux:{size:[.61,.53,.53],push:[[.15,-.34,1,.1,.03],[.85,-.35,.35,.14,.06]],nose:[0,-.115,.05],mouth:-.24,eye:[.245,.06]},bear:{size:[.62,.54,.54],push:[[0,-.3,1,.32,.075],[.8,-.4,.4,.07,.1]],nose:[0,-.075,.095],mouth:-.25,eye:[.225,.1]},rabbit:{size:[.57,.53,.52],push:[[.13,-.32,1,.1,.03],[.75,-.45,.45,.1,.07]],nose:[0,-.115,.045],mouth:-.235,eye:[.245,.055]},deer:{size:[.57,.54,.51],push:[[0,-.34,1,.38,.055],[.75,-.4,.4,.05,.08]],nose:[0,-.125,.07],mouth:-.265,eye:[.25,.075]},squirrel:{size:[.62,.53,.53],push:[[.14,-.32,1,.1,.03],[.8,-.42,.42,.17,.07]],nose:[0,-.115,.045],mouth:-.24,eye:[.255,.05]}};Object.assign(U0,{corgi:{size:[.62,.53,.52],push:[[0,-.3,1,.5,.06],[.8,-.4,.42,.16,.08]],nose:[0,-.085,.085],mouth:-.235,eye:[.24,.09],split:.95,warm:1},spaniel:{size:[.59,.54,.52],push:[[0,-.31,1,.44,.075],[.75,-.42,.42,.08,.08]],nose:[0,-.085,.09],mouth:-.265,eye:[.225,.1],split:.9,warm:1},retriever:{size:[.59,.54,.52],push:[[0,-.3,1,.54,.066],[.75,-.42,.42,.08,.08]],nose:[0,-.08,.088],mouth:-.245,eye:[.23,.095],split:.95,warm:1},dachshund:{size:[.56,.53,.52],push:[[0,-.26,1,.82,.05],[.72,-.42,.45,.06,.07]],nose:[0,-.1,.08],mouth:-.235,eye:[.22,.11],split:.8,warm:1},dalmatian:{size:[.58,.54,.52],push:[[0,-.31,1,.42,.065],[.75,-.42,.42,.06,.08]],nose:[0,-.095,.075],mouth:-.25,eye:[.235,.085],split:.9},otter:{size:[.64,.51,.53],push:[[.15,-.28,1,.17,.045],[0,-.3,1,.12,.07],[.85,-.38,.36,.1,.09]],nose:[0,-.065,.075],mouth:-.225,eye:[.25,.09],split:1,warm:1},beaver:{size:[.65,.53,.54],push:[[.13,-.3,1,.2,.05],[0,-.3,1,.16,.07],[.84,-.4,.36,.18,.09]],nose:[0,-.075,.088],mouth:-.235,eye:[.24,.105],split:1,warm:1},owl:{size:[.66,.55,.52],push:[[.42,.02,.9,.05,.05],[.8,-.45,.4,.08,.1]],nose:[0,-.11,.05],mouth:-.255,eye:[.255,.05],split:.72,warm:1}});for(let e of Object.values(U0))e.dirs=e.push.flatMap(([t,r,i,a,n])=>(t?[1,-1]:[1]).map(s=>({d:dr(t*s,r,i).normalize(),a,w:n})));var iu=(e,t)=>{let[r,i,a]=e.size,n=1/Math.sqrt((t.x/r)**2+(t.y/i)**2+(t.z/a)**2),s=1;for(let o of e.dirs)s+=o.a*Math.exp((t.dot(o.d)-1)/o.w);return n*s};function Qa(e,t,r,i){let a=.7,n=dr(0,0,0);for(let s=0;s<26;s++){n.set(t,r,a).normalize();let o=iu(e,n),l=Math.sqrt(Math.max(4e-4,o*o-t*t-r*r));a=ut(a,l,.5)}return{p:dr(t,r,a+i),d:n.clone()}}var kt=(e,t,r,i,a,n)=>tt(e.dot(dr(t,r,i).normalize()),a,n),au={fox:(e,t)=>{let r=Math.abs(t.x),i=Math.max(kt(t,r*0+Math.sign(t.x||1)*.6,-.5,.72,.885,.915),tt(-t.y,.32,.37)),a=t.z>0&&t.y>-.335&&r<.13+Math.max(0,t.y)?1:0;return qe(e.fur,e.face,i*(1-a))},cat:(e,t)=>{let r=Math.abs(t.x),i=qe(e.fur,e.face,Math.max(tt(-t.y,.16,.24)*tt(t.z,.2,.4),kt(t,0,-.3,1,.93,.955))),a=t.y>.38&&t.z>0&&(r<.035||r>.12&&r<.17),n=t.z<.62&&t.z>-.2&&r>.6&&Math.sin(t.y*21)>.62&&t.y<.35;return a||n?e.mark:i},tux:(e,t)=>{let r=Math.abs(t.x),i=t.z>0?tt(-t.y,.16,.2)*tt(.66-r,0,.05):tt(-t.y,.7,.75),a=t.z>0&&t.y>-.2&&t.y<.5&&r<.085*(1-(t.y+.2)*1.4)?1:0;return qe(e.fur,e.face,Math.max(i,a))},bear:(e,t)=>qe(e.fur,e.face,kt(t,0,-.3,1,.9,.93)),rabbit:(e,t)=>qe(qe(e.fur,e.face,tt(-t.y,.1,.4)),"#ffc9c8",kt(t,Math.sign(t.x||1)*.72,-.24,.8,.93,1)*.75),deer:(e,t)=>{let r=Math.sign(t.x||1),i=Math.max(kt(t,0,-.5,1,.93,.95),tt(-t.y,.5,.56));return[[.62,-.1,.78],[.72,-.17,.7],[.66,-.25,.75],[.78,-.05,.62]].some(n=>t.dot(dr(n[0]*r,n[1],n[2]).normalize())>.9984)?e.face:qe(e.fur,e.face,i)},squirrel:(e,t)=>{let r=Math.abs(t.x),i=Math.max(tt(-t.y,.2,.26)*tt(t.z,0,.3),kt(t,Math.sign(t.x||1)*.42,.06,.9,.955,.965));return qe(e.fur,e.face,i*(r<.06&&t.y>-.05?0:1))}},hs=e=>Math.sign(e||1),P0=(e,t)=>(r,i)=>{let a=Math.abs(i.x),n=i.z>0&&i.y<t&&a<e*(1-Math.max(0,i.y)*.75)?1:0;return qe(r.fur,r.face,Math.max(n,kt(i,0,-.42,1,.885,.9),tt(-i.y,.42,.47)))};Object.assign(au,{corgi:P0(.115,.95),spaniel:P0(.17,.98),retriever:P0(.075,.6),dachshund:(e,t)=>{let r=hs(t.x);return qe(e.fur,e.face,Math.max(kt(t,0,-.42,1,.9,.915)*(t.y>-.24&&Math.abs(t.x)<.13?0:1),tt(-t.y,.44,.49),kt(t,r*.32,.47,.82,.9925,.995)))},dalmatian:e=>e.fur,otter:(e,t)=>qe(e.fur,e.face,Math.max(kt(t,0,-.5,1,.84,.86),tt(-t.y,.34,.39)*tt(t.z,-.5,-.2))),beaver:(e,t)=>qe(e.fur,e.face,Math.max(kt(t,hs(t.x)*.34,-.44,.9,.9,.915),tt(-t.y,.42,.47)*tt(t.z,-.3,0))),owl:(e,t)=>{let r=hs(t.x),i=Math.max(kt(t,r*.36,.05,.86,.905,.92),kt(t,0,-.3,1,.9,.915));return i?qe(e.fur,e.face,i):Math.sin(t.y*34+Math.sin(Math.atan2(t.x,t.z)*13)*1.5)>.72?qe(e.fur,"#8a5a20",.4):e.fur},plain:(e,t)=>qe(e.fur,e.face,Math.max(tt(-t.y,.16,.24)*tt(t.z,.2,.4),kt(t,0,-.3,1,.93,.955))),calico:(e,t)=>t.x<-.12&&t.y>.22-Math.max(0,t.z)*.05?e.dab[0]:t.x>.1&&t.y>-.05+(t.z>.6?.03:-.15)?e.dab[1]:t.z<-.45&&t.y>-.1?e.dab[t.x<.2?0:1]:e.face,siamese:(e,t)=>{let r=Math.max(kt(t,0,-.12,1,.8,.985),kt(t,hs(t.x)*.36,.1,.92,.9,1)*.8);return qe(e.fur,e.face,r)},tabby:(e,t)=>{let r=Math.abs(t.x),i=Math.max(tt(-t.y,.16,.24)*tt(t.z,.2,.4),kt(t,0,-.3,1,.93,.955)),a=t.y>.34&&t.z>-.4&&Math.cos(r*24)>.45&&r<.6,n=t.z<.66&&t.y<.36&&t.y>-.55&&r>.55&&Math.sin(t.y*19+.6)>.45;return a||n||t.z<-.3&&Math.sin(t.y*15)>.5?e.mark:qe(e.fur,e.face,i)}});function Av(e,t){let r=Ai(56),i=Ai(38),a=[],n=[],s=dr(0,0,0);for(let o=0;o<=i;o++)for(let l=0;l<r;l++){let c=l/r*it,h=o/i*Math.PI-Math.PI/2;s.set(Math.sin(c)*Math.cos(h),Math.sin(h),Math.cos(c)*Math.cos(h));let d=iu(t,s);a.push(s.x*d,s.y*d,s.z*d);let u=Ur(au[e.coatOf||e.kind](e,s));n.push(u.r,u.g,u.b)}return Ri(a,n,D0(r,i+1))}function Ft(e,t,r,i,a,n,s,o){let l=Ai(26,18),c=3,h=[],d=[],u=[],f=[],m=(v,g,p)=>{let{p:b,d:M}=Qa(e,v,g,s);h.push(b.x,b.y,b.z),u.push(M.x,M.y,M.z);let y=Ur(typeof n=="string"?n:n(p));d.push(y.r,y.g,y.b)};m(t,r,0);for(let v=1;v<=c;v++)for(let g=0;g<l;g++){let p=g/l*it,b=Math.cos(p)*v/c,M=Math.sin(p)*v/c;o!==void 0&&(M=o>0?Math.max(M,o-1):Math.min(M,o+1)),m(t+b*i,r+M*a,M)}for(let v=0;v<l;v++)f.push(0,1+v,1+(v+1)%l);for(let v=0;v<c-1;v++)for(let g=0;g<l;g++){let p=1+v*l+g,b=1+v*l+(g+1)%l;f.push(p,p+l,b,b,p+l,b+l)}return Ri(h,d,f,u)}function er(e,t,r,i){let a=pa(t,6),n=[],s=[],o=[],l=[],c=Ur(r);return a.forEach(([h,d,u],f)=>{let m=a[Math.max(0,f-1)],v=a[Math.min(a.length-1,f+1)],g=Math.hypot(v[0]-m[0],v[1]-m[1])||1,p=-(v[1]-m[1])/g,b=(v[0]-m[0])/g;for(let M of[1,-1]){let{p:y,d:R}=Qa(e,h+p*u*M*.5,d+b*u*M*.5,i);n.push(y.x,y.y,y.z),o.push(R.x,R.y,R.z),s.push(c.r,c.g,c.b)}if(f){let M=f*2;l.push(M-2,M-1,M,M,M-1,M+1,M-2,M,M-1,M,M+1,M-1)}}),Ri(n,s,l,o)}function Rv(e,t){let[r,i]=t.eye,a=t.mouth,n=E=>[1,-1].flatMap(E),s=.118,o=.152,l=e.kind==="tux"?"#0e0b12":wv,c={},h=e.brow?e.brow:e.kind==="tux"?"#77738a":e.kind==="rabbit"?"#c9b3b5":e.hair||qe(e.fur,"#2a1008",.62),d=(E,_=1)=>er(t,[[E*(r-s*1),i+o*.42,.012],[E*(r-s*.55),i+o*.92,.034*_],[E*(r+s*.1),i+o*1.08,.042*_],[E*(r+s*.72),i+o*.8,.044*_],[E*(r+s*1.08),i+o*.3,.016]],l,.03),u=E=>e.girl?[er(t,[[E*(r+s*.8),i+o*.72,.034],[E*(r+s*1.42),i+o*.98,.006]],l,.031),er(t,[[E*(r+s*.95),i+o*.48,.028],[E*(r+s*1.5),i+o*.6,.005]],l,.031)]:[],f=E=>E>0&&e.eyeL||e.eye,m=(E,_,S)=>[Ft(t,E*r,i-.002,s+.007,o+.006,qe(l,e.fur,.35),.006),Ft(t,E*r,i-.006,s,o,"#fffdf8",.011),Ft(t,E*(r-.012),i-.012,.1*_,.137*_,f(E)[0],.016),Ft(t,E*(r-.012),i-.018,.088*_,.121*_,P=>qe(f(E)[1],f(E)[0],.5+P*.75),.02),Ft(t,E*(r-.012),i-.008,.05*S,.072*S,"#120a0d",.024),Ft(t,E*(r-.012)+.03,i+.047,.031,.036,"#ffffff",.029),Ft(t,E*(r-.012)-.032,i-.062,.015,.017,"#ffffff",.029),d(E),...u(E)];c.eyes={open:n(E=>m(E,1,1)),wide:n(E=>[Ft(t,E*r,i+.004,s+.032,o+.034,l,.005),Ft(t,E*r,i+.004,s+.02,o+.022,"#fffdf8",.0085),...m(E,.7,.62).slice(2,7)]),shut:n(E=>[er(t,[[E*(r-s),i+0,.012],[E*(r-s*.4),i-.045,.03],[E*(r+s*.4),i-.045,.034],[E*(r+s*1.1),i+.012,.014]],l,.012),...e.girl?[er(t,[[E*(r+s*.8),i-.02,.024],[E*(r+s*1.4),i-.05,.005]],l,.013)]:[]]),joy:n(E=>[er(t,[[E*(r-s*1.05),i-.045,.014],[E*(r-s*.5),i+.05,.04],[E*r,i+.078,.046],[E*(r+s*.5),i+.05,.04],[E*(r+s*1.05),i-.045,.014]],l,.012)]),half:n(E=>[...m(E,1,1).slice(0,7),Ft(t,E*r,i+.004,s+.02,o+.022,e.kind==="deer"||e.kind==="fox"||e.kind==="squirrel"||t.warm?qe(e.kind==="owl"?e.face:e.fur,"#7a3010",.18):qe(e.fur,"#806070",.16),.033,1.02),er(t,[[E*(r-s*1.05),i+.022,.012],[E*r,i+.004,.03],[E*(r+s*1.12),i-.036,.014]],l,.036)])};let v=(E,_,S,P=.036)=>n(L=>[er(t,[[L*(r-.1),i+.235+E+S,P*.7],[L*r,i+.262+(E+_)*.5+S,P],[L*(r+.115),i+.222+_+S,P*.35]],h,.012)]);c.brows={calm:v(0,0,0),up:v(.01,.01,.045),sad:v(.07,-.055,.01),cross:v(-.085,.03,-.005,.05)};let g="#8e2b35",p="#ee7f7c",b=e.kind==="tux"||e.kind==="bear"?"#3b2020":"#6b2f28",M=t.split||(e.kind==="fox"||e.kind==="bear"||e.kind==="deer"?.8:1),y=E=>er(t,[[-E,a+.05,.007],[-E*.55,a+.012,.02],[0,a+.034,.018],[E*.55,a+.012,.02],[E,a+.05,.007]],b,.018),R=(E,_)=>[Ft(t,0,a+.02,E+.012,_+.012,b,.008,-.86),Ft(t,0,a+.018,E,_,g,.012,-.86),Ft(t,0,a+.02-_*.62,E*.62,_*.34,p,.016)];return c.mouths={smile:[...R(.088*M,.082),y(.135*M)],laugh:[...R(.125*M,.135),y(.165*M)],oh:[Ft(t,0,a-.03,.058,.076,b,.008),Ft(t,0,a-.03,.046,.063,g,.013),y(.08)],wavy:[er(t,[[-.125,a-.02,.014],[-.085,a+.014,.026],[-.04,a-.028,.026],[0,a+.014,.026],[.04,a-.028,.026],[.085,a+.014,.026],[.125,a-.02,.014]],b,.02)],frown:[er(t,[[-.1,a-.055,.012],[-.05,a-.012,.03],[0,a+.002,.032],[.05,a-.012,.03],[.1,a-.055,.012]],b,.02)],flat:[er(t,[[-.07,a-.012,.012],[0,a-.002,.026],[.07,a-.012,.012]],b,.02),Ft(t,.02,a-.03,.02,.024,g,.021)]},c}var N0=null;function Cv(){if(N0)return N0;let e=new Xa(new Uint8Array([96,138,196,222,228].flatMap(i=>[i,i,i,255])),5,1);e.minFilter=e.magFilter=Gt,e.needsUpdate=!0;let t=new p0({vertexColors:!0,gradientMap:e});t.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`float rim = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0), 3.2); outgoingLight += diffuseColor.rgb * rim * 0.4 + vec3(0.03, 0.026, 0.022) * rim;
#include <opaque_fragment>`)};let r=new Qn({vertexColors:!0,side:Lt});return r.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.017;").replace("#include <fog_vertex>",`#include <fog_vertex>
vColor.rgb *= vec3(0.3, 0.2, 0.24);`)},N0={skin:t,edge:r}}var Pv=e=>(e.index||e.setIndex([...Array(e.attributes.position.count).keys()]),e.deleteAttribute("uv"),e);function Ct(e,t=!0){let{skin:r,edge:i}=Cv(),a=Si(e.map(Pv)),n=new Yt,s=new Dt(a,r);return s.castShadow=t,s.receiveShadow=!1,n.add(s),t&&n.add(new Dt(a,i)),n}var rr=e=>{let t=[...e.flat,...e.soft,...e.glow,...e.lit];return e.flat=[],e.soft=[],e.glow=[],e.lit=[],t},ur=(e,t,r,i,a=0,n=0,s=0,o=1)=>e.applyMatrix4(new Ye().compose(dr(t,r,i),new Wt().setFromEuler(new Vt(a,n,s)),typeof o=="number"?dr(o,o,o):dr(...o))),Nv={jacket:e=>[[.77,.42*e,.37*e],[.8,.435*e,.38*e],[.95,.42*e,.355*e],[1.14,.4*e,.33*e],[1.3,.365*e,.295*e],[1.41,.26*e,.23*e],[1.48,.17,.16]],long:e=>[[.38,.6,.54],[.41,.61,.55],[.62,.49,.44],[.9,.345,.29],[1.02,.345,.285],[1.2,.375,.3],[1.33,.325,.265],[1.42,.22,.2],[1.48,.15,.14]],skirt:e=>[[.49,.6,.55],[.52,.61,.56],[.73,.5,.45],[.95,.35,.295],[1.05,.35,.29],[1.22,.365,.285],[1.36,.28,.235],[1.47,.15,.14]],cardigan:e=>[[.48,.58,.53],[.51,.59,.54],[.7,.5,.455],[.79,.45,.41],[.82,.48,.435],[.98,.44,.385],[1.2,.395,.315],[1.35,.3,.25],[1.47,.155,.145]],overall:e=>[[.7,.4*e,.345*e],[.74,.41*e,.355*e],[.96,.4*e,.345*e],[1.14,.39*e,.32*e],[1.3,.365*e,.295*e],[1.41,.26*e,.23*e],[1.48,.17,.16]]};function Iv(e,t,r,i,a){let n=pa(i,8),s=h=>{let d=0;for(;d<n.length-2&&n[d+1][0]<h;)d++;let u=n[d],f=n[d+1],m=fa((h-u[0])/Math.max(1e-4,f[0]-u[0]));return[ut(u[1],f[1],m),ut(u[2],f[2],m)]},o=(h,d,u=0)=>{let[f,m]=s(d);return[Math.sin(h)*(f+u),d,Math.cos(h)*(m+u)]},l=(h,d)=>typeof h=="function"?h(d):h,c={c:e,w:t,k:r,on:o};return c.panel=(h,d,u,f,m,v=.012,g=12,p=10)=>{g=Ai(g,3),p=Ai(p,3);let b=[],M=[],y=[];for(let R=0;R<=p;R++)for(let E=0;E<=g;E++){let _=typeof u=="function"?0:ut(u,l(f,0),R/p),S=ut(l(h,_),l(d,_),E/g),P=ut(l(u,S),l(f,S),R/p);b.push(...o(S,P,v));let L=Ur(typeof m=="function"?m(S,P):m);if(M.push(L.r,L.g,L.b),E&&R){let I=R*(g+1)+E,V=I-1,K=I-g-1,D=K-1;y.push(D,K,I,D,I,V)}}a.push(Ri(b,M,y))},c.ribbon=(h,d,u,f=.014)=>{let m=pa(h,6),v=[],g=[],p=[],b=Ur(u);m.forEach(([M,y],R)=>{let E=m[Math.max(0,R-1)],_=m[Math.min(m.length-1,R+1)],S=s(y)[0],P=(_[0]-E[0])*S,L=_[1]-E[1],I=Math.hypot(P,L)||1;for(let V of[1,-1])v.push(...o(M-L/I*V*d*.5/S,y+P/I*V*d*.5,f)),g.push(b.r,b.g,b.b);if(R){let V=R*2;p.push(V-2,V-1,V+1,V-2,V+1,V)}}),a.push(Ri(v,g,p))},c.edge=(h,d,u)=>a.push(Re(h.map(([f,m])=>[...o(f,m,.01),d]),()=>u,{n:6,sub:4})),c.belt=(h,d,u,f=0,m=.018)=>{let v=[],g=f,p=it-f;c.panel(g,p,h-d/2,h+d/2,u,m,40,3)},c.open=h=>.34+tt(h,1.1,1.42)*.12,c.vee=(h,d,u)=>.02+tt(h,d-.05,1.44)*u,c.buttons=(h,d)=>{for(let[u,f]of h)r.orb(d,o(u,f,.02),[.036,.036,.02],[0,u,0])},c.pockets=(h,d,u)=>{for(let f of[1,-1])r.add(new xr(1,1,1),e.dark,o(h*f,d,.004),[u*t,.03,.045],[0,h*f,.05*f],"soft")},c.buckle=h=>{let d=[];for(let u=0;u<=12;u++){let f=u/12*it+.785,m=1/Math.max(Math.abs(Math.cos(f)),Math.abs(Math.sin(f)));d.push([Math.cos(f)*m*.05,h+Math.sin(f)*m*.045,s(h)[1]+.036,.0115])}a.push(Re(d,()=>ht,{n:6,sub:2}))},c.lapels=(h,d,u=1)=>{for(let f of[1,-1]){let m=g=>f*(.02+tt(g,u-.03,1.42)*.3),v=g=>f*(.03+tt(g,u-.02,u+.2)*.36+tt(g,u+.2,1.42)*.22);f>0?c.panel(m,v,u,1.4,h,.03,5,9):c.panel(v,m,u,1.4,h,.03,5,9),c.edge([[f*.03,u],[v(u+.12),u+.12],[v(u+.2),u+.2],[v(1.4),1.4]],.013,d)}},c.bow=(h,d,u,f=0)=>{let m=o(f,d,.04),v=[Math.cos(f),-Math.sin(f)];for(let g of[1,-1])r.orb(h,[m[0]+v[0]*g*u,m[1]+u*.2,m[2]+v[1]*g*u],[u,u*.62,u*.4],[0,f,g*.3]),a.push(Re([[m[0],m[1],m[2],u*.25],[m[0]+v[0]*g*u*.5,m[1]-u*1.1,m[2]+v[1]*g*u*.5+.02,u*.42],[m[0]+v[0]*g*u*.8,m[1]-u*2.3,m[2]+v[1]*g*u*.8+.03,u*.34]],()=>h,{n:7,sub:3,flat:.35}));r.orb(qe(h,"#ffffff",.15),[m[0],m[1],m[2]+u*.2],u*.36)},c.bowBack=(h,d)=>c.bow(h,d,.11,Math.PI),c.roll=(h,d,u,f)=>{let m=[];for(let v=0;v<=14;v++){let g=v/14*it;m.push([Math.sin(g)*u,d,Math.cos(g)*u*.95+.01,f])}a.push(Re(m,()=>h,{n:9,sub:3}))},c.collar=(h,d,u,f,m=.4)=>{let v=[];for(let g=0;g<=14;g++){let p=m+g/14*(it-m*2),b=Math.sin(g/14*Math.PI);v.push([Math.sin(p)*u*(t>1.15?1.12:1),d-(1-b)*.05,Math.cos(p)*u*.95+.02,f*(.55+.45*Math.min(1,b*3))])}a.push(Re(v,()=>h,{n:9,sub:3,flat:1}))},c.fold=(h,d)=>{c.collar(h,1.43,.27,.075,d)},c.fleece=(h,d)=>{for(let u=0;u<15;u++){let f=d+u/14*(it-d*2),m=1.4-Math.cos(f)*.05;r.orb(h,[Math.sin(f)*.32*t,m,Math.cos(f)*.27*t+.01],[.105,.085,.1],void 0,"soft",10)}for(let u of[1,-1])for(let f=0;f<3;f++)r.orb(h,o(u*(d-.02-f*.05),1.3-f*.09,.02),[.085-f*.012,.07,.06],void 0,"soft",10)},c.trimRing=(h,d,u)=>{for(let f=0;f<22;f++){let m=u+f/21*(it-u*2);r.orb(h,o(m,d,.014),[.08,.066,.066],void 0,"soft",10)}},c.lace=h=>{for(let d=0;d<14;d++){let u=d/14*it;r.orb(h,[Math.sin(u)*.23,1.42,Math.cos(u)*.2+.01],[.075,.04,.066],void 0,"soft",8),r.orb(qe(h,"#e8c9b0",.25),[Math.sin(u)*.285,1.395,Math.cos(u)*.25+.01],.03,void 0,"soft",7)}},c.cape=(h,d,u,f=9)=>a.push(mt(h,(m,v)=>d(v,m),{n:44,fold:u,folds:f})),c.hood=(h,d)=>{let u=[];for(let f=0;f<=12;f++){let m=.55+f/12*(it-1.1),v=Math.sin(f/12*Math.PI);u.push([Math.sin(m)*(.27+v*.05),1.42+v*.03,Math.cos(m)*(.25+v*.07)-v*.03,.06+v*.075])}a.push(Re(u,()=>h,{n:11,sub:3})),a.push(Re([[0,1.36,-.34,.16],[0,1.24,-.42,.17],[0,1.1,-.4,.1],[0,1.02,-.36,.01]],f=>f>.9?d:h,{n:12,flat:.55}))},c.star=(h,d,u,f)=>{let[,m]=s(d),v=[[1.08,.505,.425],[1.2,.46,.38],[1.31,.38,.31]],g=.52,p=.44;for(let[M,y,R]of v)d>=M-.06&&(g=y,p=R);let b=[Math.sin(h)*(g+.045),d,Math.cos(h)*(p+.045)];for(let M of[0,.785,1.571,2.356])r.orb(u,b,[f*(M===0||M===1.571?1:.6),f*.2,.012],[0,h,M],"lit",6)},c.flower=(h,d,u,f)=>{let m=o(h,d,.018);for(let v=0;v<5;v++){let g=v*1.257,p=Math.cos(g)*f*1.35,b=Math.sin(g)*f*1.35;r.orb(u,[m[0]+p*Math.cos(h),m[1]+b,m[2]-p*Math.sin(h)],[f,f,f*.6],void 0,"soft",7)}r.orb(ht,[m[0]*1.015,m[1],m[2]*1.015],f*.62,void 0,"soft",7)},c.phones=(h,d)=>{let u=[];for(let f=0;f<=12;f++){let m=.5+f/12*(it-1);u.push([Math.sin(m)*.3,1.47-Math.cos(m)*.05,Math.cos(m)*.28+.02,.034])}a.push(Re(u,()=>d,{n:7,sub:3}));for(let f of[1,-1])r.cyl(h,[f*.16,1.4,.27],.105,.09,18,.92,[Math.PI/2,0,-f*.5]),r.cyl(d,[f*.2,1.4,.35],.066,.02,14,1,[Math.PI/2,0,-f*.5],"soft")},c}function Lv(e,t,r){let i=e.shoe||"boot",a=i==="mary",n=e.flare?1.45:1,s=[],o=e.leg?(c,h,d)=>e.leg(c,h,d):()=>e.pants;s.push(mt([[a?-.57:-.44,(a?.085:.105)*t*n,(a?.09:.115)*t*n],[-.3,.12*t*n,.125*t*n],[-.1,.145*t,.15*t],[.05,.15*t,.15*t]],a&&!e.flare?(c,h,d)=>d<-.4?e.sock:e.pants:o,{n:e.leg?28:14,sub:e.leg?6:3}));let l=qe(e.boots,"#1a0c08",.6);if(i==="boot"){s.push(mt([[-.66,.135,.22,.075],[-.63,.15,.24,.078],[-.55,.148,.225,.065],[-.48,.125,.15,.012],[-.38,.125,.135,0],[-.33,.118,.125,0]],(c,h,d)=>d<-.605?l:e.boots,{n:20,sub:4}));for(let c=0;c<3;c++)r.orb("#f2cf8f",[0,-.44-c*.05,.14+c*.045],[.05,.01,.012],void 0,"soft",8)}if(i==="sneaker"){s.push(mt([[-.66,.135,.225,.075],[-.63,.15,.245,.078],[-.585,.15,.24,.076],[-.55,.14,.215,.064],[-.48,.12,.145,.012],[-.4,.12,.13,0]],(c,h,d)=>d<-.58?"#fffaf0":e.boots,{n:20,sub:5})),r.orb("#fffaf0",[0,-.585,.24],[.1,.05,.08],void 0,"soft",12);for(let c=0;c<3;c++)r.orb("#fffaf0",[0,-.465-c*.034,.145+c*.042],[.058,.011,.014],void 0,"soft",8)}if(i==="skate"){s.push(mt([[-.56,.11,.2,.05],[-.53,.13,.225,.06],[-.48,.13,.215,.055],[-.42,.115,.145,.01],[-.32,.118,.13,0],[-.27,.112,.122,0]],(c,h,d)=>d<-.525?"#b9bec9":d>-.4&&d<-.36?"#ee5f4c":e.boots,{n:20,sub:5}));for(let c of[1,-1])for(let h of[-.09,.19])r.add(new oi(1,1,1,14),"#ee5f4c",[c*.085,-.592,h],[.068,.075,.068],[0,0,Math.PI/2],"soft");for(let c of[1,-1])for(let h of[-.09,.19])r.orb("#fff3df",[c*.126,-.592,h],.024,void 0,"soft",8);for(let c=0;c<3;c++)r.orb("#ee5f4c",[0,-.41-c*.034,.145+c*.04],[.055,.012,.014],void 0,"soft",8);r.orb("#fff3df",[0,-.16,.135*t],[.09,.085,.045]),r.orb("#ee5f4c",[0,-.16,.128*t],[.115,.05,.04])}if(i==="clog"&&s.push(mt([[-.66,.15,.24,.07],[-.62,.165,.265,.08],[-.54,.158,.25,.08],[-.48,.12,.17,.06],[-.46,.09,.12,.04]],(c,h,d)=>d<-.625?"#b87a30":e.boots,{n:20,sub:4}),Re([[0,-.585,.2,.1],[0,-.57,.31,.075],[0,-.52,.38,.036],[0,-.48,.395,.004]],()=>e.boots,{n:12,sub:4})),i==="mary"&&(s.push(mt([[-.66,.125,.205,.07],[-.63,.138,.225,.074],[-.575,.134,.21,.066],[-.535,.112,.15,.036],[-.52,.09,.11,.02]],(c,h,d)=>d<-.62?l:e.boots,{n:20,sub:4})),e.flare?r.orb(ht,[0,-.545,.2],[.05,.016,.02],void 0,"soft",8):(s.push(Re([[-.1,-.52,.02,.018],[-.06,-.475,.1,.02],[.06,-.475,.1,.02],[.1,-.52,.02,.018]],()=>e.boots,{n:6,sub:3})),r.orb(ht,[.075,-.48,.09],.02,void 0,"soft",8))),e.sock==="fluff")for(let c=0;c<9;c++){let h=c/9*it;r.orb(qr,[Math.sin(h)*.118,-.33,Math.cos(h)*.124],[.064,.056,.064],void 0,"soft",8)}else!a&&i!=="skate"&&e.sock!==e.boots&&s.push(mt([[-.39,.13*t,.14*t],[-.35,.148*t,.158*t],[-.29,.146*t,.156*t],[-.26,.13*t,.14*t]],()=>e.sock,{n:14,sub:3}));return i==="skate"&&s.push(mt([[-.31,.12,.13],[-.28,.14,.15],[-.235,.138,.148],[-.215,.125,.135]],()=>"#aeb9d2",{n:14,sub:3})),s}function Dv(e,t,r,i,a,n){let s=e.arm||{},o=(f,m)=>typeof f=="function"?f:()=>f||m,l={n:s.n||16,sub:s.rows||4},c=s.cuff===void 0?e.dark:s.cuff,h=o(s.low,e.coat),d=[],u=e.wide>1.15?.94:1;if(a.position.set(.345*t*i,1.3,0),n.position.y=-.29,a.add(Ct([mt([[-.33,.05,.05],[-.29,.118*t,.122*t],[-.14,.125*t,.13*t],[0,.13*t,.135*t],[.09,.09*t,.1*t],[.12,.01,.01]],o(s.up,e.coat),l)])),d.push(mt([[-.27,.12*t*u,.125*t*u],[-.25,.142*t*u,.146*t*u],[-.12,.13*t,.134*t],[0,.118*t,.122*t],[.06,.05,.05]],(f,m,v)=>c&&c!=="fluff"&&v<-.2?c:h(f,m,v),l)),c==="fluff")for(let f=0;f<9;f++){let m=f/9*it;r.orb(qr,[Math.sin(m)*.115,-.25,Math.cos(m)*.115],.062,void 0,"soft",8)}if(d.push(Re([[0,-.24,0,.07],[0,-.32,.01,.112*t*u],[0,-.42,.02,.108*t*u],[0,-.475,.02,.06],[0,-.49,.02,.001]],()=>e.paw,{n:14}),Re([[-.05*i,-.3,.05,.045],[-.105*i,-.36,.09,.05],[-.115*i,-.42,.1,.001]],()=>e.paw,{n:9,sub:3})),e.wings)for(let f=0;f<2;f++)for(let m=0;m<5;m++){let v=.03-m*.085,g=i*(.05+f*.045),p=1-Math.abs(m-1.5)*.09-f*.12;d.push(Re([[g,v,-.05,.05],[g+i*.03,v-.03,-.05-.14*p,.066],[g+i*.045,v-.05,-.05-.28*p,.056],[g+i*.05,v-.05,-.05-.4*p,.004]],b=>qe(e.wings,(m+f)%2?"#a86a28":"#f0bc68",.25+b*.3),{n:7,sub:3,flat:.5}))}n.add(Ct([...d,...rr(r)]))}var fs={calico:e=>[Re([[0,0,0,.075],[.06,-.12,-.24,.08],[.16,.02,-.46,.08],[.2,.3,-.52,.078],[.12,.54,-.46,.066],[.02,.62,-.42,.01]],t=>t>.82?e.fur:t>.66?e.dab[0]:t>.44?e.fur:t>.24?e.dab[1]:e.fur,{n:12})],ringed:e=>[Re([[0,0,0,.085],[.08,-.12,-.24,.1],[.2,.02,-.46,.105],[.24,.3,-.52,.11],[.16,.54,-.46,.1],[.04,.64,-.42,.012]],t=>Math.sin(t*38)>.1?e.mark:e.fur,{n:14,sub:7})],plume:e=>[Re([[0,-.02,.04,.1],[-.1,-.14,-.24,.2],[-.32,.06,-.5,.27],[-.48,.46,-.58,.28],[-.5,.84,-.5,.24],[-.42,1.06,-.38,.13],[-.36,1.12,-.3,.01]],t=>Math.sin(t*42)>.05||t>.9?e.mark:"#d6d4dc",{n:18,sub:8,flat:.8})],leopard:e=>[Re([[0,0,0,.09],[.06,-.2,-.22,.13],[.18,-.2,-.5,.15],[.28,.06,-.64,.155],[.26,.34,-.58,.14],[.14,.46,-.48,.015]],(t,r)=>t>.9||Math.sin(t*36)>.25&&Math.sin(r*3+Math.floor(t*5.7)*1.7)>-.35?"#4c4a60":e.fur,{n:18,sub:8})],otter:e=>[Re([[0,.02,.06,.16],[0,-.12,-.18,.165],[.03,-.3,-.42,.13],[.08,-.42,-.66,.08],[.12,-.44,-.86,.006]],()=>e.fur,{n:14})],paddle:(e,t)=>{let r=[mt([[-.5,.02,.02],[-.42,.2,.05],[-.2,.29,.06],[.08,.26,.06],[.28,.13,.055],[.38,.07,.05]],(a,n,s)=>"#6b4030",{n:20})],i=(a,n,s,o)=>r.push(Re([[a,n,-.058,.011],[(a+s)/2,(n+o)/2,-.07,.013],[s,o,-.058,.011]],()=>"#472820",{n:5,sub:3}));for(let a of[-.3,-.14,.02,.18])i(-.2,a-.06,.2,a+.06),i(-.2,a+.06,.2,a-.06);return r.map(a=>ur(a,.12,-.02,-.34,-.42,.25,-.35))},spots:e=>[Re([[0,0,0,.07],[.05,-.08,-.24,.07],[.12,.1,-.46,.064],[.12,.36,-.52,.05],[.04,.54,-.44,.006]],(t,r)=>Math.sin(t*30)>.35&&Math.sin(r*2+t*20)>-.2?"#332e35":e.fur,{n:14,sub:7})],whip:e=>[Re([[0,0,0,.08],[.05,-.06,-.26,.085],[.12,.12,-.5,.11],[.12,.36,-.56,.1],[.05,.52,-.46,.006]],t=>qe(e.fur,"#a4602e",t*.8),{n:12,flat:.8})],brush:e=>[Re([[0,0,.02,.08],[.04,-.02,-.24,.13],[.1,.16,-.5,.2],[.12,.44,-.6,.2],[.06,.68,-.5,.11],[0,.78,-.42,.006]],(t,r)=>t>.7||Math.sin(r)<-.4?e.tailE:e.fur,{n:16,flat:.75})],owl:e=>[-.12,0,.12].map((t,r)=>Re([[t*.5,0,0,.08],[t,-.14,-.18,.1],[t*1.4,-.3,-.32,.09],[t*1.6,-.4,-.38,.005]],i=>Math.sin(i*16)>.3?"#a86a28":e.fur,{n:9,flat:.4}))};fs.curl=e=>[Re([[0,-.05,.05,.1],[-.04,-.08,-.26,.22],[-.14,.18,-.52,.3],[-.24,.58,-.6,.31],[-.3,.98,-.64,.29],[-.34,1.3,-.8,.24],[-.36,1.34,-1.04,.19],[-.37,1.14,-1.14,.14],[-.37,.98,-1.04,.07],[-.37,.98,-.95,.005]],(t,r)=>Math.sin(r)<-.5||t>.86?e.tailE:e.fur,{n:18,sub:6,flat:.86})];fs.corgi=(e,t)=>{for(let r=0;r<6;r++){let i=r*1.05;t.orb(r%2?e.face:e.fur,[Math.sin(i)*.07,.02+Math.cos(i)*.07,-.14],.1,void 0,"soft",10)}return t.orb(e.face,[0,.04,-.22],[.1,.12,.1]),[]};var eu={corgi:[.36,.36,-.05,.54,.24,-.3],otter:[.55,.2,-.04,0,.12,-.7],beaver:[.5,.3,-.06,0,.14,-.6],round:[.42,.37,-.06,0,.18,-.42],tuft:[.37,.36,-.05,.38,.18,-.34],owl:[.42,.36,-.02,.34,.13,-.72],wavy:[.5,.26,-.02,0,0,-.06],long:[.46,.28,-.06,0,0,-.04],flap:[.44,.38,-.02,0,0,-.1]},Uv=(e,t,r,i,a)=>{let n=[-.12,.25,.6,.88,1],s=[0,.01,0,-.03,-.05],o=[1,.86,.52,.2,.02];return[Re(n.map((l,c)=>[0,e*l,s[c],t*o[c]]),l=>a&&l>.72?a:r,{n:14,flat:.42}),Re(n.map((l,c)=>[0,e*l*.9+.01,s[c]+t*.26*(1-c*.14),t*o[c]*.62]),()=>i,{n:12,flat:.3})]},I0=(e,t,r,i,a)=>(r.orb(e.fur,[0,.07,0],[a,a,a*.6]),r.orb(e.ear,[0,.07,a*.4],[a*.62,a*.62,a*.32]),[]),Ov={otter:I0,beaver:I0,round:I0,corgi:(e,t,r,i,a)=>{let n=[.86,1,.84,.42,.03],s=[-.12,.25,.6,.88,1],o=[0,.02,.01,-.02,-.05];return[Re(s.map((l,c)=>[0,i*l,o[c],a*n[c]]),()=>e.fur,{n:16,flat:.4}),Re(s.map((l,c)=>[0,i*l*.9+.01,o[c]+a*.24,a*n[c]*.66]),()=>e.ear,{n:12,flat:.3})]},tuft:(e,t,r,i,a)=>[...Uv(i,a,e.fur,e.ear,e.tufts),...[-.05,0,.05].map(n=>Re([[n*.5,i*.8,-.03,.036],[n*1.1,i+.03,-.05,.024],[n*1.9,i+.13-Math.abs(n),-.07,.003]],()=>e.tufts,{n:6,sub:3}))],owl:(e,t,r,i,a)=>[[0,i,0],[.09,i*.82,.03],[-.08,i*.7,.02]].map(([n,s,o],l)=>Re([[n*.3,-.08,o,a*.8],[n*.8,s*.4,o,a*.75],[n*1.4,s*.8,o-.02,a*.36],[n*1.8,s*1.1,o-.04,.004]],c=>qe(e.fur,l?"#f2c274":"#a86a28",c*.6),{n:9,flat:.5})),wavy:(e,t)=>[[0,0,.17,1],[.03,-.09,.15,.9],[-.03,.11,.14,.94],[.08,.02,.13,.8]].map(([r,i,a,n],s)=>Re([[t*(-.06+r*.3),.08,i*.5,a*.6],[t*(.1+r),-.06,i,a],[t*(.15+r),-.26*n,i+.03,a*.92],[t*(.09+r),-.46*n,i+.05,a*.96],[t*(.17+r),-.66*n,i+.06,a*.66],[t*(.23+r),-.76*n,i+.08,.006]],o=>qe(e.earC,s%2?"#f0b070":"#7a3410",.1+o*.16),{n:10,sub:5,flat:.62})),long:(e,t)=>[[0,0,.17,1.06],[.02,-.12,.17,1.2],[-.03,.12,.13,.92],[.06,-.02,.13,1.14]].map(([r,i,a,n],s)=>Re([[t*(-.08+r*.3),.12,i*.4,a*.6],[t*(.08+r),-.04,i,a*.95],[t*(.14+r),-.32*n,i+.02,a],[t*(.1+r),-.58*n,i+.05,a*.96],[t*(.18+r),-.8*n,i+.07,a*.6],[t*(.24+r),-.9*n,i+.1,.006]],o=>qe(e.earC,s%2?"#a0643a":"#3a1a10",.12+o*.2),{n:10,sub:5,flat:.6})),flap:(e,t,r)=>{let i=t<0,a=i?e.ear:e.fur;if(!i)for(let[n,s,o]of[[.13,-.02,.036],[.22,-.14,.04],[.14,-.25,.034],[.23,-.36,.036],[.14,-.45,.026],[.06,.03,.026]])r.orb("#332e35",[n,s,.136-Math.abs(n-.18)*.3],[o,o*1.15,.018],void 0,"soft",9);return[Re([[t*-.06,.04,0,.1],[t*.08,.06,.03,.16],[t*.18,-.08,.05,.18],[t*.19,-.32,.06,.17],[t*.14,-.52,.06,.1],[t*.1,-.6,.06,.006]],()=>a,{n:18,sub:5,flat:.42})]}},us=(e,t)=>(r,i=9)=>Re(r,a=>qe(e,t,a*.5),{n:i,sub:5,flat:.62}),Fv={long:e=>{let t=us(e.hair,"#e08a48"),r=[t([[-.04,.52,.24,.1],[.2,.47,.42,.12],[.46,.28,.36,.1],[.58,.02,.24,.07],[.52,-.2,.28,.01]]),t([[0,.52,.24,.09],[-.22,.45,.42,.11],[-.46,.24,.36,.09],[-.56,0,.26,.015]])];for(let i of[1,-1])r.push(t([[i*.4,.34,-.12,.15],[i*.62,.02,-.08,.16],[i*.6,-.32,-.02,.16],[i*.72,-.6,.04,.13],[i*.6,-.86,.12,.09],[i*.7,-.98,.16,.01]]),t([[i*.24,.36,-.34,.2],[i*.4,-.06,-.42,.22],[i*.34,-.44,-.44,.2],[i*.46,-.76,-.42,.15],[i*.36,-1.02,-.4,.01]]));return r.push(t([[0,.36,-.4,.24],[0,-.1,-.54,.26],[.03,-.5,-.52,.23],[-.04,-.88,-.52,.14],[.03,-1.08,-.48,.01]])),r},bob:e=>{let t=us(e.hair,"#5a5f96"),r=us(e.hair2,"#7be6e4"),i=[t([[-.16,.54,.12,.14],[.12,.54,.34,.15],[.4,.38,.4,.13],[.58,.12,.28,.09],[.62,-.12,.2,.012]]),t([[-.14,.54,.14,.12],[-.34,.42,.36,.12],[-.52,.16,.32,.1],[-.56,-.12,.28,.1],[-.46,-.34,.32,.01]]),r([[-.12,.555,.22,.06],[-.27,.46,.43,.075],[-.45,.2,.42,.075],[-.53,-.1,.36,.07],[-.45,-.32,.39,.008]])];for(let a of[1,-1])i.push(t([[a*.36,.38,-.1,.17],[a*.6,.06,-.08,.17],[a*.6,-.22,-.02,.15],[a*.5,-.42,.04,.012]]),t([[a*.18,.42,-.3,.22],[a*.36,0,-.46,.22],[a*.32,-.34,-.4,.17],[a*.24,-.52,-.32,.012]]));return i.push(t([[0,.44,-.34,.24],[0,0,-.54,.24],[0,-.36,-.46,.18],[0,-.54,-.38,.012]]),t([[-.2,.5,-.05,.2],[.1,.56,-.02,.2],[.36,.44,.04,.19],[.56,.16,.06,.16],[.6,-.14,.08,.02]]),t([[0,.52,-.05,.2],[-.32,.46,.04,.18],[-.54,.16,.08,.15],[-.58,-.14,.1,.02]])),i},pony:e=>{let t=us(e.hair,"#a4683c"),r=[t([[.02,.5,.2,.09],[.2,.45,.38,.09],[.42,.3,.34,.06],[.52,.14,.26,.008]],8),t([[-.02,.5,.2,.08],[-.2,.44,.36,.08],[-.4,.28,.32,.05],[-.48,.16,.26,.008]],8),t([[0,.5,.18,.16],[0,.55,-.08,.2],[0,.5,-.3,.17],[0,.46,-.42,.09]])];for(let[i,a,n]of[[0,0,1],[.16,.04,.88],[-.15,.03,.94],[.07,-.09,1.12],[-.07,-.1,1.05]])r.push(t([[i*.2,.5,-.44,.09],[i*.9,.66,-.66+a,.13],[i*1.5,.44,-.88+a,.15],[i*1.7,.02*n,-.9+a,.14],[i*2.3,-.36*n,-.8+a,.1],[i*2.9,-.58*n,-.72+a,.008]]));return r}},ds=(e,t,r,i,a,n,s,o=5)=>{for(let l=0;l<o;l++){let c=l/o*it;e.orb(n,[t+Math.cos(c)*a,r+Math.sin(c)*a,i],[a*.82,a*.82,a*.5],void 0,"soft",9)}e.orb(s,[t,r,i+a*.4],a*.55,void 0,"soft",9)},L0=(e,t,r,i,a,n,s)=>{e.orb(s,[t,r,i-a*.2],[a,a,a*.55]);for(let o=0;o<6;o++){let l=o*1.047;e.orb(o%2?n:qe(n,"#ffffff",.12),[t+Math.cos(l)*a*.62,r+Math.sin(l)*a*.62,i+a*.12],[a*.52,a*.52,a*.4],void 0,"soft",10)}for(let o=0;o<3;o++){let l=o*2.09+.5;e.orb(qe(n,s,.4),[t+Math.cos(l)*a*.22,r+Math.sin(l)*a*.22,i+a*.38],[a*.34,a*.34,a*.26],void 0,"soft",8)}for(let o of[1,-1])e.orb("#4f8a3f",[t+o*a*1.05,r-a*.62,i-a*.1],[a*.6,a*.28,a*.16],[0,0,o*-.6],"soft",8)},tu={band:(e,t,r,i)=>{let a=[];for(let n=0;n<=12;n++){let s=-1.62+n/12*3.24;a.push([Math.sin(s)*.62,.1+Math.cos(s)*.45,.12,.055])}i.push(Re(a,()=>e,{n:9,sub:3,flat:.8}));for(let n of[1,-1])r.orb(e,[-.44+n*.15,.5+n*.1,.2],[.17,.115,.07],[0,0,.6+n*.35]),i.push(Re([[-.44,.48,.2,.04],[-.54+n*.07,.3,.26,.075],[-.62+n*.1,.12,.24,.05]],()=>t,{n:7,sub:3,flat:.35}));r.orb(t,[-.44,.5,.24],.068)},beanie:(e,t,r,i)=>{let a=n=>Math.sin(n*22)>0?e:t;i.push(ur(mt([[0,.55,.51],[.13,.55,.505],[.25,.46,.43],[.34,.26,.24],[.37,.02,.02]],a,{n:88,sub:3}),0,.22,-.07,-.2)),i.push(ur(mt([[-.075,.575,.53],[-.05,.615,.57],[.06,.62,.575],[.1,.575,.53]],n=>qe(a(n),"#ffffff",.1),{n:88,sub:3}),0,.24,-.07,-.2))},straw:(e,t,r,i)=>{let a=(n,s,o)=>Math.sin(s*60)>.3?t:e;i.push(ur(mt([[0,.47,.45],[.14,.455,.435],[.24,.34,.32],[.285,.02,.02]],a,{n:40,sub:5}),-.03,.33,-.14,-.38,0,.12)),i.push(ur(mt([[-.03,.44,.42],[-.045,.72,.68],[-.03,.88,.84],[-.01,.89,.85],[.01,.72,.68],[.035,.45,.43]],(n,s)=>Math.sin(s*50)>.2?t:e,{n:44,sub:5}),-.03,.34,-.14,-.38,0,.12)),i.push(ur(mt([[.03,.482,.46],[.045,.487,.465],[.105,.482,.46],[.115,.47,.45]],()=>"#dd5f5c",{n:32,sub:3}),-.03,.33,-.14,-.38,0,.12)),L0(r,-.5,.52,.56,.15,"#ee7672","#c94a4c");for(let n of[0,1])i.push(Re([[-.54,.5,.36,.05],[-.7-n*.05,.28,.24,.08],[-.72-n*.12,.02,.2-n*.06,.065]],()=>n?"#c94f4e":"#dd5f5c",{n:7,sub:3,flat:.35}))},goggles:(e,t,r,i,a)=>{let n=[];for(let s=0;s<=14;s++){let o=s/14*it;n.push([Math.sin(o)*.585,.24+Math.cos(o)*.1,Math.cos(o)*.47-.02,.03])}i.push(Re(n,()=>"#3c4f63",{n:7,sub:3}));for(let s of[1,-1])r.orb(e,[s*.19,.4,.36],[.185,.125,.075],[-.62,s*.36,0]),r.orb(t,[s*.195,.418,.392],[.145,.092,.066],[-.62,s*.36,0]),r.orb("#c8ecff",[s*.16,.455,.43],[.045,.022,.02],[-.62,s*.36,.4],"lit",8);r.orb("#1fa3a3",[0,.41,.42],[.05,.035,.03])},rose:(e,t,r)=>L0(r,-.42,.32,.4,.125,e,t),jasmine:(e,t,r)=>{ds(r,-.43,.32,.36,.068,e,t),ds(r,-.52,.2,.26,.05,e,t);for(let i of[.5,2.4])r.orb("#6a9a4a",[-.47+Math.cos(i)*.14,.3+Math.sin(i)*.12,.3],[.08,.036,.022],[0,0,i],"soft",8)},kerchief:(e,t,r,i)=>{let a=[];for(let n=0;n<=12;n++){let s=-1.45+n/12*2.9;a.push([Math.sin(s)*.6,.12+Math.cos(s)*.44,-.02+Math.cos(s)*.08,.075])}i.push(Re(a,n=>Math.sin(n*58)>.86?t:e,{n:10,sub:6,flat:.75})),r.orb(e,[-.3,.56,.06],.075);for(let n of[1,-1])i.push(Re([[-.3,.56,.06,.04],[-.42+n*.12,.7,.08,.07],[-.5+n*.22,.8-(n<0?.12:0),.08,.02]],s=>Math.sin(s*22)>.86?t:e,{n:8,sub:6,flat:.4}))},ribbon:(e,t,r,i)=>{for(let a of[1,-1])r.orb(e,[-.5+a*.08,.34+a*.12,.24],[.15,.1,.06],[0,0,1+a*.3]),i.push(Re([[-.5,.32,.25,.035],[-.58+a*.05,.14,.3,.065],[-.62+a*.09,-.04,.28,.045]],()=>qe(e,"#0c3a3a",.2),{n:7,sub:3,flat:.35}));ds(r,-.5,.33,.31,.052,t,ht)}},ru={record:(e,t,r)=>{t.box("#6a3556",[0,-.24,0],[.42,.42,.045]);let i=[];for(let a of[.07,.115,.16]){let n=[];for(let s=0;s<=18;s++){let o=s/18*it;n.push([Math.cos(o)*a,-.03+Math.sin(o)*a,.027,.006])}i.push(Re(n,()=>"#e6b765",{n:5,sub:1}))}return t.cyl("#1c1a22",[.02,.1,-.02],.2,.02,30,1,[Math.PI/2,0,0]),t.cyl("#ef7d32",[.02,.1,0],.062,.004,18,1,[Math.PI/2,0,0],"soft"),r.position.set(.02,1.03,.6),r.rotation.z=-.12,i},chart:(e,t,r)=>{t.cyl(ht,[0,0,-.02],.235,.05,32,1,[Math.PI/2,0,0]),t.cyl("#28305c",[0,0,.026],.2,.01,32,1,[Math.PI/2,0,0],"soft");let i=[],a=n=>{let s=[];for(let o=0;o<=16;o++){let l=o/16*it;s.push([Math.cos(l)*n,Math.sin(l)*n,.04,.0045])}i.push(Re(s,()=>"#d9b25a",{n:4,sub:1}))};a(.13),a(.07);for(let n=0;n<4;n++)t.box("#d9b25a",[0,-.003,.037],[.38,.006,.006],[0,0,n*Math.PI/4],"soft");for(let[n,s]of[[.1,.09],[-.12,.05],[.04,-.12],[-.06,.14],[.14,-.06],[-.1,-.1]])t.orb("#fff2c0",[n,s,.042],.012,void 0,"lit",6);return t.orb(ht,[0,.26,0],.036),r.position.set(.02,1,.55),r.rotation.set(-.1,0,.1),i},pierogi:(e,t,r)=>{t.cyl("#fdfdfb",[0,-.03,0],.2,.05,32,1.7,void 0,"soft");for(let i=0;i<18;i++){let a=i/18*it;t.orb("#3f6fc4",[Math.cos(a)*.29,.024,Math.sin(a)*.29],[.026,.006,.026],void 0,"soft",6)}for(let[i,a,n]of[[-.13,.02,.4],[.12,.03,-.5],[0,-.12,.1],[0,.15,0]]){t.orb("#f7dfa6",[i,.07,a],[.13,.062,.075],[0,n,0]);for(let s=0;s<5;s++){let o=-.9+s*.45;t.orb("#e9bf70",[i+Math.sin(o+n)*.12,.05,a+Math.cos(o+n)*.07],.026,void 0,"soft",7)}t.orb("#c97b3a",[i,.125,a],[.04,.018,.03],void 0,"soft",7)}for(let i of[-.03,.02,.05])t.orb("#4f9a3c",[i,.17,.02],[.04,.03,.035],void 0,"soft",7);return r.position.set(0,1,.68),r.rotation.x=.42,[]},letter:(e,t,r)=>{t.box("#fff3dc",[0,-.14,0],[.4,.27,.025]);let i=[Re([[-.19,.12,.016,.007],[-.08,.035,.02,.007],[0,-.02,.02,.007],[.08,.035,.02,.007],[.19,.12,.016,.007]],()=>"#d9b98c",{n:5,sub:2})];for(let a of[1,-1])t.orb(e.seal,[a*.021,-.005,.022],[.032,.032,.016],void 0,"soft",9);return t.orb(e.seal,[0,-.032,.022],[.034,.034,.016],[0,0,.785],"soft",9),r.position.set(0,1.06,.56),r.rotation.set(-.15,0,.08),i},teapot:(e,t,r)=>{let i="#2c4a9e",a="#1d3478",n=[Re([[-.13,-.04,0,.05],[-.24,0,0,.04],[-.29,.1,0,.026],[-.33,.12,0,.022]],()=>i,{n:9}),Re([[.13,.07,0,.02],[.27,.08,0,.022],[.28,-.05,0,.022],[.15,-.08,0,.018]],()=>a,{n:8})];t.orb(i,[0,0,0],[.19,.15,.17]),t.cyl(a,[0,-.16,0],.1,.03,18,1,void 0,"soft"),t.orb(a,[0,.13,0],[.11,.045,.1]),t.orb(ht,[0,.185,0],.028);for(let[s,o]of[[0,0],[-.1,.05],[.1,.045],[-.06,-.075],[.07,-.07]])ds(t,s,o,.165-Math.abs(s)*.32-Math.abs(o)*.2,.024,"#fffdf6",ht,6);return r.position.set(.02,1.05,.56),n},binoculars:(e,t,r,i)=>{for(let n of[1,-1])t.cyl("#4a3226",[n*.085,-.17,0],.074,.2,16,.76),t.cyl(ht,[n*.085,-.185,0],.08,.03,16,1,void 0,"soft"),t.cyl(ht,[n*.085,.03,0],.056,.04,14,1,void 0,"soft"),t.cyl("#2a2220",[n*.085,.065,0],.05,.05,14,1.1,void 0,"soft");t.box("#5a3f30",[0,-.06,0],[.1,.08,.05]),t.orb(ht,[0,.03,.02],.024);let a=[1,-1].map(n=>Re([[n*.11,.05,-.01,.014],[n*.17*i,.24,-.08,.015],[n*.2*i,.42,-.2,.015]],()=>"#7a4a2c",{n:6,sub:3}));return r.position.set(0,1.02,.42*i),a},cone:(e,t,r)=>{t.cone("#e8ad5c",[0,.06,0],.105,.36,16,[Math.PI,0,0]),t.orb("#a8dcb4",[0,.13,0],[.135,.12,.13]),t.orb("#f68fa4",[0,.29,0],[.12,.11,.115]),t.orb("#e23b3a",[.02,.42,.02],[.05,.062,.05]),t.orb("#4f9a3c",[.02,.475,.02],[.045,.014,.04],void 0,"soft",7);for(let[i,a]of[[.06,.12],[-.05,.16],[0,.08],[-.09,.1]])t.orb("#6b3a28",[i,a,.118],.012,void 0,"soft",6);return r.position.set(0,1.1,.68),r.rotation.z=.14,[]},sax:(e,t,r)=>{let i="#e9ac38",a=[Re([[-.1,.5,-.1,.02],[-.03,.51,-.02,.026],[.02,.44,.02,.03],[.02,.1,.02,.046],[.02,-.22,.02,.06],[.08,-.34,.03,.072],[.18,-.3,.04,.08],[.22,-.16,.05,.096],[.25,0,.07,.15],[.255,.02,.072,.152],[.25,.005,.07,.1]],n=>n<.1?"#1d1a20":n>.95?"#b9791c":qe(i,"#ffe08a",Math.max(0,n-.6)),{n:14,sub:6})];for(let n=0;n<6;n++)t.orb(n%2?"#fff0b8":"#c98a22",[.02,.3-n*.085,.075],[.026,.026,.016],void 0,"soft",9);return r.position.set(-.02,1,.5),r.rotation.z=.24,a},palette:(e,t,r)=>(t.orb("#c98a4e",[0,0,0],[.26,.19,.024]),t.orb("#7a4a26",[-.13,-.07,.016],[.035,.03,.014],void 0,"soft",8),["#f6c93f","#e5403c","#58a848","#3f7fd8","#7b4fb8","#ffffff"].forEach((i,a)=>{let n=2.6-a*.62;t.orb(i,[Math.cos(n)*.17,Math.sin(n)*.115,.028],[.045,.038,.02],void 0,"soft",9)}),t.rod("#7a4526",[.12,-.2,.04],[.3,.26,.05],.014),t.rod("#c9ccd2",[.3,.26,.05],[.318,.31,.05],.018),t.orb("#3f7fd8",[.336,.36,.05],[.026,.06,.026],[0,0,-.35]),r.position.set(-.02,1.02,.58),[]),plans:(e,t,r)=>{for(let[i,a,n,s]of[[-.05,.075,"#7f9fd0",.62],[.09,.066,"#9ab6de",.54]]){t.cyl(n,[i,-s/2,i>0?.05:0],a,s,18,1),t.cyl("#3d5688",[i,s/2-.004,i>0?.05:0],a*.62,.008,14,1,void 0,"soft");for(let o of[-.16,0,.14])t.cyl("#e6eefa",[i,o,i>0?.05:0],a*1.012,.008,18,1,void 0,"soft")}return r.position.set(0,1.04,.56),r.rotation.z=.5,[]},guitar:(e,t,r)=>{let i=[];t.orb("#a5491f",[0,-.1,0],[.25,.23,.07]),t.orb("#b4552a",[0,.12,0],[.185,.17,.07]),t.cyl("#3a1c12",[0,.02,.066],.072,.008,20,1,[Math.PI/2,0,0],"soft"),t.box("#5a3220",[0,.06,.052],[.062,.64,.035]),t.box("#4a2618",[0,.68,.05],[.1,.15,.04]);for(let a of[1,-1])for(let n of[.71,.76,.81])t.orb("#e8dcc0",[a*.066,n,.05],.018,void 0,"soft",7);t.box("#3a1c12",[0,-.21,.064],[.13,.026,.02]);for(let a of[-.018,-.006,.006,.018])t.rod("#f3e8cc",[a,-.2,.09],[a,.7,.078],.0028);return r.position.set(-.02,.98,.56),r.rotation.z=-.95,i},flower:(e,t,r)=>{t.rod("#4f8a3f",[0,-.3,0],[0,.16,0],.014);for(let i of[1,-1])t.orb("#4f8a3f",[i*.06,-.06+i*.05,0],[.065,.026,.014],[0,0,i*.5],"soft",8);return L0(t,0,.24,0,.1,"#d2243a","#9c1428"),r.position.set(0,1.04,.56),r.rotation.z=-.14,[]},perfume:(e,t,r)=>(t.orb("#c9a5e0",[0,-.05,0],[.12,.12,.09]),t.orb("#efe0fa",[-.04,0,.07],[.028,.04,.014],void 0,"lit",8),t.cyl(ht,[0,.055,0],.045,.04,14,1,void 0,"soft"),t.orb("#fff3da",[0,.13,0],[.05,.055,.05]),t.box("#fff6e6",[0,-.09,.084],[.1,.06,.012],void 0,"soft"),r.position.set(0,1.06,.54),[]),reel:(e,t,r)=>{t.cyl("#c3c8d0",[0,0,-.03],.24,.07,32,1,[Math.PI/2,0,0]),t.cyl("#9aa1ad",[0,0,.041],.215,.006,32,1,[Math.PI/2,0,0],"soft");for(let i=0;i<5;i++){let a=i*1.257+.3;t.cyl("#33363f",[Math.cos(a)*.13,Math.sin(a)*.13,.046],.055,.005,16,1,[Math.PI/2,0,0],"soft")}t.cyl("#e6e9ee",[0,0,.045],.036,.02,14,1,[Math.PI/2,0,0],"soft");for(let i=0;i<6;i++){let a=.1+Math.sin(i*.7)*.03,n=-.3-i*.055;t.box("#3a3d47",[a,n,.02],[.09,.057,.012],void 0,"soft"),t.box("#d8dde6",[a,n+.014,.027],[.05,.03,.004],void 0,"soft")}return r.position.set(0,1.06,.57),[]},hammer:(e,t,r)=>{t.rod("#d99a50",[0,-.3,0],[0,.2,0],.028),t.box("#a8afba",[-.02,.17,0],[.2,.09,.085]),t.cyl("#c3c9d2",[.08,.215,0],.056,.05,14,1,[0,0,-Math.PI/2],"soft");let i=[1,-1].map(a=>Re([[-.1,.22,a*.02,.03],[-.17,.22,a*.034,.024],[-.23,.16,a*.042,.006]],()=>"#a8afba",{n:7,sub:3}));return r.position.set(0,1.06,.68),r.rotation.z=-.3,i},whistle:(e,t,r,i)=>{t.cyl("#c9ced6",[0,-.09,.02],.05,.06,16,1,[0,0,0]),t.box("#dfe3e9",[.05,-.055,.02],[.1,.035,.045]),t.orb("#4a4f59",[0,-.028,.02],[.022,.006,.022],void 0,"soft",7);let a=[1,-1].map(n=>Re([[0,-.02,0,.011],[n*.09*i,.18,-.03,.012],[n*.17*i,.38,-.16,.012]],()=>"#23262e",{n:5,sub:3}));return r.position.set(0,1.04,.4*i),a}};function O0(e){let t=en[e],r=U0[t.kind],i=t.wide||1,a=new cs().local(),n=()=>new Yt,s=n(),o=n(),l=n(),c=n(),h=n(),d=t.close==="dress",u=t.hem||.52,f=t.fluffy?qr:t.dark,m=d?[[.46,.6,.55],[.5,.61,.56],[.72,.5,.45],[.94,.33,.28],[1.06,.33,.28],[1.24,.35,.27],[1.38,.26,.22],[1.46,.15,.14]]:t.cut&&t.cut!=="coat"?Nv[t.cut](i):[[u,.47*i,.42*i],[u+.03,.485*i,.43*i],[.74,.435*i,.38*i],[.96,.385*i,.325*i],[1.14,.385*i,.315*i],[1.3,.36*i,.29*i],[1.41,.26*i,.23*i],[1.48,.17,.16]],g=[mt(m,(C,A,B)=>t.shade?t.shade(C,B,t):d?B>1.02?Math.abs(Math.abs(C)-.42)<.13||B<1.16&&Math.abs(C)<.5?t.coat:"#fff6e6":B>.93||B<.52?t.dark:t.coat:t.close==="open"&&Math.abs(C)<.34&&B>u?Math.sin(B*62)>.2?"#f3e4c6":"#e6d2ac":!t.fluffy&&B<u+.05||Math.abs(C)<.045&&B<1.36?t.dark:t.coat,{n:t.fine||40,sub:t.subs||4,fold:t.fold||(d?.06:.018),folds:d||t.fold?11:7}),ur(new c0(1,28),0,m[1][0],0,Math.PI/2,0,0,[m[1][1]*.97,m[1][2]*.97,1])];{let C=g[1],A=Ur(t.dark),B=[];for(let te=0;te<C.attributes.position.count;te++)B.push(A.r*.6,A.g*.6,A.b*.6);C.setAttribute("color",new We(B,3))}let p=pa(m,6),b=(C,A,B=0)=>{let te=p[0];for(let ne of p)ne[0]<=A&&(te=ne);return[Math.sin(C)*(te[1]+B),A,Math.cos(C)*(te[2]+B)]};if(t.close==="toggle")for(let C of[.76,.95,1.14]){let A=b(0,C,.02);a.orb("#f0cd8a",A,[.085,.026,.026]),a.orb("#6b4326",[A[0],A[1],A[2]+.004],[.13,.012,.012])}if(t.close==="button")for(let C of[.74,.95,1.15])a.orb("#6a2a20",b(.13,C,.012),[.042,.042,.022]);if(t.close==="double")for(let C of[.78,.95,1.12])for(let A of[1,-1])a.orb(ht,b(.3*A,C,.014),[.036,.036,.022]);if(t.close==="open")for(let C of[.78,.98,1.17])a.orb(ht,b(.46,C,.012),[.042,.042,.022]);if(d){a.box(ht,b(0,.945,0),[.1,.08,.05]);for(let C=0;C<9;C++){let A=C/9*it,B=b(A,.6,.012);for(let te=0;te<5;te++)a.orb("#ffc4d6",[B[0]+Math.cos(te*1.257)*.034*Math.cos(A),B[1]+Math.sin(te*1.257)*.034,B[2]-Math.cos(te*1.257)*.034*Math.sin(A)],.02,void 0,"soft",8);a.orb(ht,[B[0]*1.02,B[1],B[2]*1.02],.014,void 0,"soft",8)}}else if(!t.cut)for(let C of[1,-1]){let A=b(.78*C,.76,.004);a.add(new xr(1,1,1),t.dark,A,[.2*i,.028,.04],[0,.78*C,.05*C],"soft")}if(t.fluffy)for(let C=0;C<22;C++){let A=C/22*it;a.orb(qr,b(A,u+.02,.012),[.085,.068,.07],void 0,"soft",10)}if(t.fluffy||t.close==="open")for(let C=0;C<15;C++){let A=C/15*it,B=1.4-Math.cos(A)*.055;a.orb(qr,[Math.sin(A)*.32*i,B,Math.cos(A)*.27*i],[.105,.085,.1],void 0,"soft",10)}if(d)for(let C=0;C<12;C++){let A=C/12*it;a.orb("#fffaf0",[Math.sin(A)*.19,1.45,Math.cos(A)*.17],[.07,.035,.06],void 0,"soft",8)}if(e==="alex")for(let C of[1,-1])g.push(Re([[.3*C,1.36,-.1,.028],[.29*C,1.32,.2,.028],[.24*C,1.16,.33,.028],[.12*C,1.04,.39,.024]],()=>"#9c6233",{n:6,sub:3}));if(t.trim&&t.trim(Iv(t,i,a,m,g)),t.cut==="jacket"||t.cut==="overall"){let C=t.leg||(()=>t.pants);g.push(mt([[.49,.12*i,.14*i],[.53,.33*i,.28*i],[.62,.385*i,.33*i],[.74,.385*i,.335*i],[.86,.34*i,.29*i]],C,{n:t.leg?56:28}))}if(t.under&&g.push(mt([[t.under[1],.47,.42],[t.under[1]+.03,.475,.425],[.5,.42,.38],[.7,.36,.32]],()=>t.under[0],{n:60,fold:.09,folds:15})),o.add(Ct([...g,...rr(a)])),t.scarf){let[C,A]=t.scarf,B=(w,x=0)=>t.check?Math.sin(w*9)>0==Math.sin(x*4)>0?C:qe(C,A,.82):Math.sin(w*5)>.55?A:C,te=(w,x,z,ie)=>{let Z=[];for(let de=0;de<=14;de++){let le=de/14*it;Z.push([Math.sin(le)*x*i,w+Math.cos(le)*ie+Math.sin(le*3)*.012,Math.cos(le)*x*.92*i+.02,z])}return Re(Z,(de,le)=>B(de*8,le),{n:10,sub:3})};o.add(Ct([te(1.43,.275,.098,-.035),te(1.53,.235,.085,-.02)]));let ne=(w,x)=>Re([[w,0,0,.05],[w,-.12,.02,.1],[w,-x*.6,.02,.115],[w,-x,0,.12],[w,-x-.02,0,.02]],(z,ie)=>B(z*7,ie),{n:12,flat:.34,sub:4});h.add(Ct([ne(0,.5),...[-.07,-.025,.02,.065].map(w=>Re([[w,-.5,0,.018],[w*1.1,-.59,.01,.014]],()=>A,{n:5,sub:1}))])),h.position.set(.17*i,1.42,.27*i),o.add(h)}t.kind==="fox"&&c.add(Ct([Re([[0,0,0,.07],[0,-.03,-.24,.16],[0,.08,-.52,.235],[0,.32,-.76,.2],[0,.58,-.86,.09],[0,.68,-.87,.004]],C=>C>.63+0?t.face:t.fur,{n:16})])),t.tail&&fs[t.tail]?c.add(Ct([...fs[t.tail](t,a),...rr(a)])):(t.kind==="cat"||t.kind==="tux")&&c.add(Ct([Re([[0,0,0,.075],[.06,-.12,-.24,.08],[.16,.02,-.46,.08],[.2,.3,-.52,.078],[.12,.54,-.46,.066],[.02,.62,-.42,.01]],C=>t.tailC?t.tailC:t.kind==="cat"?Math.sin(C*34)>.3?t.mark:t.fur:C>.74?t.face:t.fur,{n:12})])),t.kind==="squirrel"&&c.add(Ct([Re([[0,-.05,.05,.1],[0,-.06,-.26,.24],[0,.3,-.58,.34],[0,.82,-.62,.36],[0,1.2,-.44,.3],[0,1.32,-.16,.2],[0,1.18,-.02,.09],[0,1.1,-.03,.01]],(C,A)=>Math.sin(A)<-.35?t.tailE||"#f3a560":t.fur,{n:18,flat:.86})])),["bear","rabbit","deer"].includes(t.kind)&&(a.orb(t.kind==="bear"?t.fur:t.face,[0,.06,-.12],t.kind==="deer"?[.09,.15,.08]:.14),c.add(Ct(rr(a)))),c.position.set(0,.7,-.34*i),o.add(c);let M=Qa(r,r.nose[0],r.nose[1],0),[y,R,E]=[0,.55,0],_=n();_.position.set(y,R,E),l.add(_);let S=t.nose?t.nose:t.kind==="cat"||t.kind==="rabbit"||t.kind==="squirrel"?"#e98b8c":"#231519",P=r.nose[2];t.kind!=="owl"&&a.orb(S,[0,M.p.y,M.p.z-P*.15],[P,P*.74,P*.72]),t.kind!=="owl"&&a.orb(qe(S,"#ffffff",.75),[P*.3,M.p.y+P*.36,M.p.z+P*.38],[P*.26,P*.14,P*.14],void 0,"soft",8);let L=[Av(t,r)];if(!t.smooth&&["fox","cat","squirrel","tux"].includes(t.kind))for(let C of[1,-1])for(let A=0;A<3;A++)L.push(Re([[C*.47,-.17-A*.075,.05,.1-A*.012],[C*(.6-A*.03),-.22-A*.085,.03,.055],[C*(.72-A*.055),-.24-A*.1,0,.004]],()=>t.kind==="cat"||t.kind==="tux"&&A<2?t.fur:A?t.face:t.fur,{n:8,sub:3,flat:.8}));if(t.hair&&t.kind==="deer"){let C=A=>L.push(Re(A,B=>qe(t.hair,"#c9713f",B*.5),{n:9,sub:5,flat:.62}));C([[-.05,.5,.28,.09],[.2,.44,.44,.11],[.44,.26,.4,.085],[.52,.06,.3,.02]]),C([[-.02,.5,.28,.08],[-.22,.42,.44,.1],[-.44,.24,.38,.075],[-.52,.02,.28,.02]]);for(let A of[1,-1])C([[A*.42,.34,-.1,.12],[A*.62,0,-.04,.13],[A*.6,-.34,.04,.11],[A*.7,-.6,.12,.015]]);C([[0,.3,-.42,.24],[0,-.1,-.56,.26],[0,-.44,-.46,.18],[.04,-.68,-.5,.02]])}if(t.hair&&t.kind==="squirrel"){let C=A=>L.push(Re(A,B=>qe(t.hair,"#d8743a",.3+B*.4),{n:9,sub:5,flat:.6}));C([[.06,.52,.18,.1],[.24,.43,.4,.09],[.44,.25,.4,.015]]),C([[.04,.52,.2,.1],[-.18,.45,.42,.1],[-.44,.24,.38,.015]])}if(t.kind==="tux")for(let[C,A]of[[-.3,.17],[-.16,.22],[0,.16],[.16,.2],[.29,.13]])L.push(Re([[C,.3,.32,.07],[C*1.05+.03,.29,.47,.055],[C*1.1+.07,.3-A*.62,.52,.003]],()=>t.fur,{n:7,sub:3,flat:.7}));if(t.kind==="rabbit")for(let[C,A]of[[-.06,.24],[.05,.28],[.13,.2]])L.push(Re([[C*.6,.48,.1,.09],[C,.53,A,.07],[C*1.9,.42,A+.19,.004]],()=>"#ffffff",{n:7,sub:3}));if(t.hair&&t.style&&L.push(...Fv[t.style](t,a)),t.hat&&t.hat[0]==="jasmine")for(let C=0;C<9;C++){let A=-1.25+C/8*2.5;a.orb(qe(t.hair,"#d8864a",C%2?.34:.12),[Math.sin(A)*.46,.2+Math.cos(A)*.36,.17],[.095,.075,.09],[0,0,-A+(C%2?.5:-.5)],"soft",12)}if(t.kind==="owl"){L.push(Re([[0,-.03,M.p.z-.05,.03],[0,-.06,M.p.z+.02,.066],[0,-.13,M.p.z+.075,.052],[0,-.2,M.p.z+.06,.004]],C=>qe("#ffcf4e","#e08a1e",C),{n:12,sub:5}));for(let C=0;C<9;C++){let A=(C/8-.5)*2.4;L.push(Re([[Math.sin(A)*.42,-.3,Math.cos(A)*.34,.1],[Math.sin(A)*.5,-.45,Math.cos(A)*.42,.075],[Math.sin(A)*.52,-.56,Math.cos(A)*.44,.004]],()=>C%2?t.fur:"#c4852f",{n:7,sub:3,flat:.5}))}}if(["otter","beaver","corgi"].includes(t.kind)||t.ruff)for(let C of[1,-1])for(let A=0;A<(t.ruff?5:3);A++){let B=t.ruff?.12:0;L.push(Re([[C*.46,-.15-A*.075,.06,.1-A*.008],[C*(.6+B*.6-A*.03),-.2-A*.085-B*.4,.03,.06],[C*(.7+B-A*.055),-.24-A*.1-B,0,.004]],()=>t.ruff?A%2?t.fur:t.face:(t.kind==="corgi",A?t.face:t.fur),{n:8,sub:3,flat:.8}))}if(t.ruff)for(let C=0;C<7;C++){let A=(C/6-.5)*1.7;L.push(Re([[Math.sin(A)*.3,-.38,Math.cos(A)*.3,.1],[Math.sin(A)*.36,-.52,Math.cos(A)*.4,.075],[Math.sin(A)*.38,-.66,Math.cos(A)*.42,.004]],()=>C%2?"#e4e1e6":t.face,{n:7,sub:3,flat:.6}))}if(t.kind==="corgi")for(let[C,A]of[[-.05,.11],[.05,.13]])L.push(Re([[C*.4,.46,.14,.07],[C,.54,.19,.05],[C*2.2,.55+A*.3,.26,.004]],()=>t.kind==="corgi"?t.face:t.fur,{n:7,sub:3}));if(_.add(Ct([...L,...rr(a)])),t.hat){let[C,A,B]=t.hat,te=[];if(C==="bobble"){te.push(ur(mt([[0,.545,.5],[.13,.54,.495],[.27,.45,.42],[.39,.27,.25],[.44,.02,.02]],ne=>Math.sin(ne*22)>0?A:B,{n:88,sub:3}),0,.24,-.05,-.17)),te.push(ur(mt([[-.075,.565,.52],[-.05,.605,.56],[.06,.61,.565],[.1,.565,.52]],ne=>Math.sin(ne*22)>0?qe(A,"#ffffff",.18):A,{n:88,sub:3}),0,.26,-.05,-.17));for(let ne=0;ne<16;ne++){let w=ne*2.4,x=1-ne/15*2,z=Math.sqrt(1-x*x);a.orb(ne%2?A:qe(A,"#ffffff",.22),[Math.cos(w)*z*.085,.76+x*.085,-.13+Math.sin(w)*z*.085],.072,void 0,"soft",8)}}if(C==="beret"){te.push(ur(mt([[-.05,.42,.4],[.02,.5,.48],[.1,.6,.56],[.2,.52,.48],[.265,.25,.23],[.28,.01,.01]],(ne,w)=>w<.2?B:A,{n:36}),-.06,.38,-.1,-.22,0,.2)),a.rod(B,[-.13,.62,-.17],[-.16,.74,-.18],.026);for(let ne=0;ne<6;ne++)a.orb(t.bloom?t.bloom[0]:"#fffaf2",[.4+Math.cos(ne*1.047)*.062,.4+Math.sin(ne*1.047)*.062,.33],[.042,.042,.025],void 0,"soft",9);a.orb(t.bloom?t.bloom[1]:ht,[.4,.4,.352],.034,void 0,"soft",9)}if(C==="cap"&&(te.push(ur(mt([[-.05,.5,.48],[.03,.555,.53,.01],[.13,.545,.53,.03],[.22,.4,.4,.03],[.265,.02,.02,.02]],ne=>Math.sin(ne*4)>.96?B:A,{n:40}),0,.36,-.06,-.06)),te.push(ur(mt([[-.025,.02,.02],[-.018,.36,.2],[.012,.37,.215],[.035,.33,.17],[.045,.02,.02]],()=>B,{n:26,sub:3}),0,.385,.45,.3)),a.orb(B,[0,.625,-.08],.034)),C==="star"){for(let ne=0;ne<5;ne++){let w=ne/5*it+Math.PI/2;a.cone(A,[-.33+Math.cos(w)*.03,.37+Math.sin(w)*.03,.35],.034,.085,6,[0,0,w-Math.PI/2],"soft")}a.orb(A,[-.33,.37,.35],[.045,.045,.03])}if(C==="bow"){a.orb(t.hair,[.02,.68,-.14],[.25,.23,.24]),te.push(Re([[.2,.62,0,.04],[.1,.8,.05,.05],[-.14,.78,0,.04],[-.2,.62,-.02,.03]],()=>"#c25c26",{n:7,sub:4}));for(let ne of[1,-1])a.orb(A,[-.36+ne*.12,.44+ne*.045,.24],[.115,.075,.045],[0,0,.35+ne*.35]);for(let ne of[1,-1])te.push(Re([[-.36,.42,.25,.03],[-.4+ne*.05,.3,.32,.045],[-.44+ne*.08,.17,.32,.03]],()=>A,{n:7,sub:3,flat:.4}));for(let ne=0;ne<5;ne++)a.orb("#ffd3e0",[-.36+Math.cos(ne*1.257)*.06,.45+Math.sin(ne*1.257)*.06,.3],[.045,.045,.026],void 0,"soft",9);a.orb(ht,[-.36,.45,.325],.028,void 0,"soft",8)}tu[C]&&tu[C](A,B,a,te,r),_.add(Ct([...te,...rr(a)]))}let I={fox:[.4,.33,-.05,.4,.21,-.42],cat:[.38,.34,-.03,.36,.2,-.36],tux:[.39,.35,-.03,.36,.2,-.38],squirrel:[.36,.37,-.06,.34,.17,-.34],bear:[.47,.32,-.08,0,.19,-.5],rabbit:[.23,.4,-.06,.92,.15,-.12],deer:[.47,.25,-.1,.5,.15,-1.02],...eu}[eu[t.ears||t.kind]&&t.ears||t.kind],V=[1,-1].map(C=>{let A=n(),[B,te,ne,w,x,z]=I,ie=[],Z=t.kind==="fox"?t.ear:t.fur,de=t.kind==="fox"?"#5a3a2a":t.ear,le=Ov[t.ears||t.kind];if(le)ie.push(...le(t,C,a,w,x),...rr(a));else if(t.kind==="bear")a.orb(t.fur,[0,.1,0],[x,x,.12]),a.orb(t.ear,[0,.1,.075],[x*.62,x*.62,.07]),ie.push(...rr(a));else{let F=t.kind==="rabbit"&&C>0,W=N=>F?[[0,0,0],[.03,.34,.03],[.2,.6,.06],[.44,.48,.1],[.52,.24,.1]][N]:[0,w*[-.12,.25,.6,.88,1][N],[0,.01,0,-.03,-.05][N]],ce=t.kind==="rabbit"||t.kind==="deer"?[.62,.95,1,.62,.03]:[1,.86,.52,.2,.02];ie.push(Re([0,1,2,3,4].map(N=>[...W(N),x*ce[N]]),N=>t.kind==="fox"&&N>.5?Z:t.dab?t.dab[C>0?1:0]:t.earC||t.fur,{n:14,flat:.42}),Re([0,1,2,3,4].map(N=>{let Y=W(N);return[Y[0]*.98,Y[1]*.9+.01,Y[2]+x*.26*(1-N*.14),x*ce[N]*.62]}),()=>t.kind==="fox"?"#f6d3b4":de,{n:12,flat:.3}))}if(t.rings){let[F,W]=t.rings,[ce,N,Y]={1:[.15,.06,.06],2:[.17,-.02,.05],3:[.13,0,.1],4:[.2,-.46,.12]}[W];if(W!==1||C<0){let oe=[[]];if(oe.pop(),W===2||W===4)a.orb(ht,[ce*C,N,Y],.018,void 0,"soft",8),a.orb(F,[ce*C,N-.065,Y],[.034,.05,.034],void 0,"soft",10);else{for(let he=0;he<=10;he++){let Me=he/10*it*(W===1?.72:1)+2.2;oe.push([ce*C+Math.sin(Me)*.058,N+Math.cos(Me)*.058,Y,W===1?.006+Math.sin(he/10*Math.PI)*.018:.013])}ie.push(Re(oe,()=>F,{n:6,sub:2})),ie.push(...rr(a))}}ie.push(...rr(a))}return A.add(Ct(ie)),A.position.set(B*C,te,ne),A.rotation.set(.04,0,z*C),A.lean=z*C,A.s=C,_.add(A),A});if(t.glasses){let C=[];for(let B of[1,-1]){let te=[];for(let ne=0;ne<=22;ne++){let w=ne/22*it,x=Qa(r,B*r.eye[0]+Math.cos(w)*.172,r.eye[1]+Math.sin(w)*.185,.05).p;te.push([x.x,x.y,x.z,.0135])}C.push(Re(te,()=>t.glasses,{n:6,sub:1}))}let A=Qa(r,0,r.eye[1]+.03,.06).p;C.push(Re([[-.085,A.y,A.z,.012],[0,A.y+.02,A.z+.01,.012],[.085,A.y,A.z,.012]],()=>t.glasses,{n:6,sub:2})),_.add(Ct(C,!1))}{let C=[],A=r.eye;for(let[B,te,ne,w,x,z]of t.marks||[])C.push(Ft(r,B,te,ne,w,x,z?.0025:.0045));if(t.freckles)for(let B of[1,-1])for(let[te,ne]of t.kind==="retriever"?[[.1,-.13],[.14,-.17],[.17,-.12]]:[[.3,-.115],[.36,-.15],[.4,-.095],[.33,-.175]])C.push(Ft(r,B*te,ne,.013,.013,t.freckles,.006));if(t.teeth)for(let B of[1,-1])C.push(Ft(r,B*.027,r.mouth-.012,.025,.05,"#fffef8",.021));if(t.moustache)for(let B of[1,-1])C.push(er(r,[[B*.004,r.mouth+.082,.05],[B*.09,r.mouth+.085,.09],[B*.19,r.mouth+.05,.075],[B*.27,r.mouth+.085,.036],[B*.3,r.mouth+.13,.008]],t.moustache,.034),er(r,[[B*.03,r.mouth+.09,.01],[B*.12,r.mouth+.085,.014],[B*.22,r.mouth+.06,.008]],qe(t.moustache,"#ffd09a",.4),.038));if(["cat","otter"].includes(t.kind)&&t.cut)for(let B of[1,-1])for(let te of[-1,0,1])C.push(er(r,[[B*.3,-.17+te*.026,.005],[B*.4,-.17+te*.045,.007],[B*.49,-.175+te*.066,.003]],t.kind==="otter"?"#5a3a28":qe(t.brow,"#ffffff",.35),.012));C.length&&_.add(Ct(C,!1))}let K=Rv(t,r),D={};for(let C in K){D[C]={};for(let A in K[C]){let B=Ct(K[C][A],!1);B.visible=!1,_.add(B),D[C][A]=B}}let q={"":["open","calm","smile"],happy:["joy","up","laugh"],scared:["wide","sad","wavy"],surprised:["wide","up","oh"],angry:["open","cross","frown"],tired:["half","sad","flat"],glad:["open","up","laugh"],sad:["shut","sad","frown"],think:["open","up","flat"],sleep:["shut","calm","flat"],sing:["joy","up","oh"],shut:["shut","calm","smile"]},re=null,X=C=>{if(re===C)return;re=C;let A=q[C]||q[""];["eyes","brows","mouths"].forEach((B,te)=>{for(let ne in D[B])D[B][ne].visible=ne===A[te]})};X(""),l.position.y=1.4;let ye=C=>{let A=n();if(A.position.set(C,.66,0),t.cut)return A.add(Ct([...Lv(t,i,a),...rr(a)])),A;let B=d,te=[mt([[-.44,.105*i,.115*i],[-.3,.12*i,.125*i],[-.1,.145*i,.15*i],[.05,.15*i,.15*i]],()=>B?t.fur:t.pants,{n:14,sub:3}),mt([[-.66,.135,.22,.075],[-.63,.15,.24,.078],[-.55,.148,.225,.065],[-.48,.125,.15,.012],[-.38,.125,.135,0],[-.33,.118,.125,0]],(w,x,z)=>z<-.605?qe(t.boots,"#1a0c08",.6):t.boots,{n:20,sub:4})],ne=t.kind!=="tux"&&t.kind!=="bear";for(let w=0;w<9;w++){let x=w/9*it;ne&&a.orb(qr,[Math.sin(x)*.115,-.33,Math.cos(x)*.12],[.06,.05,.06],void 0,"soft",8)}ne||te.push(mt([[-.36,.135*i,.145*i],[-.31,.15*i,.16*i],[-.27,.135*i,.145*i]],()=>qe(t.pants,"#ffffff",.2),{n:14,sub:3}));for(let w=0;w<3;w++)a.orb("#f2cf8f",[0,-.44-w*.05,.14+w*.045],[.05,.01,.012],void 0,"soft",8);return A.add(Ct([...te,...rr(a)])),A},$={},ee=C=>{let A=n(),B=n(),te=d?"#fff6e6":t.coat;if(A.position.set(.345*i*C,1.3,0),B.position.y=-.29,t.cut)return Dv(t,i,a,C,A,B),A.add(B),$[C]=B,A;A.add(Ct([mt([[-.33,.05,.05],[-.29,.118*i,.122*i],[-.14,.125*i,.13*i],[0,.13*i,.135*i],[.09,.09*i,.1*i],[.12,.01,.01]],()=>te,{n:16})]));let ne=[mt([[-.27,.12*i,.125*i],[-.25,.142*i,.146*i],[-.12,.13*i,.134*i],[0,.118*i,.122*i],[.06,.05,.05]],(w,x,z)=>z<-.2&&!t.fluffy?d?"#fffdf6":t.dark:te,{n:16})];if(t.fluffy)for(let w=0;w<9;w++){let x=w/9*it;a.orb(qr,[Math.sin(x)*.115,-.25,Math.cos(x)*.115],.062,void 0,"soft",8)}return ne.push(Re([[0,-.24,0,.07],[0,-.32,.01,.112*i],[0,-.42,.02,.108*i],[0,-.475,.02,.06],[0,-.49,.02,.001]],()=>t.paw,{n:14}),Re([[-.05*C,-.3,.05,.045],[-.105*C,-.36,.09,.05],[-.115*C,-.42,.1,.001]],()=>t.paw,{n:9,sub:3})),B.add(Ct([...ne,...rr(a)])),A.add(B),$[C]=B,A},se=ye(.19*i),Ee=ye(-.19*i),Q=ee(1),ae=ee(-1),Pe=$[1],Ie=$[-1],Ne=n();if(t.prop==="camera"&&(a.box("#c9ccd2",[0,-.02,0],[.32,.1,.13]),a.box("#3a3036",[0,-.12,0],[.32,.12,.125]),a.cyl("#5a5a62",[0,-.03,.06],.085,.09,16,1,[Math.PI/2,0,0],"soft"),a.cyl("#9fd0ea",[0,-.03,.15],.055,.012,14,1,[Math.PI/2,0,0],"soft"),a.box("#e8eaee",[0,.08,0],[.11,.05,.08]),Ne.position.set(0,1.02,.42)),t.prop==="cup"&&(a.cyl("#f3e3c4",[0,-.16,0],.085,.27,16,1.25,void 0,"soft"),a.cyl("#b9804a",[0,-.09,0],.099,.11,16,1.08,void 0,"soft"),a.cyl("#6b3a28",[0,.11,0],.12,.045,16,.92,void 0,"soft"),Ne.position.set(0,1.02,.53)),t.prop==="loaves"){a.box("#dcb680",[0,-.3,0],[.36,.4,.22]);for(let[C,A,B]of[[-.09,.2,.34],[.03,-.02,.42],[.12,-.22,.32]]){a.orb("#dd9440",[C,.2,0],[.075,B*.8,.075],[0,0,A]);for(let te=0;te<3;te++)a.orb("#f7d79b",[C-Math.sin(A)*(.1+te*.09),.2+te*.09,.066],[.045,.012,.016],[0,0,.5+A],"soft",8)}Ne.position.set(0,1.04,.62)}if(t.prop==="violin"&&(a.orb("#b2581f",[0,-.05,0],[.17,.17,.055]),a.orb("#c06528",[0,.16,0],[.135,.13,.055]),a.box("#2a1a14",[0,.1,.045],[.045,.46,.03]),a.orb("#7a3a14",[0,.58,.04],.05),a.box("#f3e3c4",[0,-.02,.05],[.09,.02,.03]),Ne.position.set(.02,1,.53),Ne.rotation.z=-.75),t.prop==="book"&&(a.box(e==="iga"?"#8a2f4a":"#a2592c",[0,-.17,0],[.32,.38,.1]),a.box("#fff6e0",[.018,-.15,0],[.31,.34,.075]),a.orb(ht,[0,.02,.052],[.06,.06,.008]),Ne.position.set(.04,1.04,.5),Ne.rotation.z=-.12),t.prop==="tulips"){a.cone("#f2dfba",[0,.2,0],.2,.46,12,[Math.PI,0,0],"soft");for(let C=0;C<7;C++){let A=C*.9,B=C?.13:0,te=Math.cos(A)*B,ne=Math.sin(A)*B*.8;a.rod("#5a9a45",[te*.4,.1,ne*.4],[te,.3,ne],.016),a.orb(C%3?"#f4829f":"#ffc24a",[te,.36+C%2*.05,ne],[.062,.085,.062],void 0,"soft",10)}Ne.position.set(0,.98,.54)}let ve=ru[t.prop]?ru[t.prop](t,a,Ne,i):[],Ze=t.prop==="camera"||t.prop==="binoculars"||t.prop==="whistle";t.prop&&Ne.add(Ct([...ve,...rr(a)])),o.add(Ne),s.add(o,l,se,Ee,Q,ae);let st=e.length+e.charCodeAt(0),Se={root:s,body:o,head:l,legL:se,legR:Ee,armL:Q,armR:ae,name:e,wear:X,prop:Ne,hop:0,vy:0,turn:0,stride:0,wave:0,mood:null},gt=(C,A,B,te=1,ne=.1,w=-.55)=>{A.rotation.x=ut(A.rotation.x,-.42,te),A.rotation.z=ut(A.rotation.z,ne*C,te),B.rotation.x=ut(B.rotation.x,-1.28,te),B.rotation.z=ut(B.rotation.z,w*C,te)},ue=t.prop&&t.prop!=="whistle"?gt:(C,A,B,te=1)=>{A.rotation.x=ut(A.rotation.x,-.08,te),A.rotation.z=ut(A.rotation.z,.2*C,te),B.rotation.x=ut(B.rotation.x,-.5,te),B.rotation.z=ut(B.rotation.z,-.12*C,te)},_e=0,pe=0,Le=(C,A="")=>X(!A&&(C+st*.7)%3.7<.13?"shut":A),xe=C=>V.forEach(A=>{A.rotation.z=ut(A.lean,A.lean-A.s*(t.kind==="rabbit"?1.1:.75),Math.max(0,C))+A.s*Math.max(0,-C)*.14,A.rotation.x=.04-Math.max(0,C)*.3});e!=="alex"&&(ue(1,Q,Pe),ue(-1,ae,Ie));let Fe=!1,ze=Ne.position.clone(),et=Q.position.x,$e=C=>{let A=Math.cos(C),B=Math.sin(C);o.rotation.x=C,o.position.set(0,.7-.7*A,-.7*B),l.position.set(0,.7+.7*A,.7*B),Q.position.set(et,.7+.6*A,.6*B),ae.position.set(-et,.7+.6*A,.6*B)},ot=()=>{Fe&&(Fe=!1,$e(0),o.rotation.set(0,0,0),se.rotation.set(0,0,0),Ee.rotation.set(0,0,0),Ne.position.copy(ze),s.scale.x=s.scale.z=s.scale.y)};Se.move=(C,A,B,te=0)=>{ot();let ne=Math.min(1,Math.abs(B)/7),w=fa((Se.hop-_e)/Math.max(C,.008)/11,-1,1);_e=Se.hop,pe+=(w-pe)*Math.min(1,C*14),Se.stride+=C*(4+Math.abs(B)*1.05)*(ne>.03?1:0);let x=Math.sin(Se.stride)*ne,z=ne>.05?Math.sign(B)*1.22:te;Se.turn+=(z-Se.turn)*Math.min(1,C*9),s.rotation.y=Se.turn,se.rotation.x=x*.95,Ee.rotation.x=-x*.95,Q.rotation.x=-x*.9,ae.rotation.x=x*.9,Q.rotation.z=.16,ae.rotation.z=-.16,Pe.rotation.set(-.35-ne*.95,0,0),Ie.rotation.set(-.35-ne*.95,0,0),ne<.05&&(ue(1,Q,Pe,.9,.12,-.62),ue(-1,ae,Ie,.9,.12,-.62)),o.rotation.x=ne*.16,o.position.y=Math.abs(Math.cos(Se.stride))*.1*ne,l.position.y=1.4+o.position.y+Math.sin(A*2.1)*.015,l.position.z=ne*.16,l.rotation.z=Math.sin(A*1.3)*.035*(1-ne),l.rotation.x=-ne*.02-pe*.12,Se.wave>0&&(Se.wave-=C,ae.rotation.z=-2.3+Math.sin(A*13)*.2,ae.rotation.x=0,Ie.rotation.set(0,0,-.35+Math.sin(A*13)*.4)),Se.hop>0&&(se.rotation.x=.7,Ee.rotation.x=-.5,Q.rotation.set(0,0,1.75+pe*.5),ae.rotation.set(0,0,-1.75-pe*.5),Pe.rotation.set(0,0,.45),Ie.rotation.set(0,0,-.45)),c.rotation.set(-ne*.25+pe*.55,Math.sin(A*2.2)*.16*(1-ne)+x*.28,0),h.rotation.set(.06-pe*1.1-ne*.35+Math.abs(x)*.3,0,Math.sin(Se.stride*1.3)*.22*ne+Math.sin(A*1.8)*.04),xe(ne*.45+pe*.5),Le(A,Se.hop>0||Se.wave>0?Se.wave>0?"happy":"glad":"")};let G=Ne.position.clone(),It=Ne.rotation.z,Je=dr(0,0,0),yt=C=>{Ze||!t.prop||(ae.updateMatrix(),Ie.updateMatrix(),Je.set(.02,-.46,.1).applyMatrix4(Ie.matrix).applyMatrix4(ae.matrix),Ne.position.lerpVectors(G,Je,C),Ne.rotation.z=ut(It,.25,C))};return Se.stand=(C,A,B)=>{ot();let te=A+st;s.position.set(0,0,0),s.scale.set(1,1,1),s.rotation.x=s.rotation.z=0,se.rotation.x=Ee.rotation.x=0,l.rotation.set(Math.sin(te*.9)*.025,Math.sin(te*.43)*.14,Math.sin(te*1.1)*.05),o.scale.set(1,1+Math.sin(te*2)*.01,1),l.position.y=1.4+Math.sin(te*2)*.012,Q.rotation.set(0,0,0),ae.rotation.set(0,0,0),Pe.rotation.set(0,0,0),Ie.rotation.set(0,0,0),ue(1,Q,Pe),ue(-1,ae,Ie),Se.wave+=((B?1:0)-Se.wave)*Math.min(1,C*6);let ne=Se.wave;ae.rotation.x=ut(ae.rotation.x,0,ne),ae.rotation.z=ut(ae.rotation.z,-2.05,ne),Ie.rotation.x=ut(Ie.rotation.x,0,ne),Ie.rotation.z=ut(Ie.rotation.z,-.55+Math.sin(A*9)*.42,ne),c.rotation.set(Math.sin(te*1.3)*.05,Math.sin(te*1.9)*(.16+ne*.16),0),h.rotation.set(.05,0,Math.sin(te*1.5)*.05),yt(0),xe(Math.max(0,Math.sin(te*.8)-.96)*14),Le(A,ne>.5?"glad":"")},Se.feel=(C,A,B,te,ne)=>{let w=(x,z,ie,Z)=>{for(let[de,le,F]of[[Q,Pe,1],[ae,Ie,-1]])de.rotation.x=ut(de.rotation.x,x,A),de.rotation.z=ut(de.rotation.z,z*F,A),le.rotation.x=ut(le.rotation.x,ie,A),le.rotation.z=ut(le.rotation.z,Z*F,A)};if(s.rotation.set(0,ne,0),A>.25&&X(C),C==="happy"){let x=Math.abs(Math.sin(B*6.6));w(0,2.35+Math.sin(te*13)*.18,0,.35),s.position.y=x*.7*A,s.scale.set(1-x*.04*A,1+(x-.35)*.12*A,1),s.rotation.y=ne+Math.sin(B*6.6)*.22*A,se.rotation.x=x*.5*A,Ee.rotation.x=-x*.4*A,l.rotation.x=-.14*A,c.rotation.y=Math.sin(te*15)*.5*A,h.rotation.x=.05-x*.7*A,xe(-A)}if(C==="scared"&&(w(-1.15,-.1,-1.95,-.25),s.position.set(Math.sin(te*58)*.035*A,0,-.3*A),s.rotation.x=-.1*A,s.scale.set(1+.05*A,1-.12*A,1),l.rotation.set(.12*A,Math.sin(te*5)*.12*A,Math.sin(te*47)*.02*A),l.position.y=1.4-.07*A,c.rotation.x=-.5*A,xe(A)),C==="surprised"){let x=B<.42?Math.sin(B/.42*Math.PI):0;w(-.35,1.25,-.5,.5),s.position.y=x*.85,s.scale.set(1-x*.06,1+x*.1+.03*A,1-x*.06),se.rotation.x=x*.4,Ee.rotation.x=-x*.4,l.rotation.set(-.16*A,0,.08*A),c.rotation.x=.4*A,xe(-A*1.2)}if(C==="angry"){w(.25,.62,-.55,-1.35),l.rotation.set(.12*A,Math.sin(B*12)*.22*A*Math.max(0,1.5-B),0);let x=Math.max(0,Math.sin(B*12));Ee.rotation.x=-x*.75*A,s.rotation.x=.07*A,s.position.y=(1-x)*.02,c.rotation.y=Math.sin(te*11)*.6*A,xe(A*.7)}C==="tired"&&(w(.08,.06,-.12,0),l.rotation.set(.3*A,0,Math.sin(B*2.2)*.12*A),l.position.y=1.4-.05*A,s.rotation.set(.09*A,ne,Math.sin(B*2.2)*.05*A),s.scale.y=1-.05*A,c.rotation.x=-.35*A,xe(A*.9)),yt(C==="scared"?0:A)},Se.act=(C,A,B,te,ne=null)=>{Fe=!0;let w=s.rotation,x=s.position,z=Math.sin,ie=Math.abs;ne!==null&&w.set(0,ne,0);let Z=(W,ce,N,Y,oe)=>{let he=W>0?Q:ae,Me=W>0?Pe:Ie;he.rotation.x=ut(he.rotation.x,ce,A),he.rotation.y=0,he.rotation.z=ut(he.rotation.z,N*W,A),Me.rotation.x=ut(Me.rotation.x,Y,A),Me.rotation.z=ut(Me.rotation.z,oe*W,A)},de=(...W)=>{Z(1,...W),Z(-1,...W)},le=(W,ce=0,N=0)=>{l.rotation.x=ut(l.rotation.x,W,A),l.rotation.y=ut(l.rotation.y,ce,A),l.rotation.z=ut(l.rotation.z,N,A)},F=W=>{A>.25&&X(W)};if(C==="wave"){let W=z(B*11);Z(-1,0,2.15,0,.35+W*.5),Z(1,.1,.35,-.5,-.4),le(-.05,0,.13+W*.04),x.y+=ie(z(B*5.5))*.1*A,c.rotation.y=W*.4*A,xe(-A),F("glad")}if(C==="bow"){let W=tt(B,.1,.65)*(1-tt(B,1.45,2.05));Z(-1,-.55,-.1,-1.55,-.75),Z(1,.55,.45,-.4,0),$e(W*.62*A),l.rotation.x=W*.62*A,Ee.rotation.x=W*.4*A,c.rotation.x=-W*.4,h.rotation.x=-W*.8,xe(W*.5),F(W>.5?"shut":"glad")}if(C==="turn"){let W=tt(B,.08,1.6),ce=z(W*Math.PI);w.y+=W*it*2,de(-.1,1.15+ce*.45,0,.25),x.y+=ce*.35*A,w.z+=z(W*it*2)*.05,Ee.rotation.x=ce*.8,h.rotation.x=-ce*1.3,c.rotation.x=ce*.6,xe(-ce),F("happy")}if(C==="dance"){let W=B*2.2,ce=z(W*Math.PI),N=Math.floor(W/4)%4,Y=ie(ce);x.y+=Y*.24*A,x.x+=ce*.24*A,w.z+=ce*-.09*A,le(-.06,ce*.22,ce*.16),o.rotation.y=-ce*.24*A,N===0?(Z(1,-.2,1.35+ce*1,-.3,.5),Z(-1,-.2,1.35-ce*1,-.3,.5)):N===1?de(-1.15+ce*.35,.25,-1.1-z(W*it)*.55,-.3):N===2?(Z(1,0,2.3+ce*.5,0,.2),Z(-1,0,2.3-ce*.5,0,.2)):(w.y+=tt(W%4/4,.05,.95)*it,de(0,1.7,0,.7)),se.rotation.x=-Math.max(0,ce)*.75*A,Ee.rotation.x=-Math.max(0,-ce)*.75*A,c.rotation.y=z(W*Math.PI)*.6*A,h.rotation.set(-Y*.5,0,ce*.35),xe(-Y),F(N%2?"glad":"happy")}if(C==="clap"){let W=z(B*16);de(-1.12,.05,-.75,-.62+W*.24),x.y+=ie(z(B*8))*.09*A,le(-.06,0,z(B*8)*.08),c.rotation.y=W*.3,xe(-A),F("happy")}if(C==="laugh"){let W=ie(z(B*12));de(-.55,.28,-1.35,-.85),$e((-.1+W*.07)*A),le(-.32+W*.12,0,z(B*3)*.1),x.y+=W*.07*A,c.rotation.y=z(B*12)*.3,xe(-A*.6),F("happy")}if(C==="cry"){let W=z(B*15);Z(1,-1.32,.02,-1.95,-.38+W*.1),Z(-1,-1.32,.02,-1.95,-.38-W*.1),$e(.14*A),le(.3,z(B*5)*.1,0),x.y+=ie(z(B*7))*.03,s.scale.y*=1-.03*A,c.rotation.x=-.5*A,xe(A*1.1),F("sad")}if(C==="think"&&(Z(-1,-1.12,-.12,-1.98,-.12),Z(1,-.5,.1,-1.4,-1),le(-.1,.2+z(B*1.4)*.12,.17),w.z+=z(B*1.4)*.03*A,Ee.rotation.x=ie(z(B*7))*-.16*A,c.rotation.y=z(B*2.4)*.3,xe(Math.max(0,z(B*3))*.4),F("think")),(C==="sit"||C==="sleep")&&(C==="sleep"?(x.y+=.42*A,x.x+=1.25*A,w.z+=1.5*A,se.rotation.x=-.55*A,Ee.rotation.x=-.3*A,de(-1.05,-.12,-1.9,-.3),le(.12,0,-.1),s.scale.x*=1+z(B*1.9)*.018,c.rotation.y=.3,xe(A*.6),F("sleep")):(x.y-=.5*A,se.rotation.x=(-1.5+z(B*3.2)*.12)*A,Ee.rotation.x=(-1.5-z(B*3.2)*.12)*A,se.rotation.z=.16*A,Ee.rotation.z=-.16*A,de(-.55,.3,-.35,-.2),le(-.05,z(B*.9)*.25,z(B*1.6)*.09),c.rotation.x=.35*A,F(B%3.4<.14?"shut":""))),C==="sing"){let W=z(B*4.2);Z(-1,-.72,.05,-1.55,-.85),Z(1,-.35,1.25+W*.3,-.2,.35),le(-.2,W*.18,W*.14),w.z+=W*.06*A,x.y+=ie(W)*.06,c.rotation.y=W*.35,xe(-.5*A),F(z(B*9)>-.2?"sing":"happy")}if(C==="photo"){let W=tt(B,.1,.6)*(1-tt(B,1.9,2.4));de(-.42-W*1.4,.1,-1.28+W*.35,-.6+W*.15),t.prop==="camera"&&Ne.position.set(0,ut(ze.y,2.12,W),ut(ze.z,1.02,W)),le(0,0,W*.14),$e(W*.06),se.rotation.z=W*.12,Ee.rotation.z=-W*.12,F(W>.5?"shut":"glad")}if(C==="love"){let W=z(B*3.4);de(-.75,-.02,-1.6,-.75),le(.04,0,W*.17),w.z+=W*.05*A,x.y+=ie(W)*.05,c.rotation.y=z(B*9)*.4,xe(-.4*A),F("happy")}if(C==="pose"){let W=z(B*2.4);Z(-1,0,2.35,0,.6),Z(1,.2,.62,-.5,-1.35),le(-.05,0,.2+W*.03),w.z+=-.07*A,se.rotation.z=.2*A,c.rotation.y=W*.4,xe(-A),F("glad")}["sit","sleep","photo"].includes(C)||yt(["love","laugh"].includes(C)?0:A)},Se}var zv=.6,Bv=new Set(["happy","glad","sad","scared","surprised","angry","tired","think","sleep","sing","shut"]),nu={wave:.14,bow:1,dance:.62,clap:.1,laugh:.13,cry:.1,think:.6,sing:.3,photo:1.2,love:.3,pose:.3};function z0(e,t=.6){let r=Or.k;Or.k=t;try{let i=O0(e);return i.id=e,i.group=i.root,i}finally{Or.k=r}}var su={chef:(e,t)=>{e.cyl(0,.32,0,.42,.42,.34,t,{seg:16});for(let r=0;r<6;r++)e.ball(Math.sin(r*1.05)*.28,.76,Math.cos(r*1.05)*.28,.27,t,{det:2});e.ball(0,.86,0,.34,t,{det:2})},cap:(e,t)=>{e.ball(0,.27,-.03,.53,t,{ky:.72,det:3}),e.cyl(0,.27,.42,.36,.36,.05,t,{seg:18,rx:.2}),e.ball(0,.66,-.03,.05,t,{det:1})},hard:(e,t)=>{e.ball(0,.26,0,.58,t,{ky:.78,det:3}),e.cyl(0,.24,.05,.68,.68,.05,t,{seg:24}),e.box(0,.42,0,.12,.3,.9,t)},top:(e,t)=>{e.cyl(0,.36,0,.66,.66,.05,t,{seg:24}),e.cyl(0,.38,0,.4,.44,.62,t,{seg:20}),e.cyl(0,.41,0,.415,.42,.12,"#d2323f",{seg:20})},wide:(e,t)=>{e.cyl(0,.32,0,.92,.92,.05,t,{seg:26}),e.ball(0,.4,0,.46,t,{ky:.72,det:3}),e.cyl(0,.36,0,.475,.465,.09,"#8d1f33",{seg:20})},crown:(e,t)=>{e.cyl(0,.38,0,.36,.4,.2,t,{seg:18});for(let r=0;r<7;r++){let i=r*.8976;e.cone(Math.sin(i)*.36,.55,Math.cos(i)*.36,.1,.24,t,{seg:5}),e.ball(Math.sin(i)*.38,.8,Math.cos(i)*.38,.045,r%2?"#d2323f":"#3f7fc4",{det:1})}},helm:(e,t)=>{e.ball(0,.18,-.05,.62,t,{ky:.88,det:3}),e.box(0,.56,.02,.1,.24,.9,t);for(let r of[-1,1])e.box(r*.55,-.32,.02,.1,.62,.5,t)},fire:(e,t)=>{e.ball(0,.26,0,.58,t,{ky:.82,det:3}),e.cyl(0,.22,-.08,.74,.74,.05,t,{seg:24}),e.box(0,.44,.5,.22,.24,.06,"#f6c93f",{rx:-.35})},santa:(e,t)=>{e.cyl(0,.26,0,.56,.56,.16,"#ffffff",{seg:20}),e.cone(.03,.4,-.02,.5,.8,t,{seg:18,rz:-.12}),e.ball(.13,1.18,-.02,.13,"#ffffff",{det:2})},gnome:(e,t)=>{e.cone(0,.24,-.02,.58,1.05,t,{seg:18})},wizard:(e,t)=>{e.cyl(0,.33,0,.8,.8,.04,t,{seg:24}),e.cone(0,.35,-.02,.5,1.05,t,{seg:18});for(let[r,i]of[[-.12,.6],[.14,.76],[0,.98]])e.ball(r,i,.36-(i-.35)*.34,.055,"#f6c93f",{det:0})},nurse:(e,t)=>{e.box(0,.42,.06,.66,.24,.36,t),e.box(0,.5,.245,.2,.06,.02,"#d2323f"),e.box(0,.43,.245,.06,.2,.02,"#d2323f")},pilot:(e,t)=>{e.cyl(0,.34,0,.5,.62,.2,t,{seg:20}),e.cyl(0,.3,0,.51,.51,.09,"#23262c",{seg:20}),e.cyl(0,.26,.36,.34,.34,.04,"#23262c",{seg:16,rx:.25}),e.ball(0,.45,.57,.07,"#f6c93f",{det:1})},pirate:(e,t)=>{e.slab([[-.86,.3],[0,.18],[.86,.3],[.44,.72],[0,.86],[-.44,.72]],.22,.34,t),e.slab([[-.86,.3],[0,.18],[.86,.3],[.44,.72],[0,.86],[-.44,.72]],-.36,-.24,t),e.ball(0,.36,0,.44,t,{ky:.7,det:2}),e.ball(0,.54,.36,.11,"#fbfaf5",{det:2}),e.box(0,.4,.35,.34,.05,.03,"#fbfaf5",{rz:.4}),e.box(0,.4,.35,.34,.05,.03,"#fbfaf5",{rz:-.4})},beret:(e,t)=>{e.ball(.06,.46,-.05,.6,t,{ky:.34,rz:-.16,det:3}),e.cyl(.1,.62,-.05,.03,.03,.12,t,{seg:6})},bow:(e,t)=>{for(let r of[-1,1])e.ball(r*.15,.55,.12,.17,t,{ky:.7,kz:.4,rz:r*.5,det:2});e.ball(0,.55,.16,.07,t,{det:1})},flower:(e,t)=>{for(let r=0;r<6;r++)e.ball(.32+Math.cos(r*1.05)*.1,.42+Math.sin(r*1.05)*.1,.32,.075,t,{kz:.5,det:1});e.ball(.32,.42,.36,.06,"#f6c93f",{det:1})},scarf:(e,t)=>{e.ball(0,.1,-.13,.64,t,{ky:.95,det:3}),e.ball(0,-.5,.3,.16,t,{det:1})},veil:(e,t)=>{e.ball(0,.1,-.16,.62,t,{ky:.98,det:3}),e.box(0,-1.35,-.62,1.1,1.6,.08,t,{rx:-.08});for(let r=-2;r<=2;r++)e.ball(r*.16,.6-Math.abs(r)*.05,.26,.08,r%2?"#f2a3b8":"#ffffff",{det:1})},space:(e,t)=>{e.ring(0,0,.12,.66,.09,t,{seg:26}),e.ball(0,.04,-.17,.72,t,{kz:.62,det:3}),e.cyl(0,-.64,0,.44,.4,.16,t,{seg:18})},phones:(e,t)=>{e.ring(0,.06,0,.62,.05,t,{seg:18,arc:Math.PI});for(let r of[-1,1])e.ball(r*.62,.02,.02,.17,t,{kx:.6,det:2})},beard:(e,t)=>{for(let[r,i,a]of[[0,-.56,.22],[-.2,-.47,.19],[.2,-.47,.19],[-.36,-.34,.15],[.36,-.34,.15],[0,-.74,.15]])e.ball(r,i,.33-Math.abs(r)*.3,a,t,{kz:.7,det:2});for(let r of[-1,1])e.ball(r*.11,-.19,.5,.1,t,{ky:.5,rz:-r*.3,det:1})}},F0=new Map,ps=null;function Hv(e,t){let[r,i,a="stand",...n]=e,s=en[r];if(!s)throw new Error(`no such neighbour: ${r}`);let o=n.includes("own"),l={id:r,pose:a,mood:null,hats:[],mono:null,own:o},c={...s,prop:"book"};o?c.prop=s.prop:(c.hat=(s.hat?.[0]==="bow",null),c.scarf=null),i&&i!=="_"&&(c.coat=t(i),c.dark=`#${new He(c.coat).multiplyScalar(.62).getHexString()}`);for(let h of n){if(h==="own")continue;let[d,u]=h.split(":");if(u===void 0){if(!Bv.has(d))throw new Error(`no such mood: ${d}`);l.mood=d}else if(d==="legs")c.pants=t(u);else if(d==="fur")c.fur=t(u);else if(d==="glass")c.glasses=t(u);else if(d==="scarf")c.scarf=[t(u),`#${new He(t(u)).lerp(new He("#ffffff"),.4).getHexString()}`];else if(d==="mono")l.mono=t(u);else if(su[d])l.hats.push([d,t(u)]);else throw new Error(`no such hat: ${d}`)}return{o:l,c}}function Gv(e,t){let r=(i,a,n,s)=>{for(let[o,l,c]of[[e.armL,e.armL.children[1],1],[e.armR,e.armR.children[1],-1]])o.rotation.set(i,0,a*c),l.rotation.set(n,0,s*c)};if(t==="run"){for(let i=0;i<46;i++)e.move(.03,.4,7.5);e.root.rotation.y=0;return}if(e.stand(.016,1.2,!1),t==="stand")r(.04,.2,-.3,0);else if(t==="up")r(0,2.4,0,.3),e.head.rotation.x=-.1;else if(t==="sit")e.legL.rotation.set(-1.45,0,.14),e.legR.rotation.set(-1.45,0,-.14),r(-.55,.12,-.75,-.1);else if(t==="lie")e.act("sleep",1,.4,1,0),e.root.position.x=0;else if(t==="bend")e.act("cry",1,.1,1,0),r(-.4,.06,-1.5,-.95);else if(t!=="hold"){if(nu[t]===void 0)throw new Error(`no such pose: ${t}`);e.act(t,1,nu[t],1,0)}}function ou(e,t){let r=e.join(" ");if(F0.has(r))return F0.get(r);let{o:i,c:a}=Hv(e,t),n=`~${r}`,s=Or.k;Or.k=.3,en[n]=a;let o;try{o=O0(n)}finally{delete en[n],Or.k=s}Gv(o,i.pose),i.mood&&o.wear(i.mood),i.own||(o.prop.visible=!1);let l=new Yt;l.add(o.root),l.scale.setScalar(zv),l.updateMatrixWorld(!0);let c={body:[],face:[]},h=m=>{if(m.visible){if(m.isMesh)if(ps||(ps={}),m.material.side===Lt)ps.edge=m.material;else{ps.skin=m.material;let v=m.geometry.clone();v.applyMatrix4(m.matrixWorld),c[m.castShadow?"body":"face"].push(v)}m.children.forEach(h)}};if(h(l),i.hats.length){let m=new yr({snow:0});m.m.copy(o.head.children[0].matrixWorld),i.hats.forEach(([g,p])=>su[g](m,p));let v=m.mesh(null).geometry;v.setIndex([...Array(v.attributes.position.count).keys()]),c.body.push(v)}o.root.traverse(m=>{m.isMesh&&m.geometry.dispose()});let d={},u=[1e9,-1e9,1e9,-1e9,1e9,-1e9],f=0;for(let m of["body","face"]){let v=Si(c[m]),g=v.attributes.position;f+=v.index.count/3;for(let p=0;p<g.count;p++)u[0]=Math.min(u[0],g.getX(p)),u[1]=Math.max(u[1],g.getX(p)),u[2]=Math.min(u[2],g.getY(p)),u[3]=Math.max(u[3],g.getY(p)),u[4]=Math.min(u[4],g.getZ(p)),u[5]=Math.max(u[5],g.getZ(p));if(i.mono){let p=new He(i.mono),b=v.attributes.color;for(let M=0;M<b.count;M++){let y=m==="face"?.55+.4*b.getX(M):.82+.2*b.getX(M);b.setXYZ(M,p.r*y,p.g*y,p.b*y)}}d[m]=v}return Object.assign(d,{box:u,tris:f}),F0.set(r,d),d}var Vv={w:"#fbfaf5",e:"#f3e6c8",k:"#23262c",d:"#4b515c",s:"#aab2bd",S:"#d5dae0",r:"#d2323f",R:"#8d1f33",o:"#ee8a2f",O:"#c25f1e",y:"#f6c93f",Y:"#d9a02e",g:"#5fa552",G:"#2f6b4b",l:"#a8cf5c",b:"#3f7fc4",B:"#234a7d",c:"#7cc6dc",C:"#3f97a3",v:"#8a62b0",V:"#5a3c80",p:"#f2a3b8",P:"#d9628a",n:"#9a6a3f",N:"#5e3d29",t:"#d8b98a",T:"#b98f5c",f:"#f0c4a0",F:"#c98f68"},O=(e,t="w")=>{let r=e===void 0||e==="_"?t:e;return Vv[r]||(r[0]==="#"?r:`#${r}`)},fe=(e,t=0)=>{let r=parseFloat(e);return Number.isFinite(r)?r:t},ms={shade:.14},H0={bottle(e,t,r="k",i="w",a=1){e.cyl(0,0,0,.16,.16,.42*a,O(t),{seg:10}),e.cyl(0,.42*a,0,.16,.06,.14,O(t),{seg:10}),e.cyl(0,.42*a+.13,0,.055,.055,.14,O(t),{seg:8}),e.cyl(0,.42*a+.26,0,.065,.065,.06,O(r),{seg:8}),i!=="_"&&e.cyl(0,.1,0,.167,.167,.2*a,O(i),{seg:10})},jar(e,t,r="r",i="w"){e.cyl(0,0,0,.2,.2,.4,O(t),{seg:10}),e.cyl(0,.4,0,.18,.18,.09,O(r),{seg:10}),i!=="_"&&e.box(0,.09,.16,.24,.2,.07,O(i))},can(e,t,r="w"){e.cyl(0,0,0,.17,.17,.42,O(t),{seg:12}),e.cyl(0,.1,0,.176,.176,.2,O(r),{seg:12}),e.cyl(0,.42,0,.15,.15,.02,O("s"),{seg:12})},pack(e,t,r="w",i=.42,a=.56,n=.2){i=fe(i,.42),a=fe(a,.56),n=fe(n,.2),e.box(0,0,0,i,a,n,O(t)),e.box(0,a*.3,n/2,i*.72,a*.4,.02,O(r))},carton(e,t,r="w"){e.box(0,0,0,.3,.5,.3,O(r)),e.box(0,.1,0,.31,.26,.31,O(t)),e.roof(0,.5,0,.3,.16,.3,O(r)),e.box(0,.62,0,.3,.09,.03,O(r))},bag(e,t,r="w"){e.box(0,0,0,.42,.46,.22,O(t)),e.box(0,.46,0,.4,.09,.08,O(t)),e.box(0,.14,.11,.26,.2,.02,O(r))},tote(e,t,r="n"){e.box(0,0,0,.52,.46,.2,O(t)),e.ring(0,.46,.07,.15,.022,O(r),{arc:Math.PI}),e.ring(0,.46,-.07,.15,.022,O(r),{arc:Math.PI})},tube(e,t,r="w"){e.cyl(0,0,0,.09,.09,.09,O(r),{seg:8}),e.cyl(0,.09,0,.11,.14,.42,O(t),{seg:8,sz:.09}),e.box(0,.5,0,.32,.06,.03,O(t))},cup(e,t,r="N"){e.cyl(0,0,0,.15,.2,.34,O(t),{seg:12}),e.cyl(0,.335,0,.175,.175,.015,O(r),{seg:12}),e.ring(.24,.18,0,.09,.028,O(t))},glass(e,t,r){e.cyl(0,0,0,.14,.18,.46,O("d8ecf2"),{seg:10}),e.cyl(0,.04,0,.15,.187,.34,O(t),{seg:10}),r&&e.cyl(.05,.2,0,.018,.018,.5,O(r),{rz:-.25,y:.42})},bowl(e,t,r="e"){e.cyl(0,0,0,.14,.32,.22,O(t),{seg:12}),e.cyl(0,.2,0,.29,.29,.035,O(r),{seg:12})},plate(e,t="w",r=.4){r=fe(r,.4),e.cyl(0,0,0,r*.65,r,.06,O(t),{seg:16}),e.cyl(0,.045,0,r*.72,r*.72,.02,O("eceae2"),{seg:16})},pot(e,t,r){e.cyl(0,0,0,.3,.3,.34,O(t),{seg:12}),r?e.cyl(0,.34,0,.27,.27,.01,O(r),{seg:12}):(e.cyl(0,.34,0,.31,.2,.07,O(t),{seg:12}),e.ball(0,.45,0,.05,O("k"),{det:0}));for(let i of[-1,1])e.box(i*.36,.2,0,.14,.05,.1,O("k"))},fruit(e,t,r=1,i=1,a="g"){r=fe(r,1),i=fe(i,1),e.ball(0,.3*i,0,.3,O(t),{kx:r,ky:i,kz:r,det:2}),a!=="_"&&(e.cyl(0,.58*i,0,.02,.02,.12,O("N"),{seg:5}),e.ball(.09,.62*i,0,.09,O(a),{ky:.3,kz:.5,det:0,rz:.4}))},root(e,t,r="g",i=.6,a=.14){i=fe(i,.6),a=fe(a,.14),e.cone(0,0,0,a,i,O(t),{rx:Math.PI,y:i/2,seg:8});for(let n=0;n<4;n++)e.cone(Math.sin(n*1.6)*.05,i,Math.cos(n*1.6)*.05,.04,.26,O(r),{seg:4,rz:Math.sin(n*1.6)*-.3,rx:Math.cos(n*1.6)*.3,y:i+.1})},heap(e,t,r=7,i=.11){r=fe(r,7),i=fe(i,.11);for(let a=0;a<r;a++){let n=a*2.4,s=Math.sqrt(a/r)*i*2.6;e.ball(Math.sin(n)*s,i*(a<r*.4?1.9:.9),Math.cos(n)*s,i,O(t),{det:1})}},loaf(e,t,r=.6,i=.3,a=3){r=fe(r,.6),i=fe(i,.3),e.ball(0,i*.55,0,.5,O(t),{kx:r,ky:i*1.1,kz:.42,det:2});for(let n=0;n<fe(a,3);n++)e.box((n-(a-1)/2)*r*.25,i*1.02,0,.03,.04,.2,O("e"),{ry:.5})},cake(e,t,r="w",i="r"){e.cyl(0,0,0,.36,.36,.13,O(t),{seg:16}),e.cyl(0,.13,0,.36,.36,.05,O(r),{seg:16}),e.cyl(0,.18,0,.36,.36,.13,O(t),{seg:16}),e.cyl(0,.31,0,.375,.375,.05,O(r),{seg:16});for(let a=0;a<6;a++)e.ball(Math.sin(a*1.05)*.24,.4,Math.cos(a*1.05)*.24,.05,O(i),{det:0})},slice(e,t,r="w",i="w"){e.slab([[-.28,0],[.28,0],[0,.6]],0,.14,O(t),{rx:-Math.PI/2,z:.25}),e.slab([[-.28,0],[.28,0],[0,.6]],0,.06,O(r),{rx:-Math.PI/2,z:.25,y:.14}),e.slab([[-.28,0],[.28,0],[0,.6]],0,.1,O(t),{rx:-Math.PI/2,z:.25,y:.2}),e.slab([[-.29,0],[.29,0],[0,.62]],0,.05,O(i),{rx:-Math.PI/2,z:.26,y:.3})},book(e,t,r="e",i=.12){i=fe(i,.12),e.box(0,0,0,.46,.62,i,O(t)),e.box(.02,.03,0,.46,.56,i*.7,O(r)),e.box(0,.36,i/2,.3,.09,.015,O(r))},sheet(e,t="w",r="s",i=.46,a=.62){i=fe(i,.46),a=fe(a,.62),e.box(0,0,0,i,a,.03,O(t));for(let n=0;n<5;n++)e.box(n===4?-i*.13:0,a*(.82-n*.15),.017,i*(n===4?.45:.72),a*.035,.012,O(r))},screen(e,t,r,i="c",a="k"){t=fe(t,1),r=fe(r,.6),e.box(0,0,0,t,r,.07,O(a)),e.box(0,r*.07,.035,t*.9,r*.86,.015,O(i),{shade:0})},frame(e,t="Y",r="c",i=.8,a=.62){i=fe(i,.8),a=fe(a,.62),e.box(0,0,0,i,a,.06,O(t)),e.box(0,a*.09,.03,i*.84,a*.82,.02,O(r),{shade:.05})},note(e,t,r="k",i="e",a=.8,n=.5){a=fe(a,.8),n=fe(n,.5),e.box(0,0,0,a+.06,n+.06,.05,O("n")),e.sign(t.replace(/_/g," "),0,n/2+.03,.03,a,n,O(r),O(i))},chair(e,t,r){e.box(0,.42,0,.46,.06,.44,O(r||t)),e.box(0,.48,-.2,.46,.55,.05,O(t));for(let i of[-.19,.19])for(let a of[-.18,.18])e.box(i,0,a,.05,.42,.05,O(t))},desk(e,t,r=1.3,i=.72,a){r=fe(r,1.3),i=fe(i,.72),e.box(0,i,0,r,.07,.68,O(t));for(let n of[-1,1])for(let s of[-.26,.26])e.box(n*(r/2-.07),0,s,.07,i,.07,O(a||t))},sofa(e,t,r=1.5){r=fe(r,1.5),e.box(0,.1,0,r,.34,.7,O(t)),e.box(0,.4,-.26,r,.46,.2,O(t));for(let i of[-1,1])e.box(i*(r/2),.05,0,.18,.58,.72,O(t));e.box(0,.44,.06,r*.86,.08,.5,O("e"))},bed(e,t,r=1,i="w"){r=fe(r,1),e.box(0,.14,0,r,.2,1.5,O("n")),e.box(0,.32,.02,r*.95,.16,1.4,O("w")),e.box(0,.36,.26,r*.99,.17,.96,O(t)),e.box(0,.1,-.76,r+.06,.8,.08,O("n"));for(let a of r>1.2?[-r/4,r/4]:[0])e.ball(a,.54,-.5,.26,O(i),{ky:.35,kz:.6})},cabinet(e,t,r=.9,i=1.7,a=2,n=.5){r=fe(r,.9),i=fe(i,1.7),n=fe(n,.5);let s=fe(a,2);e.box(0,0,0,r,i,n,O(t));for(let o=0;o<s;o++){let l=(o-(s-1)/2)*(r/s);e.box(l,.06,n/2,r/s-.05,i-.12,.03,O(t),{shade:.02}),e.ball(l+(o<s/2?1:-1)*(r/s)*.34,i*.5,n/2+.05,.035,O("Y"),{det:0})}},drawers(e,t,r=.9,i=.9,a=3){r=fe(r,.9),i=fe(i,.9),a=fe(a,3),e.box(0,0,0,r,i,.5,O(t));for(let n=0;n<a;n++)e.box(0,.05+n*((i-.05)/a),.25,r-.08,(i-.05)/a-.05,.03,O(t),{shade:.02}),e.box(0,.05+(n+.45)*((i-.05)/a),.28,.18,.035,.03,O("Y"))},lamp(e,t,r=1.4){r=fe(r,1.4),e.cyl(0,0,0,.18,.16,.05,O("d")),e.cyl(0,0,0,.025,.025,r,O("d"),{seg:6}),e.cyl(0,r-.1,0,.26,.15,.28,O(t),{seg:12,shade:0})},door(e,t,r=.86,i=1.9){r=fe(r,.86),i=fe(i,1.9),e.box(0,0,-.03,r+.16,i+.08,.08,O("e")),e.box(0,0,.03,r,i,.07,O(t));for(let a of[.18,.55])e.box(0,i*a,.075,r*.66,i*.3,.02,O(t),{shade:.4});e.ball(r*.38,i*.48,.1,.045,O("Y"),{det:0})},window(e,t="c",r=.95,i=.95){r=fe(r,.95),i=fe(i,.95),e.box(0,0,0,r,i,.07,O("w"));for(let a of[-1,1])for(let n of[0,1])e.box(a*r*.23,.05+n*(i*.48),.035,r*.4,i*.42,.02,O(t),{shade:0});e.box(0,-.05,.06,r+.12,.06,.18,O("w"))},shirt(e,t,r=.3,i="_",a){r=fe(r,.3),e.slab([[-.26,0],[.26,0],[.27,.62],[.1,.7],[0,.62],[-.1,.7],[-.27,.62]],-.07,.07,O(t));for(let n of[-1,1])e.box(n*(.27+r*.32),.62-r*.95,0,.17,r,.13,O(t),{rz:n*.55});if(i!=="_")if(a==="zip")e.box(0,0,.07,.035,.62,.02,O(i));else if(a==="stripe")for(let n=0;n<4;n++)e.box(0,.06+n*.15,.07,.52,.06,.012,O(i));else for(let n=0;n<4;n++)e.ball(0,.08+n*.14,.08,.025,O(i),{det:0});if(a==="collar"||a==="tie")for(let n of[-1,1])e.box(n*.07,.58,.07,.12,.07,.03,O("w"),{rz:n*.6});a==="tie"&&e.slab([[-.035,.55],[.035,.55],[.06,.2],[0,.12],[-.06,.2]],.07,.1,O("r"))},pants(e,t,r=.7){r=fe(r,.7),e.box(0,r,0,.44,.16,.16,O(t));for(let i of[-1,1])e.box(i*.12,0,0,.19,r+.03,.15,O(t),{rz:i*.05});e.box(0,r+.11,0,.45,.05,.17,O(t),{shade:.5})},dress(e,t,r=.8,i="_"){r=fe(r,.8),e.cyl(0,0,0,.36,.14,r*.62,O(t),{seg:10,sz:.2}),e.cyl(0,r*.6,0,.14,.19,r*.36,O(i==="_"?t:i),{seg:8,sz:.1});for(let a of[-1,1])e.box(a*.11,r*.92,0,.04,.16,.04,O(i==="_"?t:i))},skirt(e,t,r=.45){r=fe(r,.45),e.cyl(0,0,0,.34,.2,r,O(t),{seg:10,sz:.2}),e.cyl(0,r,0,.2,.2,.06,O(t),{seg:10,sz:.12,shade:.5})},shoe(e,t,r=.16,i="w"){r=fe(r,.16);for(let a of[-.14,.14])e.box(a,0,.02,.19,.05,.5,O(i)),e.ball(a,.1,.14,.13,O(t),{kx:.72,ky:.7,kz:1.05,det:1}),e.box(a,.05,-.11,.18,r,.24,O(t))},wheel(e,t=.2,r="s"){t=fe(t,.2),e.cyl(0,0,0,t,t,.12,O("k"),{rx:Math.PI/2,y:t,seg:14}),e.cyl(0,0,0,t*.5,t*.5,.14,O(r),{rx:Math.PI/2,y:t,seg:10})},car(e,t,r="car",i){let a={car:1.5,taxi:1.5,van:1.7,truck:2,bus:2.3,jeep:1.45}[r]||1.5,n=r==="bus"?.95:r==="van"?.85:.4;if(r==="truck")e.box(.68,.18,0,.55,.85,.72,O(t)),e.box(.72,.62,0,.5,.34,.74,O("B"),{shade:0}),e.box(-.32,.18,0,1.4,1.02,.78,O(i||"w"));else if(r==="bus"||r==="van"){e.box(0,.16,0,a,n,.74,O(t));let s=r==="bus"?6:2;for(let o=0;o<s;o++)e.box((r==="bus"?-.9:.1)+o*(r==="bus"?.36:.45),.6,0,.29,.32,.755,O("cfe6f0"),{shade:0});i&&e.box(0,.34,0,a+.01,.12,.755,O(i))}else e.box(0,.16,0,a,.32,.7,O(t)),e.slab([[-.5,0],[.42,0],[.22,.32],[-.34,.32]],-.31,.31,O(t),{y:.47}),e.slab([[-.42,.03],[.32,.03],[.17,.27],[-.29,.27]],-.32,.32,O("cfe6f0"),{y:.47,shade:0}),r==="taxi"&&e.box(-.06,.79,0,.3,.12,.18,O("y")),i&&e.box(0,.28,0,a+.01,.09,.71,O(i));for(let s of[-a*.3,a*.31])for(let o of[-.33,.33])e.at(s,0,o,0,()=>H0.wheel(e,.17));e.box(a/2+(r==="truck"?-.04:0),.3,.22,.04,.09,.12,O("ffeeb0")),e.box(a/2+(r==="truck"?-.04:0),.3,-.22,.04,.09,.12,O("ffeeb0"))},quad(e,t,r="e",i=.35,a=.1,n="point",s="thin",o=.12,l=1){i=fe(i,.35),a=fe(a,.1),o=fe(o,.12),l=fe(l,1);let c=O(t),h=i+.2*l;e.ball(0,h,0,.26*l,c,{kx:1.55,ky:.95,kz:.95,det:2}),e.ball(0,h-.06,0,.24*l,O(r),{kx:1.35,ky:.9,kz:.9,det:1});for(let f of[-.24,.24])for(let m of[-.12,.12])e.cyl(f*l,0,m*l,.055*l,.07*l,i+.08,c,{seg:7});let d=.36*l+a*.32,u=h+.16+a;a>.15&&e.cyl(0,0,0,.1*l,.08*l,a+.24,c,{seg:8,x:(.3*l+d)/2,y:(h+u)/2,rz:-.32}),e.ball(d,u,0,.19,c,{det:2}),e.ball(d+.13+o*.4,u-.05,0,.09+o*.18,O(r),{kx:1+o*2.2,det:1}),e.ball(d+.2+o,u-.02,0,.035,O("k"),{det:0});for(let f of[-1,1])e.ball(d+.12,u+.06,f*.1,.028,O("k"),{det:1}),n==="round"&&e.ball(d-.04,u+.17,f*.13,.07,c,{det:1}),n==="point"&&e.cone(d-.03,u+.13,f*.1,.06,.15,c,{seg:5}),n==="long"&&e.ball(d-.05,u+.3,f*.07,.06,c,{ky:3,det:1}),n==="flap"&&e.ball(d-.04,u+.02,f*.19,.08,O(t),{ky:1.5,kz:.45,det:1}),n==="horn"&&(e.cone(d-.02,u+.13,f*.1,.035,.2,O("e"),{seg:5,rx:f*.5}),e.ball(d-.06,u+.08,f*.19,.055,c,{kz:1.5,ky:.6,det:1}));s==="thin"&&e.cyl(0,0,0,.025,.018,.4,c,{seg:5,x:-.46*l,y:h+.05,rz:.7}),s==="bushy"&&e.ball(-.52*l,h+.12,0,.12,c,{kx:1.7,ky:1,rz:-.6,det:1}),s==="short"&&e.ball(-.4*l,h+.08,0,.06,O(r),{det:1})},bird(e,t,r=t,i="o",a=0,n=.12,s=.2){a=fe(a),n=fe(n,.12),s=fe(s,.2);let o=n+.2;e.ball(0,o,0,.21,O(t),{kx:1.35,det:2});for(let l of[-1,1])e.ball(-.03,o+.02,l*.18,.15,O(r),{kx:1.4,ky:.75,kz:.3,det:1}),e.cyl(.02,0,l*.07,.016,.016,n+.05,O(i),{seg:4}),e.box(.05,0,l*.07,.11,.015,.06,O(i));a&&e.cyl(.24,o+.05,0,.055,.05,a+.1,O(t),{seg:7}),e.ball(.25,o+.2+a,0,.125,O(t),{det:2}),e.cone(.36,0,0,.045,.16,O(i),{seg:5,rz:-Math.PI/2,x:.43,y:o+.19+a});for(let l of[-1,1])e.ball(.32,o+.25+a,l*.075,.024,O("k"),{det:1});e.box(-.33-s/3,o+.03,0,s+.1,.04,.15,O(r),{rz:-.25})},fish(e,t,r=t,i=1,a=.24){i=fe(i,1),a=fe(a,.24),e.ball(0,a,0,.22,O(t),{kx:1.6*i,kz:.55,det:2}),e.slab([[0,0],[-.24,.17],[-.17,0],[-.24,-.17]],-.02,.02,O(r),{x:-.3*i,y:a}),e.slab([[-.13,0],[.12,0],[-.08,.15]],-.02,.02,O(r),{y:a+.18});for(let n of[-1,1])e.ball(.24*i,a+.05,n*.09,.027,O("k"),{det:1})},bug(e,t,r="_",i=6,a=1){a=fe(a,1),e.ball(-.05,.2,0,.17,O(t),{kx:1.3*a,ky:.85,det:2}),e.ball(.23*a,.2,0,.1,O("k"),{det:1});for(let n of[-1,1]){for(let s=0;s<fe(i,6)/2;s++)e.cyl(0,0,0,.014,.014,.26,O("k"),{seg:4,x:-.14+s*.13,y:.1,z:n*.18,rx:n*.7});e.cyl(0,0,0,.01,.01,.18,O("k"),{seg:4,x:.32*a,y:.32,z:n*.06,rz:-.5}),r!=="_"&&e.ball(-.06,.36,n*.16,.15,O(r),{kx:1.3,ky:.25,rx:-n*.5,det:1})}},tree(e,t="leaf",r="g",i=1){if(i=fe(i,1),t==="fir"){e.cyl(0,0,0,.09,.07,.3,O("N"));for(let a=0;a<4;a++)e.cone(0,(.22+a*.3)*i,0,(.48-a*.1)*i,.5*i,O(r),{seg:9,shade:.35})}else if(t==="palm"){for(let a=0;a<5;a++)e.cyl(a*.035,a*.24,0,.08,.065,.26,O("n"));for(let a=0;a<7;a++)e.ball(.16+Math.sin(a*.9)*.3,1.2,Math.cos(a*.9)*.3,.3,O(r),{ky:.14,kx:.4,ry:a*.9,rx:.35,det:1})}else{e.cyl(0,0,0,.1,.06,.7,O(t==="birch"?"w":"N"),{seg:7});for(let a=0;a<6;a++)e.ball(Math.sin(a*2.4)*.22,.8+a*.09,Math.cos(a*2.4)*.22,.28,O(r),{det:1,shade:.3})}},flower(e,t,r="y",i=6,a=1){a=fe(a,1),e.cyl(0,0,0,.02,.018,.55,O("G"),{seg:5}),e.ball(.1,.22,0,.12,O("g"),{ky:.25,kz:.45,rz:.6,det:0});let n=fe(i,6);for(let s=0;s<n;s++){let o=s/n*Math.PI*2;e.ball(Math.sin(o)*.12*a,.6+Math.cos(o)*.12*a,0,.085*a,O(t),{kz:.45,det:1})}e.ball(0,.6,.03,.07*a,O(r),{det:1})},leaf(e,t,r=.2){r=fe(r,.2),e.slab([[0,0],[r,.2],[r*.8,.42],[0,.62],[-r*.8,.42],[-r,.2]],-.02,.02,O(t)),e.box(0,-.1,.02,.025,.6,.02,O("N"))},face(e,t,r="y"){e.cyl(0,0,0,.36,.36,.1,O(r),{rx:Math.PI/2,y:.36,seg:24});let i=(s,o,l,c,h="k")=>e.box(s,.36+o,.05,l,c,.03,O(h)),a=(s,o=.2,l="k")=>{for(let c=-2;c<=2;c++)e.box(c*.065,o+s*c*c*.022,.05,.075,.035,.03,O(l),{rz:s*c*.3})},n={happy:()=>{i(-.12,.05,.06,.1),i(.12,.05,.06,.1),a(1,.16)},sad:()=>{i(-.12,.05,.06,.08),i(.12,.05,.06,.08),a(-1,.22),e.ball(.17,.3,.07,.035,O("c"),{ky:1.5,det:1})},angry:()=>{for(let s of[-1,1])i(s*.12,.03,.07,.07),e.box(s*.12,.5,.06,.16,.035,.03,O("k"),{rz:s*.45});a(-1,.2)},wow:()=>{i(-.12,.07,.07,.11),i(.12,.07,.07,.11),e.ball(0,.22,.05,.07,O("k"),{kz:.4,ky:1.25,det:1})},tired:()=>{i(-.12,.05,.13,.03),i(.12,.05,.13,.03),e.ball(0,.21,.05,.045,O("k"),{kz:.4,det:1})},love:()=>{for(let s of[-1,1])e.slab([[0,-.08],[.08,.02],[.04,.07],[0,.035],[-.04,.07],[-.08,.02]],.05,.08,O("r"),{x:s*.13,y:.44});a(1,.16)},fear:()=>{i(-.12,.05,.1,.12,"w"),i(.12,.05,.1,.12,"w"),e.ball(-.12,.46,.08,.025,O("k"),{det:0}),e.ball(.12,.46,.08,.025,O("k"),{det:0});for(let s=-2;s<=2;s++)e.box(s*.06,.2+(s%2?.02:0),.05,.06,.03,.03,O("k"))},calm:()=>{i(-.12,.05,.06,.06),i(.12,.05,.06,.06),e.box(0,.2,.05,.2,.03,.03,O("k"))},sick:()=>{i(-.12,.05,.1,.03),i(.12,.05,.1,.03),a(-1,.22),e.cyl(0,0,0,.015,.015,.3,O("w"),{rz:1.2,x:.18,y:.22,z:.08})},proud:()=>{i(-.12,.06,.12,.03),i(.12,.06,.12,.03),a(1,.17),e.ball(-.2,.26,.05,.05,O("p"),{kz:.3,det:1}),e.ball(.2,.26,.05,.05,O("p"),{kz:.3,det:1})}};(n[t]||n.happy)()},star(e,t,r=.34){r=fe(r,.34);let i=[];for(let a=0;a<10;a++){let n=a/10*Math.PI*2,s=a%2?r*.45:r;i.push([Math.sin(n)*s,Math.cos(n)*s+r])}e.slab(i.reverse(),-.05,.05,O(t))},heart(e,t,r=.3){r=fe(r,.3),e.slab([[0,0],[r,r*1.05],[r*.95,r*1.55],[r*.5,r*1.8],[0,r*1.4],[-r*.5,r*1.8],[-r*.95,r*1.55],[-r,r*1.05]],-.07,.07,O(t))},flag(e,t,r,i,a="h"){e.cyl(-.42,0,0,.022,.022,.95,O("n"),{seg:6});let n=[t,r,i].filter(o=>o&&o!=="_"),s=n.length;n.forEach((o,l)=>a==="v"?e.box(-.4+.76/s*(l+.5),.42,0,.76/s,.5,.025,O(o)):e.box(-.02,.92-.5/s*(l+1),0,.76,.5/s,.025,O(o)))},house(e,t,r="r",i=1,a=.8){i=fe(i,1),a=fe(a,.8);let n=.42*i+.08;e.box(0,0,0,a,n,.6,O(t)),e.roof(0,n,0,a+.14,.36,.74,O(r)),e.box(0,0,.3,.16,.3,.02,O("N"));for(let s=0;s<i;s++)for(let o of[-.28,.28])e.box(o*a,.16+s*.42,.3,.14,.17,.02,O("ffe49a"),{shade:0})},coin(e,t,r="Y",i="N",a=.28){a=fe(a,.28),e.cyl(0,0,0,a,a,.06,O(r),{rx:Math.PI/2,y:a,seg:22}),t&&t!=="_"&&e.sign(t,0,a,.04,a*1.3,a*.8,O(i),O(r))},board(e,t,r="w",i="b",a=.7,n=.4){a=fe(a,.7),n=fe(n,.4),e.cyl(0,0,0,.03,.03,.9,O("s"),{seg:6}),e.box(0,.8,.03,a,n,.04,O(i)),e.sign(t.replace(/_/g," "),0,.8+n/2,.055,a*.9,n*.72,O(r),O(i))},tag(e,t){e.box(0,0,0,.44,.06,.44,O("s")),e.cyl(0,.05,0,.21,.21,.36,O("S"),{seg:14}),e.cyl(0,.41,0,.19,.19,.03,O(t),{seg:14,shade:0}),e.cyl(0,.14,0,.216,.216,.19,O(t),{seg:14,shade:0})},ballx(e,t,r=t,i=.27){i=fe(i,.27),e.ball(0,i,0,i,O(t),{det:2});for(let[a,n,s]of[[0,1,.3],[.8,.3,.55],[-.8,.3,.55],[.45,-.6,.65],[-.45,-.6,.65],[0,.15,1]])e.ball(a*i*.82,i+n*i*.82,s*i*.82,i*.27,O(r),{det:1})},tool(e,t,r=.6){r=fe(r,.6),e.cyl(0,0,0,.045,.04,r,O(t),{seg:7})},string(e,t,r="N",i=.6,a=1){a=fe(a,1),i=fe(i,.6);for(let[n,s]of[[.2,.24],[.47,.18]])e.cyl(0,0,0,s*a,s*a,.11,O(t),{rx:Math.PI/2,y:n*a,seg:16});e.cyl(0,0,0,.07*a,.07*a,.12,O("k"),{rx:Math.PI/2,y:.36*a,z:.005,seg:12}),e.box(0,.5*a,.05,.07,i,.05,O(r)),e.box(0,.5*a+i,.05,.13,.15,.05,O(r));for(let n of[-.015,.015])e.box(n,.12*a,.085,.006,i+.35*a,.006,O("S"))}},lu={b:(e,t,r)=>e.box(0,0,0,fe(t[0],.3),fe(t[1],.3),fe(t[2],.3),O(t[3]),{...ms,...r}),c:(e,t,r)=>e.cyl(0,0,0,fe(t[0],.2),fe(t[1],.2)||.002,fe(t[2],.3),O(t[3]),{...ms,seg:fe(t[4],12),...r}),n:(e,t,r)=>e.cone(0,0,0,fe(t[0],.2),fe(t[1],.3),O(t[2]),{...ms,seg:fe(t[3],10),...r}),o:(e,t,r)=>e.ball(0,0,0,fe(t[0],.2),O(t[1]),{kx:fe(t[2],1),ky:fe(t[3],1),kz:fe(t[4],1),det:fe(t[0])<.07?1:2,shade:.16,...r}),t:(e,t,r)=>e.ring(0,0,0,fe(t[0],.2),fe(t[1],.04),O(t[2]),{arc:fe(t[3],1)*Math.PI*2,seg:18,...r}),v:(e,t)=>e.roof(0,0,0,fe(t[0],.5),fe(t[1],.3),fe(t[2],.5),O(t[3]),t[4]||"x"),h:(e,t)=>e.hip(0,0,0,fe(t[0],.5),fe(t[1],.3),fe(t[2],.5),O(t[3])),g:(e,t,r)=>{let i=fe(t[0],.06),a=t.slice(2).map(s=>s.split(",").map(Number)),n=0;a.forEach((s,o)=>{let l=a[(o+1)%a.length];n+=s[0]*l[1]-l[0]*s[1]}),e.slab(n<0?a.reverse():a,-i/2,i/2,O(t[1]),{...ms,...r})},s:(e,t)=>e.sign(t[0].replace(/_/g," "),0,0,0,fe(t[1],.5),fe(t[2],.3),O(t[3],"k"),O(t[4],"w"))};function gs(e,t,r,i=0){for(let a of t.split(";")){let n=a.trim().split(/\s+/);if(!n[0])continue;let s=null,o=null,l=[];for(let d of n)d[0]==="@"&&d.length>1?s=d.slice(1).split(",").map(u=>fe(u)):d[0]==="~"&&d.length>1?o=d.slice(1).split(",").map(u=>fe(u)):l.push(d);let c=l.shift(),h=()=>{if(c==="who"){let u=ou(l,O);(e.people||=[]).push({f:u,m:e.m.clone()});return}if(c==="="){let u=r[l[0].replace(/_/g," ")];if(!u||i>3)throw new Error(`no such thing: ${l[0]}`);return gs(e,u,r,i+1)}let d=lu[c]?()=>lu[c](e,l):H0[c]?()=>H0[c](e,...l.map(u=>u==="_"?void 0:u)):null;if(!d)throw new Error(`no such form: ${c} in ${t}`);return d()};if(s||o){let d=e.m.clone(),[u=0,f=0,m=0,v=0,g=1]=s||[],p=new Ye().compose(new U(u,f,m),new Wt().setFromEuler(new Vt(...o||[0,0,0])),new U(g,g,g));v&&p.multiply(new Ye().makeRotationY(v)),e.m.multiply(p),h(),e.m.copy(d)}else h()}}var B0=new Map;function cu(e,t){if(B0.has(e))return B0.get(e);let r=new yr({snow:0});gs(r,t[e],t);let i=1e9,a=-1e9,n=1e9,s=-1e9,o=1e9,l=-1e9,c=r.p;for(let p=0;p<c.length;p+=3)i=Math.min(i,c[p]),a=Math.max(a,c[p]),n=Math.min(n,c[p+1]),s=Math.max(s,c[p+1]),o=Math.min(o,c[p+2]),l=Math.max(l,c[p+2]);let h=r.people||[],d=new U;for(let{f:p,m:b}of h)for(let M=0;M<8;M++)d.set(p.box[M&1],p.box[2+(M>>1&1)],p.box[4+(M>>2)]).applyMatrix4(b),i=Math.min(i,d.x),a=Math.max(a,d.x),n=Math.min(n,d.y),s=Math.max(s,d.y),o=Math.min(o,d.z),l=Math.max(l,d.z);let u=(i+a)/2,f=(o+l)/2;for(let p=0;p<c.length;p+=3)c[p]-=u,c[p+1]-=n,c[p+2]-=f;let m=new Ye().makeTranslation(-u,-n,-f),v=new _t;v.setAttribute("position",new We(c,3)),v.setAttribute("normal",new We(r.n,3)),v.setAttribute("color",new We(r.c,3));let g={geometry:v,signs:r.signs.map(p=>({...p,m:p.m.clone().premultiply(m)})),size:{w:a-i,h:s-n,d:l-o},tris:c.length/9+h.reduce((p,b)=>p+b.f.tris,0),people:h.map(p=>({f:p.f,m:p.m.premultiply(m)}))};return B0.set(e,g),g}var vs=(e,t,r=0)=>{let i=new yr({snow:r});return t(i),i.mesh(e)};function hu(e,t){return{cars:[0,1].map(i=>{let a=new Yt;a.add(vs(e,s=>{s.box(0,.25,0,3,.62,1.1,"#c8203f"),s.box(0,.87,0,3,.12,1.12,"#f6d27a"),s.box(0,.99,0,2.96,.78,1.06,"#fff3dc"),s.box(0,1.77,0,3.02,.14,1.12,"#c8203f"),s.box(0,1.9,0,2.5,.1,.7,"#d9d3c8",{snow:1});for(let o of[-.95,.95]){s.box(o,.06,0,.8,.22,.9,"#2d3138");for(let l of[-.5,.5])for(let c of[-.24,.24])s.cyl(0,0,0,.15,.15,.08,"#4b4f57",{x:o+c,y:.15,z:l,rx:Math.PI/2,seg:10})}i===0&&(s.box(0,2,0,.06,.62,.06,"#2d3138",{rz:.5,x:-.1}),s.box(.1,2.52,0,.7,.05,.05,"#2d3138",{rz:-.35}),s.box(.15,2.7,0,.06,.04,.8,"#2d3138"),s.ball(1.52,.55,0,.12,"#fff3c0",{det:1,shade:0})),i===0&&s.box(-1.7,.4,0,.5,.1,.2,"#2d3138")}));let n=new yr;for(let s of[-1,1])for(let o=0;o<5;o++)n.box(-1.18+o*.59,1.07,s*.54,.46,.56,.02,"#ffffff",{shade:0});for(let s of[-1,1])n.box(s*1.49,1.07,0,.02,.56,.8,"#ffffff",{shade:0});return a.add(n.mesh(t,{cast:!1,receive:!1})),a.scale.setScalar(1.12),a}),angle:.35,speed:.09,stop:0}}function uu(e){let t=new Yt;return t.add(vs(e,r=>{r.ball(0,.12,0,.36,"#ffffff",{ky:.62,kx:1.35}),r.ball(-.42,.26,0,.16,"#ffffff",{kx:1.4,ky:.7,rz:-.6}),r.cyl(0,0,0,.075,.06,.46,"#ffffff",{x:.42,y:.4,z:0,rz:-.35,seg:6}),r.cyl(0,0,0,.06,.055,.3,"#ffffff",{x:.46,y:.7,z:0,rz:.4,seg:6}),r.ball(.45,.84,0,.09,"#ffffff",{kx:1.25}),r.cone(0,0,0,.04,.16,"#ea7b27",{x:.62,y:.82,z:0,rz:-Math.PI/2,seg:5})})),t}function du(e,t){let r=new Yt,i=vs(e,n=>{n.ball(0,0,0,.13,t,{kx:1.9}),n.ball(.25,.05,0,.09,t),n.cone(0,0,0,.03,.12,"#4a4038",{x:.36,y:.05,z:0,rz:-Math.PI/2,seg:4}),n.box(-.32,-.02,0,.24,.03,.14,t)}),a=[-1,1].map(n=>vs(e,s=>s.box(0,0,n*.27,.22,.025,.52,t)));return r.add(i,...a),{group:r,wings:a}}function Wv(e=new Date){let t=e.getHours(),r=e.getMonth()+1,i=e.getDate(),a=e.getDay(),n=new Set(["",t>=5&&t<18?"day":"evening",["winter","spring","summer","autumn"][Math.floor(r%12/3)]]);return t>=5&&t<11&&n.add("morning"),a===1&&n.add("monday"),a===5&&n.add("friday"),(a===0||a===6)&&n.add("weekend"),r===12&&i>=20&&i<=26&&n.add("xmas"),(r===12&&i===31||r===1&&i<=6)&&n.add("newyear"),n}var kv=14;function fu(e,{random:t=Math.random,now:r=Wv}={}){let i=new Map,a=[];return function(s){let o=r(),l=e(s).filter(g=>o.has(g.when||""));if(!l.length)return null;let c=i.get(s),h=!c;c||i.set(s,c=new Set);let d=l.filter(g=>!c.has(g.text));if(!d.length){let g=[...c].pop();c.clear(),d=l.filter(p=>p.text!==g||l.length===1)}let u=d.filter(g=>!a.includes(g.text));if(u.length&&(d=u),h){let g=d.filter(p=>p.kind==="hello");g.length&&(d=g)}let f=g=>g.when?3:g.kind==="own"?2:1,m=t()*d.reduce((g,p)=>g+f(p),0),v=d.find(g=>(m-=f(g))<0)||d[d.length-1];return c.add(v.text),a.push(v.text),a.length>kv&&a.shift(),v}}var Xv=tr;return Su(jv);})();

const {T,Kit,seeded,facades,townhouse,bench,lampPost,awning,outer,tree,seasonOf,draw:drawShape,buildThing,friend,makeTram,makeSwan,makeBird,createChatter,CITY_STOCK}=WarsawKit;
const pools=CITY_WORDS;
// Warsaw is laid out by the existing named street graph, not by the City's circular sectors.
// All landmarks face the promenade. A point is the place to stand, not the centre of its building.
const PI = Math.PI,
  cream = '#fff1cc',
  wood = '#915643',
  jade = '#226966',
  tile = '#c34840',
  ink = '#303549'
const XY = {
  hala: [-43, -21],
  wola: [-50, -21],
  north: [-30, -30],
  saxon: [-30, -10],
  fountain: [-38, -7],
  castle: [-17, -14],
  column: [-11, -21],
  barbican: [-12, -30],
  westA: [-8, -30],
  eastA: [7, -30],
  spires: [24, -20],
  brick: [12, -20],
  shops: [12, -14],
  factory: [28, -7],
  praga: [16, -7],
  eastB: [14, 0],
  eastC: [17, 15],
  arena: [26, 5],
  swim: [30, 19],
  blue: [-50, -7],
  west: [-50, 5],
  rails: [-46, 14],
  bracka: [-43, 23],
  ring: [-36, 23],
  south: [-27, 23],
  film: [-39, 34],
  lane: [-33, 29],
  zlote: [-26, 11],
  slope: [-20, 7],
  royal: [-20, 0],
  church: [-20, -8],
  westB: [-4, 0],
  rooftop: [-16, 0],
  books: [-10, 10],
  quay: [0, 10],
  westC: [-1, 15],
  lane2: [-17, 15],
  garden: [-16, 23],
  trees: [-11, 28],
  water: [-9, 35],
  glass: [4, 36],
  walk: [-2, 36],
}
const xy = (i) => XY[approach(i)]
// Short paving bends go around the fronts of buildings. The save and route graph still use the same nodes.
const bends = {
  'rails bracka': [
    [-50, 14],
    [-50, 23],
  ],
  'rails ring': [[-36, 14]],
  'south zlote': [
    [-20, 23],
    [-20, 11],
  ],
  'castle column': [
    [-10, -14],
    [-10, -21],
  ],
  'hala saxon': [[-37, -10]],
  'hala north': [[-37, -21]],
  'westB books': [[-4, 10]],
  'rooftop books': [[-16, 10]],
  'zlote slope': [[-20, 11]],
  'garden trees': [[-16, 28]],
  'lane film': [[-33, 34]],
  'spires factory': [
    [35, -20],
    [35, -7],
  ],
  'eastB arena': [[17, 5]],
  'factory arena': [
    [35, -7],
    [35, 5],
  ],
  'west rails': [
    [-52, 6],
    [-52, 14],
  ],
}
const routePath = (keys) =>
  keys.flatMap((id, i) => {
    const next = keys[i + 1]
    if (!XY[id]) throw Error('Missing street ' + id)
    return [XY[id], ...(bends[id + ' ' + next] || bends[next + ' ' + id]?.slice().reverse() || [])]
  })
const mid = (z) => 4.8 + 0.148 * z + Math.sin(z * 0.207) * 1.24
const weights = {
  home: 1.04,
  cafe: 1.17,
  street: 1.17,
  market: 1.11,
  gym: 0.91,
  park: 1.24,
  library: 1.14,
  shop: 0.76,
  cinema: 1.24,
  river: 0.9,
}
function shop(k, id, rng) {
  const [col, dark, flag, label] = {
    florist: ['#e4a6a4', '#307458', '#e3839b', 'KWIACIARNIA'],
    bakery: ['#efb062', '#784c36', '#bf5d28', 'PIEKARNIA'],
    bistro: ['#78b6ac', '#194969', '#247d75', 'RESTAURACJA'],
  }[id]
  townhouse(k, { w: 4.9, d: 2.7, floors: 2, kind: 'curve', wall: col, roof: tile, door: 2 }, rng)
  k.box(0, 0, 1.36, 4.7, 1.6, 0.15, dark)
  for (const x of [-1.5, 1.5]) k.pane(x, 0.8, 1.46, 1.4, 0.85, cream, { always: true })
  k.box(0, 0, 1.46, 0.84, 1.45, 0.12, cream)
  k.pane(0, 0.92, 1.55, 0.57, 0.76, null, { always: true })
  awning(k, 0, 1.69, 1.5, 4.9, 0.85, cream, flag)
  k.box(0, 1.88, 1.4, 2.77, 0.5, 0.13, dark)
  k.sign(label, 0, 2.11, 1.5, 2.62, 0.39, cream, dark)
  for (const x of [-1.62, 1.62]) {
    k.box(x, 0.01, 2.1, 1.5, 0.51, 0.68, wood)
    k.box(x, 0.44, 2.1, 1.62, 0.09, 0.75, '#ffc471')
    for (let i = 0; i < 3; i++)
      k.at(
        x + 0.42 * (i - 1),
        0.54,
        2.1,
        0.4 * i,
        () => {
          drawShape(
            k,
            id === 'florist'
              ? ['róża', 'tulipan', 'stokrotka'].map((w) => CITY_STOCK[w])[i]
              : id === 'bakery'
                ? CITY_STOCK[['chleb', 'bułka', 'pączek'][i]]
                : CITY_STOCK[['sok', 'kawa', 'herbata'][i]],
            CITY_STOCK,
          )
        },
        id === 'florist' ? 1 : 0.61,
      )
  }
}
// The opposite bank of the tram line looks onto the side entrance of the cinema.
function cinemaMural(k) {
  const gold = '#efb454',
    red = '#c8203f',
    navy = '#1b344c'
  k.box(0, 3.32, -0.6, 4.84, 0.12, 2.24, gold)
  k.box(0, 3.45, -0.6, 4.8, 0.06, 2.21, cream)
  k.at(0, 0, -1.65, PI, () => {
    k.box(0, 0.1, 0.036, 4.54, 0.18, 0.1, gold)
    k.box(0, 2.08, 0.044, 4.45, 1.04, 0.12, navy)
    k.box(0.59, 2.18, 0.138, 2.38, 0.8, 0.084, red)
    k.sign('KINO', 0.59, 2.58, 0.2, 2.21, 0.67, cream, red)
    for (const y of [2.12, 3.03])
      for (let i = 0; i < 15; i++) k.box(i * 0.29 - 2.03, y, 0.12, 0.17, 0.073, 0.043, gold)
    const disc = (x, y, r, d, color) => k.cyl(0, 0, 0, r, r, 0.06, color, { x, y, z: d, seg: 22, rx: PI / 2 })
    disc(-1.32, 2.59, 0.66, 0.2, gold)
    disc(-1.32, 2.59, 0.56, 0.27, cream)
    disc(-1.32, 2.59, 0.098, 0.31, red)
    for (let i = 0; i < 5; i++) {
      const a = (2 * PI * i) / 5
      disc(-1.32 + 0.34 * Math.sin(a), 2.59 + 0.34 * Math.cos(a), 0.141, 0.32, navy)
    }
    for (const x of [-1.57, -0.55, 0.55, 1.57]) {
      k.pane(x, 1.05, 0.042, 0.76, 1.04, gold, { always: true })
      k.box(x, 0.46, 0.08, 0.91, 0.08, 0.12, cream)
    }
  })
  for (const side of [-1, 1])
    k.at(side * 2.35, 0, -0.6, (side * PI) / 2, () => {
      for (const x of [-0.78, 0, 0.78]) {
        k.box(x, 0.16, 0.03, 0.13, 2.93, 0.085, cream)
        k.box(x, 2.32, 0.08, 0.14, 0.56, 0.043, red)
      }
    })
}
function castle(k) {
  for (const x of [-3.6, -1.7, 1.7, 3.6]) {
    k.box(x, 0, 0, 1.96, 3, 2.5, '#dc7957')
    k.hip(x, 3, 0, 2.3, 1.1, 2.8, tile)
    for (const h of [0.65, 1.85, 2.62])
      for (const dx of [-0.42, 0.42]) k.pane(x + dx, h, 1.26, 0.38, h === 1.85 ? 0.75 : 0.37)
  }
  k.box(0, 0, 0, 1.94, 4.95, 3, '#da714e')
  for (const h of [1.65, 3, 4.87]) k.box(0, h, 0, 2.1, 0.16, 3.17, cream)
  k.box(0, 0, 1.52, 1.12, 1.57, 0.14, cream)
  k.box(0, 0, 1.6, 0.88, 1.36, 0.1, wood)
  k.pane(0, 2.4, 1.54, 0.59, 0.65)
  k.cyl(0, 0, 0, 0.61, 0.61, 0.13, ink, { y: 4, z: 1.54, seg: 22, rx: PI / 2 })
  k.cyl(0, 0, 0, 0.51, 0.51, 0.12, cream, { y: 4, z: 1.61, seg: 22, rx: PI / 2 })
  k.box(0.1, 4, 1.69, 0.27, 0.055, 0.04, ink)
  k.box(0, 4, 1.69, 0.045, 0.36, 0.04, ink)
  k.hip(0, 5, 0, 2.5, 1.27, 3.5, jade)
  k.cyl(0, 6, 0, 0.49, 0.42, 0.89, jade)
  k.ball(0, 6.99, 0, 0.63, jade, { ky: 0.8 })
  k.cone(0, 7.23, 0, 0.4, 1.47, jade)
  k.ball(0, 8.7, 0, 0.12, '#ffc543')
  for (const x of [-4.3, 4.3]) {
    k.cyl(x, 0.02, 2.06, 0.22, 0.16, 2.7, cream)
    k.ball(x, 2.78, 2.06, 0.29, '#ffc543')
  }
}
function tram(k) {
  // Raised canopy and stop sign. The tram itself runs on the line behind the shelter.
  for (const x of [-2.35, 2.35]) {
    k.cyl(x, 0, 0, 0.065, 0.065, 2.38, ink)
    k.box(x, 1.98, 0, 0.1, 0.18, 1.25, tile)
  }
  k.box(0, 2.29, 0, 5.25, 0.12, 1.5, tile)
  k.box(0, 2.22, 0, 4.98, 0.08, 1.41, cream)
  k.box(0.1, 1.73, 0.54, 3.9, 0.45, 0.07, ink)
  k.sign('9   •   ŚRÓDMIEŚCIE', 0.1, 1.96, 0.6, 3.72, 0.39, cream, ink)
  k.box(1.69, 0.55, 0.04, 0.77, 1.02, 0.08, cream)
  for (let i = 0; i < 5; i++) k.box(1.69, 0.67 + 0.16 * i, 0.1, 0.59, 0.046, 0.032, i === 4 ? tile : jade)
  bench(k, -0.55, 0, 0)
}
function waterFeature(k, id) {
  const pool = id === 'pool'
  k.box(0, 0.02, 0, 7.4, 0.28, 4.2, cream)
  k.box(0, 0.3, 0, 7, 0.035, 3.87, '#49bdd2')
  for (let j = 0; j < 4; j++) k.box(0.7 * Math.sin(j), 0.345, -1.5 + j, 1 + 0.32 * j, 0.012, 0.07, '#b5f0e9')
  if (pool) {
    for (const z of [-0.75, 0.75])
      for (let i = 0; i < 20; i++) k.box(-3.3 + i * 0.35, 0.35, z, 0.34, 0.08, 0.08, i % 2 ? tile : cream)
    k.box(0, 0, -2.35, 7.55, 2.42, 0.6, jade)
    k.sign('BASEN', 0, 1.8, -1.99, 2.05, 0.51, cream, jade)
    for (const x of [-3, 3]) k.pane(x, 1.37, -2, 1.1, 1.32)
  } else {
    for (const x of [-3.4, 0, 3.4]) {
      k.box(x, 0, 0, 2.69, 2.82, 2.6, '#82c4b8')
      k.hip(x, 2.82, 0, 3.5, 1.25, 3.1, '#297b76')
      for (const s of [-1, 1]) k.pane(x + 0.55 * s, 1.51, 1.34, 0.83, 2.2, cream)
    }
    k.ball(0, 3.36, 0, 1.58, '#89c6ba')
    k.cone(0, 4.72, 0, 0.23, 0.74, cream)
  }
}
function landmark(k, id, season, rng) {
  if (id === 'home') {
    for (let i = -1; i <= 1; i++) {
      k.at(i * 3.1, 0, -Math.abs(i) * 0.45, 0, () => {
        townhouse(
          k,
          {
            w: 3.05,
            d: 2.5,
            floors: i ? 2 : 3,
            wall: ['#e99978', '#f6c373', '#a4ccbd'][i + 1],
            kind: i ? 'step' : 'bell',
            trim: cream,
            roof: i ? tile : jade,
            door: 1,
            doorColor: jade,
          },
          rng,
        )
        for (const j of [1, 2].slice(0, i ? 1 : 2)) {
          k.box(0, j * 1.12 + 0.32, 1.51, 2.62, 0.12, 0.58, cream)
          for (const x of [-1.1, 0, 1.1]) k.box(x, j * 1.12 + 0.44, 1.76, 0.045, 0.34, 0.045, ink)
          k.box(0, j * 1.12 + 0.76, 1.76, 2.4, 0.04, 0.05, ink)
          for (const x of [-0.63, 0.66]) {
            k.box(x, j * 1.12 + 0.42, 1.64, 0.72, 0.18, 0.26, wood)
            for (const d of [-0.21, 0, 0.21])
              k.ball(x + d, j * 1.12 + 0.71, 1.64, 0.15, d ? '#f26178' : '#fff6b8', { det: 0 })
          }
        }
      })
    }
    k.box(0, 0, 1.64, 1.47, 0.15, 0.78, cream)
    k.box(0, 0, 1.93, 1.68, 0.09, 0.66, cream)
    awning(k, 0, 1.32, 1.35, 1.2, 0.62, cream, jade)
    k.sign('12', 0.56, 1, 1.37, 0.32, 0.28, cream, ink)
    bench(k, 2.54, 1.73)
    lampPost(k, -1.96, 2)
  } else if (id === 'street') castle(k)
  else if (id === 'tram') tram(k)
  else if (['pool', 'hall'].includes(id)) waterFeature(k, id)
  else if (['bakery', 'bistro', 'florist'].includes(id)) shop(k, id, rng)
  else if (id === 'river') {
    bench(k, -1.6, 1.6)
    lampPost(k, 1.44, 1.23)
    for (let i = 0; i < 4; i++) k.box(-1.7 + i * 1.2, 0.08, -0.9, 0.91, 0.76, 0.62, wood)
    k.cyl(0, 0.1, 0, 0.09, 0.09, 3.5, ink)
    k.sign('WISŁA', 0, 3, 0.14, 2.02, 0.52, cream, jade)
  } else {
    const b = {
      cafe: facades.kawiarnia,
      library: facades.biblioteka,
      park: facades.park,
      cinema: facades.kino,
      gym: outer.stadion,
      market: facades.targ,
      shop: outer.galeria,
    }[id]
    b(k, season, rng)
    if (id === 'cinema') cinemaMural(k)
    if (id === 'gym' || id === 'shop') k.signs.at(-1).text = id === 'gym' ? 'SIŁOWNIA' : 'BUTIK'
  }
}

function lightScene(scene) {
  const sun = new T.DirectionalLight('#fff0d6', 2.13)
  sun.position.set(-23, 46, 19)
  scene.add(new T.HemisphereLight('#fff4f5', '#ffdfd2', 1.72), sun)
  const fill = new T.DirectionalLight('#bbdeff', 0.51)
  fill.position.set(6, 5, -12)
  scene.add(fill)
  return sun
}
function line(k, a, b, fn) {
  const [x, z] = a,
    [X, Z] = b,
    L = Math.hypot(X - x, Z - z)
  k.at((x + X) / 2, 0, (z + Z) / 2, Math.atan2(z - Z, X - x), () => fn(L))
}
function road(k, a, b, bridge, cable) {
  line(k, a, b, (L) => {
    const w = bridge ? 2.54 : 2.86
    k.box(0, -0.077, 0, L + 0.06, 0.106, w, '#c79f81')
    k.box(0, 0.031, 0, L, 0.014, w - 0.25, bridge ? '#dec7ae' : '#f3d9b3', { snow: 0.6 })
    for (const z of [-1, 1]) k.box(0, 0.048, z * 0.88, L, 0.005, 0.044, '#caae8d')
    const n = Math.floor(L / 0.9)
    for (let i = 0; i < n; i++)
      k.box(-L / 2 + ((i + 0.5) * L) / n, 0.048, 0, 0.014, 0.004, w - 0.17, '#dabd9b')
    if (!bridge) return
    for (const z of [-1.12, 1.12]) {
      k.box(0, 0.07, z, L, 0.075, 0.11, jade)
      k.box(0, 0.57, z, L, 0.075, 0.11, jade)
      for (let i = 0; i <= n; i++) k.box(-L / 2 + (i * L) / n, 0.05, z, 0.063, 0.56, 0.063, jade)
      for (const x of [-0.24, 0.24]) {
        k.box(x * L, -0.64, z, 0.64, 0.92, 0.6, cream)
        if (!cable) lampPost(k, x * L, z)
        else {
          k.box(x * L, 0.18, z, 0.36, 4.52, 0.38, cream)
          for (let d = -3; d <= 3; d++)
            if (d) {
              const dx = d * L * 0.07,
                dy = 2.7 + 0.35 * Math.abs(d)
              k.box(x * L + dx / 2, 0.27, z, 0.042, Math.hypot(dx, dy), 0.045, cream, {
                rz: Math.atan2(dx, dy),
                y: 0.27 + dy / 2,
              })
            }
        }
      }
    }
  })
}
const walls = [
  '#e4ae61',
  '#ea8063',
  '#a1bca6',
  '#f8ce90',
  '#d7777d',
  '#8bb7b5',
  '#dfac8f',
  '#e7b661',
  '#f7d8b7',
  '#e6ceaf',
]
const roofs = ['#c4553e', '#9f4b39', '#c15f46', '#397c73', '#914c52']
function skyLine(k, rng) {
  // Palace of Culture silhouette, satellite towers and the pinnacles of the old town
  k.at(-32, 0, -1, 0, () => {
    for (const [w, y, h] of [
      [7, 0, 3.8],
      [5.3, 3.8, 1.4],
      [3.6, 5.2, 5],
      [2.65, 10.2, 1.25],
      [2, 11.45, 1.65],
    ]) {
      k.box(0, y, 0, w, h, w * 0.85, '#d7bf9c')
      for (let side = 0; side < 4; side++)
        k.at(0, y, 0, (side * PI) / 2, () => {
          const a = side % 2 ? w * 0.85 : w,
            b = side % 2 ? w : w * 0.85
          for (let x = -a / 2 + 0.24; x < a / 2 - 0.15; x += 0.5)
            k.box(x, 0.13, b / 2 + 0.02, 0.25, h - 0.22, 0.06, '#957168')
        })
      k.box(0, y + h - 0.12, 0, w + 0.18, 0.18, w * 0.85 + 0.18, cream)
    }
    k.hip(0, 13, 0, 2.38, 1.28, 2.38, jade)
    k.cone(0, 14.2, 0, 0.24, 2.9, cream)
  })
  for (let i = 0; i < 80; i++) {
    const h = 3 + rng() * 6,
      x = -75 + rng() * 135,
      z = -45 - rng() * 17
    if (Math.abs(x - mid(z)) > 7) {
      const w = 3 + rng() * 2
      k.box(x, -0.3, z, w, h, 3, walls[i % 10])
      k.hip(x, h - 0.3, z, w + 0.14, 1.56, 3.3, roofs[i % 5])
      for (let j = 0; j < 3; j++) k.box(x + (j - 1) * 0.92, 0.17, z + 1.54, 0.41, h - 0.87, 0.08, '#888687')
    }
  }
}
function makeWorld(index) {
  const season = seasonOf([3, 6, 9, 0][index]),
    rng = seeded(8353),
    pick = (a) => a[Math.floor(rng() * a.length)]
  const scene = new T.Scene(),
    group = new T.Group()
  scene.add(group)
  const haze = ['#ffe7c9', '#fff1d2', '#ffd7b7', '#e7eaff'][index]
  scene.fog = new T.Fog(haze, 18, 57)
  const sun = lightScene(scene)
  const solid = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  const skyCanvas = document.createElement('canvas')
  skyCanvas.width = 4
  skyCanvas.height = 128
  const ctx = skyCanvas.getContext('2d'),
    grad = ctx.createLinearGradient(0, 0, 0, 128)
  grad.addColorStop(0, ['#7acddd', '#48b8ed', '#efa580', '#9ea8d5'][index])
  grad.addColorStop(0.4, haze)
  grad.addColorStop(1, haze)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 4, 128)
  scene.background = new T.CanvasTexture(skyCanvas)
  scene.background.colorSpace = T.SRGBColorSpace
  const air = typeof makeCityAir === 'function' ? makeCityAir(scene, sun, index) : null
  const kit = () => new Kit({ snow: season.snow * 0.85 })
  const layers = [],
    floor = cityFloor(),
    sights = []
  function mark(word, x, y, z, r = 0.55, venue = -1) {
    const spot = { word, x, y, z, r, venue }
    sights.push(spot)
    return spot
  }
  const put = (k, cast = true, back) => {
    const first = group.children.length
    air?.lights(k, group)
    for (const { m, always } of k.windows) {
      const keep = k.m
      k.m = m
      k.box(0, -0.5, 0, 1, 1, 0.022, always ? '#ffc46d' : '#4c6874', {
        shade: 0.27,
        snow: 0,
        top: always ? '#ffe9ae' : '#94b6bb',
      })
      k.box(0, -0.5, 0.018, 0.055, 1, 0.015, cream, { snow: 0 })
      k.box(0, 0.07, 0.018, 1, 0.05, 0.015, cream, { snow: 0 })
      k.m = keep
    }
    for (const { m, text, w, h, color, back } of k.signs) {
      const c = document.createElement('canvas')
      c.width = 512
      c.height = Math.round((512 * h) / w)
      const b = c.getContext('2d')
      b.fillStyle = back
      b.fillRect(0, 0, c.width, c.height)
      b.fillStyle = color
      b.font = '900 ' + Math.round(c.height * 0.72) + 'px sans-serif'
      b.textAlign = 'center'
      b.textBaseline = 'middle'
      b.fillText(text, 256, c.height * 0.54, 474)
      const map = new T.CanvasTexture(c)
      map.colorSpace = T.SRGBColorSpace
      const face = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map }))
      face.applyMatrix4(m)
      group.add(face)
    }
    const mesh = k.mesh(solid, { cast, receive: true })
    group.add(mesh)
    if (back != null) {
      mesh.geometry.computeBoundingBox()
      const box = mesh.geometry.boundingBox
      layers.push({ back, children: group.children.slice(first), box })
    }
    return mesh
  }
  // Embankment slabs and water are skewed consistently with the three crossings.
  const ground = kit()
  const place = (d, y, w, h, c, snow = 1) => {
    for (let z = -76; z <= 76; z += 2) {
      const i = ground.p.length
      ground.box(d, y - h, z, w, h, 2, c, { snow })
      for (let n = i; n < ground.p.length; n += 3) ground.p[n] += mid(ground.p[n + 2])
    }
  }
  for (const s of [-1, 1]) {
    place(s * 55.25, -0.04, 100, 0.9, ['#aecd76', '#9bc966', '#d3bd6f', '#a6b0bd'][index])
    place(s * 5.57, -0.03, 1.47, 0.74, '#eccfa7')
    place(s * 4.83, 0, 0.21, 0.69, cream)
  }
  place(0, -0.48, 10, 0.1, '#44bfc2', 0)
  for (let i = 0; i < 360; i++) {
    const z = rng() * 98 - 52
    ground.box(
      mid(z) + rng() * 8 - 4,
      -0.468,
      z,
      0.05 + rng() * 0.048,
      0.02,
      0.22 + rng() * 0.79,
      pick(['#78d8cd', '#afeadb', '#2fb2bb']),
      { ry: 0.15, snow: 0 },
    )
  }
  put(ground, false)
  const streets = kit(),
    edges = []
  for (const chain of LINKS)
    for (let j = 1; j < chain.length; j++) {
      const path = routePath([chain[j - 1], chain[j]])
      const bridge = BRIDGES.includes(chain)
      for (let i = 1; i < path.length; i++) {
        road(streets, path[i - 1], path[i], bridge, chain === BRIDGES[1])
        edges.push([path[i - 1], path[i]])
        if (i > 1)
          streets.cyl(path[i - 1][0], 0.014, path[i - 1][1], 1.45, 1.45, 0.044, '#efdab6', { seg: 18 })
      }
    }
  for (const [x, z] of Object.values(XY)) streets.cyl(x, 0.012, z, 1.52, 1.52, 0.05, '#ecd3ad', { seg: 18 })
  put(streets, false)
  const nearRoad = (x, z, r) =>
    edges.some(([[a, b], [c, d]]) => {
      const dx = c - a,
        dz = d - b,
        f = T.MathUtils.clamp(((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz), 0, 1)
      return Math.hypot(a + dx * f - x, b + dz * f - z) < r
    })
  const busy = [[-32, -1, 5.45]],
    spans = []
  const empty = (x, z, r) =>
    Math.abs(x - mid(z)) > 5.38 + r &&
    !nearRoad(x, z, r + 1.24) &&
    transitClear(x, z, r + 0.27) &&
    busy.every(([a, b, s]) => Math.hypot(x - a, z - b) > r + s)
  const targets = []
  const names = [
    'dom',
    'kawiarnia',
    'zamek',
    'ogród',
    'kwiaciarnia',
    'targ',
    'piekarnia',
    'biblioteka',
    'butik',
    'park',
    'kino',
    'restauracja',
    'siłownia',
    'basen',
    'przystanek',
    'rzeka',
  ]
  for (const [i, id] of VENUES.entries()) {
    const [x, z] = xy(i),
      s = weights[id] || 1,
      dist = id === 'tram' ? 1.8 : id === 'gym' ? 5.36 : id === 'home' ? 4.32 : 4.08,
      Z = z - dist
    const k = kit()
    k.at(x, 0, Z, 0, () => landmark(k, id, season, rng), s)
    const venueSpot = mark(names[i], x, id === 'tram' ? 2.3 : id === 'river' ? 2.8 : 2.95, Z + 1.23, 1.12, i)
    k.box(x, -0.03, z - 1.6, id === 'river' ? 5.9 : 8, 0.052, 6.4, '#ecd2ae')
    for (const dx of [-3.6, 3.6]) {
      if (id === 'river' || (id === 'tram' && dx < 0)) continue
      lampPost(k, x + dx, z - 1.48)
      mark('latarnia', x + dx, 1.88, z - 1.48, 0.5)
      mark('kwiat', x + dx, 0.65, z - 0.46, 0.46)
      if (id !== 'gym' && id !== 'street' && transitClear(x + dx * 1.35, z - 2.8, 0.22))
        k.at(x + dx * 1.35, 0, z - 2.8, 0, () => tree(k, 'linden', 1.38, season, rng))
      k.cyl(x + dx, 0, z - 0.46, 0.36, 0.48, 0.46, '#ae5c43')
      for (let j = 0; j < 7; j++) {
        const a = (j * 6.28) / 7
        k.ball(
          x + dx + 0.26 * Math.cos(a),
          0.58,
          z - 0.46 + 0.26 * Math.sin(a),
          0.18,
          j % 2 ? '#f8888c' : '#f6c445',
          { det: 0 },
        )
      }
    }
    if (air) seasonGarland(k, id, x, z - 1.48, index)
    const mesh = put(k, true, Z)
    mesh.userData.i = i
    // Horizontal paving extends in front of the player. It is not a wall.
    layers.at(-1).box = layers.at(-1).box.clone()
    layers.at(-1).box.max.z = z - 1.09
    venueSpot.target = mesh
    targets.push(mesh)
    busy.push([x, Z, id === 'gym' ? 6.32 : 5.1], [x, z + 1, 3.92])
    spans.push([x, z])
  }
  mark('budynek', -32, 5, 1.7, 2.5)
  mark('ławka', -40.36, 0.71, 20.55, 0.88)
  mark('ławka', -1.44, 0.68, 7.36, 0.71)
  mark('zegar', -17, 4.7, -16.2, 0.69)
  mark('woda', 30, 0.46, 15.2, 1.1)
  for (const [a, b, z] of crossings) {
    for (let xx = a + 0.55; xx < b; xx += 3.2) mark('most', xx, 0.63, z + 1.12, 0.73)
  }
  for (let z = -34; z < 42; z += 3)
    for (const dir of [-1, 1]) mark('rzeka', mid(z) + dir * 3.86, -0.38, z, 1.26)
  const chunk = kit()
  skyLine(chunk, rng)
  put(chunk, true, -1)
  // Fit rows of colourful terraced buildings outside all walking and viewing corridors.
  for (let row = 0; row < 12; row++) {
    let k = kit()
    const z = -36 + row * 6.4
    for (let col = 0; col < 30; col++) {
      if (col % 6 === 0 && k.p.length) {
        put(k, true, z)
        k = kit()
      }
      const x = -60 + col * 3.59 + Math.sin(row * 3) * 1.5
      if (
        !empty(x, z, 1.75) ||
        rng() < 0.23 ||
        spans.some(([a, b]) => Math.abs(a - x) < 4.8 && z > b && z - b < 10)
      )
        continue
      const w = 3.12 + rng() * 0.35
      k.at(x, 0, z, 0, () =>
        townhouse(
          k,
          {
            wall: pick(walls),
            w,
            d: 2.56,
            floors: rng() > 0.58 ? 3 : 2,
            door: 1,
            kind: pick(['bell', 'eaves', 'step', 'tri', 'curve']),
            roof: pick(roofs),
          },
          rng,
        ),
      )
      floor.block(x, z, w / 2 + 0.24, 1.65)
      mark('budynek', x, 2.15, z + 1.3, 1.25)
      put(k, true, z)
      k = kit()
      busy.push([x, z, 1.75])
    }
    if (k.p.length) put(k, true, z)
  }
  for (let row = 0; row < 9; row++) {
    let k = kit()
    for (let j = 0; j < 83; j++) {
      const x = -56 + Math.floor(rng() * 99),
        z = -37 + row * 9 + rng() * 9
      if (!empty(x, z, 0.67) || spans.some(([a, b]) => Math.abs(x - a) < 2.9 && z > b && z - b < 9)) continue
      const size = 0.6 + rng() * 0.69
      k.at(x, 0, z, 0, () => tree(k, pick(['fir', 'linden', 'birch', 'linden']), size, season, rng))
      if (j % 3 === 0) {
        put(k, true, z)
        k = kit()
      }
      floor.block(x, z, 0.38)
      mark('drzewo', x, size * 1.72, z, 0.78)
      busy.push([x, z, 1])
    }
    if (k.p.length) put(k, true, -33 + row * 9)
  }
  // Frame the city in parkland beyond the playable streets, with alleys along both banks.
  for (const side of [-1, 1]) {
    const edge = kit()
    for (let i = 0; i < 320; i++) {
      const x = side < 0 ? -57 - rng() * 31 : 43 + rng() * 32,
        z = rng() * 98 - 52,
        h = 1.1 + rng() * 3.3
      edge.cone(x, 0, z, h * 0.67, h, pick(['#569257', '#3f7352', '#67945c', '#8eb054']), { seg: 6 })
    }
    put(edge)
  }
  const accents = kit()
  for (const [x, z] of spans) {
    for (let j = 0; j < 40; j++) {
      const p = rng() * 10 - 5,
        q = rng() * 4 - 2.2
      accents.box(
        x + p,
        0.067,
        z + q,
        0.044 + 0.05 * rng(),
        0.012,
        0.052,
        pick([cream, '#f1ac9f', '#de926a']),
        { ry: rng() * 3 },
      )
    }
  }
  for (const s of [-1, 1])
    for (let z = -35; z < 42; z += 3)
      if (!nearRoad(mid(z) + s * 5, z, 1.9)) lampPost(accents, mid(z) + s * 5, z)
  put(accents, false)
  const boats = []
  for (const z of [-23, -8, 6, 24]) {
    const k = kit()
    k.box(0, 0, 0, 0.61, 0.26, 1.6, tile)
    k.box(0, 0.26, 0, 0.69, 0.08, 1.72, cream)
    k.cyl(0, 0.3, 0, 0.035, 0.035, 1.89, wood)
    k.slab(
      [
        [0.02, 0.52],
        [0.95, 0.52],
        [0.02, 2.24],
      ],
      -0.03,
      0.03,
      '#fff6df',
    )
    const boat = put(k)
    boat.position.set(mid(z) - 1.2, -0.44, z)
    boats.push(boat)
    mark('łódź', boat.position.x, 0.48, z, 1.03).target = boat
  }
  const boulevard = buildBoulevard({ scene, solid, kit, put, mark, floor, edges })
  // Only scenery is in the cached sun shadow. Actors have contact shadows and move independently.
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -58, right: 58, top: 53, bottom: -53, near: 0.1, far: 132 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.normalBias = 0.06
  sun.shadow.bias = -0.00015
  sun.shadow.intensity = 0.48
  sun.shadow.autoUpdate = false
  sun.shadow.needsUpdate = true
  return {
    scene,
    air,
    targets,
    boats,
    floor,
    sights,
    edges,
    boulevard,
    cut(z, x, camera) {
      // Remove only scenery between the subject and the camera, including on the far side after orbiting.
      const all = z === Infinity
      boulevard.sightlines(x, z, camera, all)
      const ray = all
        ? null
        : new T.Raycaster(
            new T.Vector3(x, 1.12, z),
            new T.Vector3().subVectors(camera.position, new T.Vector3(x, 1.12, z)).normalize(),
          ).ray
      const point = new T.Vector3(),
        limit = all ? 0 : camera.position.distanceTo(ray.origin)
      for (const { box, children } of layers) {
        const blocked = !all && ray.intersectBox(box, point) && point.distanceTo(ray.origin) < limit
        for (const node of children) node.visible = !blocked && node.userData.lit !== false
      }
    },
    dispose() {
      air?.dispose()
      boulevard.dispose()
      group.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material !== solid) {
          o.material?.map?.dispose()
          o.material?.dispose()
        }
      })
      solid.dispose()
      sun.shadow.dispose()
      scene.background.dispose()
    },
  }
}

// All positions here are metres on Warsaw's x/z plane. The painted map still owns venue IDs.
const cityBounds = [-56, -34, 41, 41]
const crossings = BRIDGES.map(([a, b]) => [XY[a][0], XY[b][0], XY[a][1]])
const frontage = {
  home: 4.85,
  cafe: 3.34,
  street: 5.5,
  hall: 4.88,
  florist: 2.55,
  market: 3.6,
  bakery: 2.55,
  library: 3.64,
  shop: 4.1,
  park: 3.65,
  cinema: 3.52,
  bistro: 2.55,
  gym: 5.9,
  pool: 3.87,
  tram: 2.52,
  river: 2.2,
}
const cityDist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const lerpXZ = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const bearing = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1])
const turnDelta = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
const clampXZ = (x, l, h) => Math.max(l, Math.min(h, x))
const roadLoops = [
  [
    [-54.5, -17],
    [-37.9, -17],
    [-37.9, 8],
    [-33.27, 16],
    [-33.27, 36.9],
    [-54.5, 36.9],
  ],
  [
    [-24.1, -27.35],
    [15.1, -27.35],
    [15.1, -9],
    [13.2, 0],
    [14.5, 17.7],
    [-20.25, 17.7],
    [-20.25, -7],
    [-24.1, -12],
  ],
  [
    [18.12, -27.8],
    [39, -27.8],
    [39, 23.4],
    [18.12, 23.4],
  ],
]
// An independent tram right of way. The rail deck sits beside the middle footbridge.
const railLine = [
  [-16.4, 26.25],
  [-51.6, 26.25],
  [-51.6, 11.06],
  [-35, 11.06],
  [-34, 3.56],
  [-30, 3.4],
  [-24, 2.35],
  [-9, 2.27],
  [-4, 2.4],
  [16.78, 2.4],
]
const railStops = [
  ['park', -17, 26.25],
  ['cafe', -27, 26.25],
  ['home', -43, 26.25],
  ['tram', -46, 11.06],
  ['shop', -26, 3.95],
  ['library', -10, 3.95],
  ['gym', 18.55, 2.4],
]
function bendLine(points, loop, radius = 3.3) {
  const result = []
  for (let i = 0; i < points.length; i++) {
    const p = points[i],
      a = points[(i + points.length - 1) % points.length],
      b = points[(i + 1) % points.length]
    if (!loop && (i === 0 || i === points.length - 1)) {
      result.push(p)
      continue
    }
    const r = Math.min(radius, cityDist(a, p) * 0.43, cityDist(b, p) * 0.43)
    const l = lerpXZ(p, a, r / cityDist(p, a)),
      u = lerpXZ(p, b, r / cityDist(p, b))
    for (let n = 0; n <= 8; n++) {
      const t = n / 8
      result.push(lerpXZ(lerpXZ(l, p, t), lerpXZ(p, u, t), t))
    }
  }
  if (loop) result.push(result[0])
  return result
}
function linePath(path, loop = false) {
  const pos = [0]
  for (let i = 1; i < path.length; i++) pos.push(pos[i - 1] + cityDist(path[i - 1], path[i]))
  const total = pos.at(-1)
  function at(s) {
    if (!total) return path[0]
    s = loop ? ((s % total) + total) % total : clampXZ(s, 0, total)
    let a = 0,
      b = path.length - 1
    while (b - a > 1) {
      let m = (a + b) >> 1
      if (pos[m] < s) a = m
      else b = m
    }
    return lerpXZ(path[a], path[b], (s - pos[a]) / Math.max(0.000001, pos[b] - pos[a]))
  }
  function nearest(x, z) {
    let dist = Infinity,
      s = 0
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1],
        b = path[i],
        len = pos[i] - pos[i - 1]
      if (!len) continue
      const t = clampXZ(((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / (len * len), 0, 1)
      const d = cityDist(lerpXZ(a, b, t), [x, z])
      if (d < dist) {
        dist = d
        s = pos[i - 1] + t * len
      }
    }
    return { dist, s }
  }
  return { path, pos, total, at, nearest, turn: (s) => bearing(at(s - 0.32), at(s + 0.32)) }
}
const roads3 = roadLoops.map((points) => linePath(bendLine(points, true), true))
const rail3 = linePath(bendLine(railLine, false, 4))
const tracks3 = [...roads3, rail3]
const railTimetable = railStops.map(([key, x, z]) => ({
  key,
  s: clampXZ(rail3.nearest(x, z).s, 3.85, rail3.total - 3.85),
}))
const transitClear = (x, z, r) =>
  tracks3.every((line, i) => line.nearest(x, z).dist > r + (i === 3 ? 1.26 : 1.55))
function pavement(x, z) {
  if (Math.abs(x - mid(z)) >= 5.02) return true
  return crossings.some(([a, b, h]) => Math.abs(h - z) <= 0.8 && x >= a && x <= b)
}
// One lightweight walkability grid covers both banks. A cell cannot cut across the corner of a wall.
function cityFloor() {
  const [x0, z0, x1, z1] = cityBounds,
    res = 3,
    w = (x1 - x0) * res + 1,
    h = (z1 - z0) * res + 1
  const wall = new Uint8Array(w * h)
  const index = (x, z) => Math.round((z - z0) * res) * w + Math.round((x - x0) * res)
  const coord = (i) => [x0 + (i % w) / res, z0 + Math.floor(i / w) / res]
  for (let i = 0; i < wall.length; i++) if (!pavement(...coord(i))) wall[i] = 1
  const can = (x, z) => x >= x0 && x <= x1 && z >= z0 && z <= z1 && pavement(x, z) && !wall[index(x, z)]
  function block(x, z, rx, rz = rx) {
    const u = Math.max(0, Math.floor((x - rx - x0) * res)),
      v = Math.min(w - 1, Math.ceil((x + rx - x0) * res))
    for (
      let r = Math.max(0, Math.floor((z - rz - z0) * res));
      r <= Math.min(h - 1, Math.ceil((z + rz - z0) * res));
      r++
    )
      if (v >= u) wall.fill(1, r * w + u, r * w + v + 1)
  }
  block(-32, -1, 3.94, 3.48)
  VENUES.forEach((id, i) => {
    const [x, z] = xy(i)
    const depth = id === 'gym' ? 9.5 : id === 'tram' ? 2.17 : id === 'library' ? 6.06 : 6.42
    const gap = id === 'tram' ? 1.18 : id === 'river' ? 2.04 : id === 'gym' ? 1.57 : 1.45
    block(x, z - (depth + gap) / 2, frontage[id] + 0.13, (depth - gap) / 2)
    if (id !== 'river')
      for (const s of [-1, 1]) {
        if (id === 'tram' && s < 0) continue
        block(x + s * 3.6, z - 0.98, 0.53, 1.02)
        if (id !== 'gym' && id !== 'street' && transitClear(x + s * 4.86, z - 2.8, 0.22))
          block(x + s * 4.86, z - 2.8, 0.46)
      }
  })
  function clear(a, b) {
    const n = Math.ceil(cityDist(a, b) * 7)
    for (let i = 1; i <= n; i++) if (!can(...lerpXZ(a, b, i / n))) return false
    return true
  }
  function snap(p, r = 2.35) {
    if (can(...p)) return p
    let best = null,
      dist = r
    const at = [clampXZ(p[0], x0, x1), clampXZ(p[1], z0, z1)]
    const center = index(...at)
    for (let j = -Math.ceil(r * res); j <= r * res; j++)
      for (let i = -Math.ceil(r * res); i <= r * res; i++) {
        const q = coord(center + i + j * w),
          d = cityDist(p, q)
        if (d < dist && can(...q)) {
          best = q
          dist = d
        }
      }
    return best
  }
  function route(a, dest) {
    const b = snap(dest)
    if (!b || !can(...a)) return null
    if (clear(a, b)) return [a, b]
    const s = index(...a),
      goal = index(...b),
      heap = [],
      seen = new Uint8Array(w * h)
    const cost = new Float32Array(w * h).fill(Infinity),
      prev = new Int32Array(w * h).fill(-1)
    function push(i, score) {
      let k = heap.length
      while (k && heap[(k - 1) >> 1][1] > score) {
        heap[k] = heap[(k - 1) >> 1]
        k = (k - 1) >> 1
      }
      heap[k] = [i, score]
    }
    function pop() {
      const i = heap[0][0],
        end = heap.pop()
      if (!heap.length) return i
      let k = 0
      while (k * 2 + 1 < heap.length) {
        let j = 2 * k + 1
        if (j + 1 < heap.length && heap[j + 1][1] < heap[j][1]) j++
        if (heap[j][1] >= end[1]) break
        heap[k] = heap[j]
        k = j
      }
      heap[k] = end
      return i
    }
    cost[s] = 0
    push(s, 0)
    while (heap.length) {
      const i = pop()
      if (seen[i]) continue
      if (i === goal) {
        const chain = [b]
        for (let j = i; j !== s; j = prev[j]) chain.push(coord(j))
        chain.push(a)
        const result = [a]
        for (let j = chain.length - 2; j >= 0; j--) {
          if (j === 0 || !clear(result.at(-1), chain[j - 1])) result.push(chain[j])
        }
        return result
      }
      seen[i] = 1
      const x = i % w,
        y = Math.floor(i / w)
      for (let u = -1; u <= 1; u++)
        for (let v = -1; v <= 1; v++) {
          if (x + u < 0 || x + u >= w || y + v < 0 || y + v >= h) continue
          const k = i + u + v * w
          if (seen[k] || wall[k] || wall[i + u] || wall[i + v * w]) continue
          const alt = cost[i] + (u && v ? Math.SQRT2 : 1)
          if (cost[k] <= alt) continue
          cost[k] = alt
          prev[k] = i
          push(k, alt + Math.hypot((k % w) - (goal % w), Math.floor(k / w) - Math.floor(goal / w)))
        }
    }
    return null
  }
  return { can, block, clear, snap, route }
}

// Compute the crossings from the actual curved track segments. Store arc-length on both approaches.
function trackGates() {
  const gates = []
  for (const lane of roads3)
    for (let i = 1; i < lane.path.length; i++) {
      const [x, z] = lane.path[i - 1],
        [u, v] = lane.path[i],
        dx = u - x,
        dz = v - z
      for (let j = 1; j < rail3.path.length; j++) {
        const [a, b] = rail3.path[j - 1],
          [c, d] = rail3.path[j],
          rx = c - a,
          rz = d - b
        const det = dx * rz - dz * rx
        if (Math.abs(det) < 0.001) continue
        const f = ((a - x) * rz - (b - z) * rx) / det,
          g = ((a - x) * dz - (b - z) * dx) / det
        if (f < 0 || f > 1 || g < 0 || g > 1) continue
        const s = lane.pos[i - 1] + Math.hypot(dx, dz) * f
        if (gates.some((k) => k.lane === lane && Math.abs(k.s - s) < 0.1)) continue
        gates.push({ lane, s, along: rail3.pos[j - 1] + Math.hypot(rx, rz) * g })
      }
    }
  return gates
}

// Traffic and the riverside share the same world, clocks and recording IDs as the street lesson.
function buildBoulevard({ scene, solid, kit, put, mark, floor, edges }) {
  const lines3 = [],
    ground = kit(),
    props = kit(),
    fleet = new T.Group(),
    moving = [],
    gulls = [],
    swans = []
  const wheels = ['samochód', 'autobus', 'taksówka', 'ciężarówka', 'motocykl', 'skuter']
  const size = [2.09, 3.54, 2.24, 2.78, 1.67, 1.41]
  const tint = '#606775',
    stripe = '#efe6c8'
  const paint = (x, z, rot, fn) => ground.at(x, 0, z, rot - PI / 2, fn)
  scene.add(fleet)
  // The primary roads are one way. Footpaths cross on white stripes and continue along their own bridges.
  for (const [j, lane] of tracks3.entries()) {
    const rails = j === 3
    for (let i = 1; i < lane.path.length; i++) {
      const a = lane.path[i - 1],
        b = lane.path[i],
        across = Math.sign(a[0] - mid(a[1])) !== Math.sign(b[0] - mid(b[1]))
      if (rails) {
        const wire = kit()
        line(wire, a, b, (L) => wire.box(0, 3.174, 0, L + 0.05, 0.019, 0.016, ink, { snow: 0 }))
        lines3.push({ node: put(wire, false), a, b })
      }
      line(ground, a, b, (L) => {
        const w = rails ? 2.16 : 2.56
        ground.box(
          0,
          across ? -0.16 : -0.055,
          0,
          L + 0.27,
          across ? 0.22 : 0.115,
          w + 0.28,
          across ? jade : '#c1ac9a',
          { snow: 0 },
        )
        ground.box(0, 0.06, 0, L + 0.25, 0.006 + (i % 3) * 0.0004, w, rails ? '#95847a' : tint, { snow: 0 })
        for (const dir of [-1, 1]) {
          if (!rails) ground.box(0, 0.068, dir * (w / 2 - 0.16), L + 0.16, 0.004, 0.046, stripe, { snow: 0 })
          else ground.box(0, 0.077, dir * 0.44, L + 0.18, 0.016, 0.063, '#403d48', { snow: 0 })
          if (across) {
            const zz = dir * (w / 2 + 0.03)
            ground.box(0, 0.1, zz, L, 0.08, 0.105, jade)
            ground.box(0, 0.48, zz, L, 0.064, 0.069, cream)
            const n = Math.ceil(L / 0.82)
            for (let k = 0; k <= n; k++) ground.box((L * k) / n - L / 2, 0.08, zz, 0.063, 0.44, 0.066, jade)
          }
        }
      })
    }
    for (let s = 0.38; s < lane.total; s += rails ? 0.58 : 4.7) {
      const [x, z] = lane.at(s),
        turn = lane.turn(s)
      if (rails) paint(x, z, turn, () => ground.box(0, 0.068, 0, 0.115, 0.008, 1.42, '#66504b', { snow: 0 }))
      else {
        mark('ulica', x, 0.04, z, 1.13)
        if (s % 14 < 4.7)
          paint(x, z, turn, () => {
            ground.box(0, 0.071, 0, 0.64, 0.005, 0.075, stripe, { snow: 0 })
            for (const dir of [-1, 1])
              ground.box(0.19, 0.071, 0.104 * dir, 0.38, 0.005, 0.068, stripe, { ry: dir * 0.58, snow: 0 })
          })
      }
    }
    if (rails) {
      for (let p = 1; p < lane.total; p += 8.8) {
        const [x, z] = lane.at(p),
          rot = lane.turn(p)
        const a = x - 1.22 * Math.cos(rot),
          b = z + 1.22 * Math.sin(rot)
        if (roads3.some((r) => r.nearest(a, b).dist < 1.6)) continue
        const pole = kit()
        pole.at(x, 0, z, rot - PI / 2, () => {
          pole.cyl(0, 0, 1.22, 0.058, 0.043, 3.3, ink, { seg: 7 })
          pole.box(0, 3.18, 0.55, 0.055, 0.057, 1.52, ink)
          pole.box(0, 2.89, 0.83, 0.038, 0.057, 0.96, ink, { rx: 0.58 })
        })
        lines3.push({ node: put(pole, false), a: [a, b], b: [a, b] })
      }
      continue
    }
    // Real junctions between a walk and an avenue, separated enough for a car to wait.
    const zebras = []
    for (const [a, b] of edges) {
      const n = Math.ceil(cityDist(a, b) * 3)
      for (let i = 0; i <= n; i++) {
        const [x, z] = lerpXZ(a, b, i / n)
        const { dist, s } = lane.nearest(x, z)
        if (
          dist > 0.18 ||
          Math.abs(Math.sin(bearing(a, b) - lane.turn(s))) < 0.7 ||
          zebras.some((r) => Math.abs(s - r) < 4)
        )
          continue
        if (rail3.nearest(x, z).dist < 2.1 || Math.abs(x - mid(z)) < 5.4) continue
        zebras.push(s)
        const u = lane.at(s)
        paint(...u, lane.turn(s), () => {
          for (let k = -3; k <= 3; k++) ground.box(0, 0.075, k * 0.31, 1.44, 0.006, 0.161, cream, { snow: 0 })
        })
        mark('przejście', u[0], 0.1, u[1], 1.05)
      }
    }
  }
  // The three platforms visible on the first promenade lead to the same line across the river.
  for (const [i, stop] of railTimetable.entries()) {
    const [x, z] = rail3.at(stop.s),
      theta = rail3.turn(stop.s)
    const side = i < 3 ? -1 : 1,
      px = x + 1.55 * side * Math.cos(theta),
      pz = z - 1.55 * side * Math.sin(theta)
    const turn = theta - PI / 2
    // Put the name and stop pole on the pedestrian side of the tracks.
    props.at(px, 0, pz, turn, () => {
      props.box(0, 0.057, 0, 4.24, 0.024, 0.72, '#e1c59c')
      props.box(0, 0.081, side * 0.27, 4.22, 0.013, 0.105, '#ffd13f')
    })
    const sx = px + 1.88 * Math.sin(theta),
      sz = pz + 1.88 * Math.cos(theta)
    props.cyl(sx, 0, sz, 0.048, 0.045, 2.27, ink, { seg: 9 })
    props.box(sx, 1.88, sz, 0.63, 0.61, 0.104, '#cc373d')
    props.box(sx, 1.36, sz, 0.44, 0.45, 0.096, cream)
    for (const a of [0, PI])
      props.at(sx, 0, sz, a, () => {
        props.sign('9', 0, 2.18, 0.07, 0.51, 0.46, cream, '#b4202c')
        for (let r = 0; r < 3; r++) props.box(0, 1.42 + 0.108 * r, 0.06, 0.32, 0.022, 0.03, ink)
      })
    mark('przystanek', sx, 1.83, sz, 0.52).platform = i
  }
  const signals = trackGates()
  for (const gate of signals) {
    const { lane, s } = gate
    const [u, v] = lane.at(s - 3.15),
      theta = lane.turn(s - 3.15)
    const x = u - Math.cos(theta) * 1.48,
      z = v + Math.sin(theta) * 1.48
    ground.cyl(x, 0.04, z, 0.062, 0.047, 1.66, ink, { seg: 8 })
    ground.box(x, 1.58, z, 0.31, 0.67, 0.29, ink, { ry: theta })
    const signal = (col, y) => {
      const k = kit()
      k.ball(x, y, z, 0.17, col, { det: 1, shade: 0 })
      return put(k, false)
    }
    gate.stop = signal('#ff4533', 2.07)
    gate.go = signal('#69ec99', 1.76)
    paint(u, v, theta, () => ground.box(0, 0.075, 0, 0.117, 0.009, 1.92, cream))
  }
  put(ground, false)
  // Some objects are specific to their surroundings. An item's photo, word and hit point are one record.
  function fixture(w, x, z, width, height, rot = 0, y = 0.092, pedestal = false) {
    const thing = buildThing(w, CITY_STOCK)
    const { w: a, h: b, d: c } = thing.size,
      s = Math.min(width / Math.max(a, c), height / b)
    if (pedestal) {
      props.cyl(x, 0.075, z, 0.31, 0.34, 0.63, wood, { seg: 12 })
      props.cyl(x, 0.68, z, 0.49, 0.5, 0.08, '#f1ba6d', { seg: 16 })
      y = 0.76
    }
    props.at(x, y, z, rot, () => drawShape(props, CITY_STOCK[w], CITY_STOCK), s)
    const r = Math.max(0.35, Math.max(a, c) * s * 0.47)
    mark(w, x, y + b * s * 0.52, z, r)
    if (floor.can(x, z) && VENUES.every((_, i) => cityDist(xy(i), [x, z]) > 2.05))
      floor.block(x, z, Math.max(0.28, a * s * 0.41), Math.max(0.27, c * s * 0.41))
  }
  for (const [id, dx, dz, w, wid, h, rot, table] of [
    ['home', 2.93, 0.75, 'rower', 1.72, 1.32, -0.34],
    ['home', -2.85, 0.22, 'gazeta', 0.72, 0.59, 0.22, true],
    ['cafe', 2.8, 0.74, 'kawa', 0.64, 0.59, 0, true],
    ['cafe', -2.6, 0.7, 'lody', 0.59, 0.91, 0.14, true],
    ['market', -2.54, 0.8, 'jabłko', 0.61, 0.62, 0, true],
    ['library', 2.7, 0.65, 'książka', 0.76, 0.7, 0.28, true],
    ['shop', 2.84, -0.64, 'bankomat', 1.15, 1.93, -0.42],
    ['cinema', -2.72, 0.63, 'śmietnik', 0.81, 1.08, -0.13],
    ['bistro', 2.82, 0.35, 'parasol', 1.55, 2.05, 0.44],
    ['bakery', -2.59, 0.47, 'rower', 1.53, 1.1, 0.22],
    ['gym', 2.82, 0.37, 'śmietnik', 0.81, 1.08, 0],
    ['pool', -2.63, 0.65, 'parasol', 1.8, 2, 0.2],
    ['park', -2.7, 0.72, 'ławka', 1.63, 0.97, 0.3],
    ['florist', 2.6, 0.7, 'kwiat', 0.74, 1.38, 0, true],
    ['tram', 2.64, 0.7, 'gazeta', 0.72, 0.59, 0.2, true],
    ['river', -2.48, 0.65, 'rower', 1.73, 1.29, -0.23],
  ]) {
    const [a, b] = xy(VENUES.indexOf(id))
    fixture(w, a + dx, b + dz, wid, h, rot, 0.092, table)
  }
  fixture('fontanna', -34.4, -5.43, 3.09, 2.28)
  fixture('fontanna', 22.4, -8.13, 3.04, 2.18)
  fixture('fontanna', -10.9, 19.36, 2.81, 2.25)
  for (const [x, z] of [
    [-38.3, 23.96],
    [-31, 24],
    [-15, -13],
    [21, -16],
    [28, 10],
    [-4, -3.3],
    [-10, 14],
    [1, 30.6],
  ]) {
    props.cyl(x, 0.08, z, 0.06, 0.05, 2.09, ink, { seg: 9 })
    props.box(x, 1.77, z, 1.15, 0.42, 0.09, jade)
    props.sign('→', x, 1.98, z + 0.062, 0.94, 0.33, cream, jade)
    props.at(x, 0, z, PI, () => props.sign('←', 0, 1.98, 0.062, 0.94, 0.33, cream, jade))
    mark('znak', x, 1.9, z, 0.54)
  }
  for (const [x, z] of [
    [-48.2, 24.85],
    [-23, 20],
    [-7, -9],
    [-18, 33],
    [27, -14],
    [24, 12],
    [-40, -10],
  ])
    mark('trawa', x, 0.04, z, 0.66)
  put(props, false)
  // Reuse the City vehicle and animal builders. Each neighbourhood has a different mix.
  const softShadow = () => {
    shadow ??= shadowBlob()
    const s = shadow.clone()
    s.rotation.x = -PI / 2
    s.position.y = 0.018
    return s
  }
  function car(i, lane, s, order) {
    const word = wheels[i],
      m = buildThing(word, CITY_STOCK)
    const body = new T.Group(),
      mesh = new T.Mesh(m.geometry, solid)
    const r = size[i] / m.size.w
    mesh.scale.setScalar(r)
    body.add(mesh)
    const shade = softShadow()
    shade.scale.set(size[i] * 0.89, 0.98, 1)
    body.add(shade)
    fleet.add(body)
    const spot = mark(word, 0, m.size.h * r * 0.55, 0, 0.74)
    spot.target = mesh
    spot.moving = true
    return { body, mesh, s, lane, spot, length: size[i], speed: 3.1, order }
  }
  for (const [i, lane] of roads3.entries()) {
    const stream = Array.from({ length: i === 1 ? 10 : 9 }, (_, j) =>
      car(
        [0, 2, 1, 3, 4, 0, 5, 2, 0, 3][(j + 3 * i) % 10],
        lane,
        (((j + 0.15) * lane.total) / (i === 1 ? 10 : 9) + i * 4) % lane.total,
        j,
      ),
    )
    stream.forEach((v, j) => (v.ahead = stream[(j + 1) % stream.length]))
    moving.push(...stream)
  }
  const glass = new T.MeshLambertMaterial({ color: '#457589' }),
    rail = makeTram(solid, glass)
  const railSpots = rail.cars.map((body, j) => {
    fleet.add(body)
    const shade = softShadow()
    shade.scale.set(2.4, 1.3, 1)
    body.add(shade)
    const spot = mark('tramwaj', 0, 1.18, 0, 1.27)
    spot.target = body
    spot.moving = true
    return spot
  })

  for (let i = 0; i < 5; i++) {
    const body = makeSwan(solid)
    fleet.add(body)
    const spot = mark('łabędź', 0, 0.22, 0, 0.67)
    spot.target = body
    spot.moving = true
    swans.push({ body, spot })
  }
  for (let i = 0; i < 8; i++) {
    const bird = makeBird(solid, i % 2 ? '#ebe0c7' : '#9ba6b7')
    fleet.add(bird.group)
    const spot = mark('ptak', 0, 0.47, 0, 0.42)
    spot.target = bird.group
    spot.moving = true
    gulls.push({ ...bird, spot })
  }
  let time = 0,
    railS = 21.5,
    railGoal = 2,
    direction = 1,
    pause = 0,
    velocity = 3.35
  function update(dt, x, z, people, overview, calmMode) {
    if (calmMode) dt = 0
    const ride = walking?.ride
    time += dt
    const roadUsers = [[x, z], ...people]
    // Reserve the crossing before the tram arrives. Cars past the white line finish crossing first.
    for (const light of signals) {
      const delta = (light.along - railS) * direction
      light.red = ride ? Math.abs(delta) < 19 : Math.abs(delta) < 6.35 || (delta >= 0 && delta < 16.45)
      light.stop.visible = light.red
      light.go.visible = !light.red
    }

    if (ride) railS = walking.rail ?? walking.start
    else if (pause > 0) pause -= dt
    else {
      const target = railTimetable[railGoal].s,
        remaining = Math.abs(target - railS)
      const yieldTo = roadUsers.some(([a, b]) => {
        const near = rail3.nearest(a, b),
          ahead = (near.s - railS) * direction
        return near.dist < 1.05 && ahead > 3.32 && ahead < 5.9
      })
      const want = yieldTo ? 0 : Math.min(5.2, Math.sqrt(4.6 * remaining))
      velocity += clampXZ(want - velocity, -dt * 9, dt * 1.9)
      railS += direction * Math.min(remaining, velocity * dt)
      if (remaining < 0.025 && !yieldTo) {
        railS = target
        pause = 2.85
        velocity = 0
        if (railGoal === railTimetable.length - 1 || !railGoal) direction *= -1
        railGoal += direction
      }
    }
    for (const [i, body] of rail.cars.entries()) {
      const s = railS + (i ? 1.77 : -1.77)
      const [a, b] = rail3.at(s)
      body.position.set(a, 0.092, b)
      body.rotation.y = rail3.turn(s) + PI / 2
      body.visible = overview || Math.hypot(a - x, b - z) < 42
      Object.assign(railSpots[i], { x: a, z: b })
    }
    for (const v of moving) {
      const { lane, body, spot } = v
      const gap = ((v.ahead.s - v.s + lane.total) % lane.total) - (v.length + v.ahead.length) * 0.5
      let room = gap - 1.1
      const [a, b] = lane.at(v.s)
      for (const light of signals) {
        if (light.lane !== lane || !light.red) continue
        const front = ((light.s - v.s + lane.total) % lane.total) - v.length * 0.5
        if (front > 2.91) room = Math.min(room, front - 3.15)
      }
      for (const [u, w] of roadUsers) {
        if (Math.abs(a - u) + Math.abs(b - w) > 14) continue
        const here = lane.nearest(u, w),
          dist = (here.s - v.s + lane.total) % lane.total
        if (here.dist < (Math.abs(u - x) + Math.abs(w - z) < 0.001 ? 1.04 : 1.28) && dist > 0.02)
          room = Math.min(room, dist - v.length * 0.5 - 0.98)
      }
      const want = Math.min(3.65 + (v.order % 3) * 0.54, Math.sqrt(Math.max(0, room) * 6.8))
      v.speed = clampXZ(want, v.speed - dt * 7.9, v.speed + dt * 2.7)
      v.s = (v.s + Math.max(0, Math.min(room, v.speed * dt))) % lane.total
      const [u, w] = lane.at(v.s)
      body.position.set(u, 0.083, w)
      body.rotation.y = lane.turn(v.s) - PI / 2
      body.visible = overview || Math.hypot(u - x, w - z) < 40
      Object.assign(spot, { x: u, z: w })
    }
    for (const [j, { body, spot }] of swans.entries()) {
      const b = [-21, -9, 7.8, 10.36, 30.4][j] + 1.8 * Math.sin(time * 0.25 + j)
      const a = mid(b) + (j % 2 ? 2.91 : -2.63) + 0.65 * Math.cos(time * 0.31 + j)
      body.position.set(a, -0.42 + 0.034 * Math.sin(time * 1.86 + j), b)
      body.rotation.y = 1.57 + Math.sin(j + time * 0.24) * 1.44
      Object.assign(spot, { x: a, z: b, y: -0.04 })
    }
    for (const [j, { group, wings, spot }] of gulls.entries()) {
      const u = [-40, -30, -44, -14, 31, 22, -11, 1][j] + Math.cos(j * 2.18 + time * 0.4) * 4.3
      const b = [21, 20, 13, -12, -8, 2, 28, 8][j] + Math.sin(j * 2.18 + time * 0.4) * 2.65
      group.position.set(u, 4.7 + Math.sin(j + time * 0.67) * 0.5, b)
      group.rotation.y = -PI / 2 - j * 2.18 - time * 0.4
      for (const [n, wing] of wings.entries())
        wing.rotation.x = (n ? 1 : -1) * Math.sin(time * 7.6 + 2 * j) * 0.68
      Object.assign(spot, { x: u, y: group.position.y, z: b })
    }
  }
  // Shared character shadows and stock meshes stay alive across season changes.
  function dispose() {
    fleet.traverse((o) => {
      if (
        o.geometry &&
        o.material !== shadow?.material &&
        !moving.some((v) => v.mesh.geometry === o.geometry)
      )
        o.geometry.dispose()
    })
    fleet.removeFromParent()
    glass.dispose()
  }
  function sightlines(x, z, camera, all) {
    const u = camera.position.x - x,
      v = camera.position.z - z,
      L = Math.hypot(u, v)
    for (const { node, a, b } of lines3) {
      if (all) {
        node.visible = true
        continue
      }
      const dx = b[0] - a[0],
        dz = b[1] - a[1]
      const f = clampXZ(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1)
      const d = a[0] + dx * f - x,
        e = a[1] + dz * f - z
      node.visible = !(Math.hypot(d, e) < 8.7 && d * u + e * v >= -0.45 * L)
    }
  }
  return {
    update,
    dispose,
    moving,
    signals,
    rail,
    railSpots,
    swans,
    gulls,
    sightlines,
    current: () => railS,
    station(s) {
      railS = s
      velocity = 0
      pause = 2.85
      const i = railTimetable.findIndex((l) => l.s === s)
      direction = i === railTimetable.length - 1 ? -1 : 1
      railGoal = i + direction
    },
  }
}

// The day's shuffle gives every resident one place in the city, never two copies of a character.
const trips = [
  [0, 1],
  [14, 0],
  [1, 8],
  [4, 2],
  [5, 4],
  [7, 15],
  [9, 3],
  [6, 11],
  [11, 12],
  [13, 12],
  [10, 1],
]
function localWalks(floor) {
  const itineraries = []
  for (let i = 0; i < 16; i++) {
    const [x, z] = xy(i)
    const start = floor.snap([x + 1.18, z - 0.24]) || [x, z]
    const end = floor.snap([x - 2.52, z + 1.12]) || [x, z]
    const route = floor.route(start, end)
    itineraries.push(linePath(route || [start, [x, z]]))
  }
  for (const [from, to] of trips) {
    const [x, z] = xy(from)
    const start = floor.snap(from === 0 ? [x - 4.28, z + 0.54] : [x - 1.6, z + 0.85]) || [x, z]
    const [xx, zz] = xy(to)
    const end = floor.snap([xx + 1.52, zz + 0.63]) || [xx, zz]
    const route = floor.route(start, end)
    itineraries.push(linePath(route || [start, xy(from)]))
  }
  return itineraries
}
function neighbourhood(floor, list, seed, schedule = null) {
  const rng = seeded(seed)
  floor.walks ??= localWalks(floor)
  return list.map((id, i) => {
    let path = floor.walks[i % floor.walks.length]
    const local = i < 16,
      row = schedule?.[i]
    if (row && !local) {
      const from = xy(VENUES.indexOf(row.from)),
        to = xy(VENUES.indexOf(row.k))
      const [x, z] = to
      const end = floor.snap([x - (i % 3) * 1.2, z + 1.38]) || to
      const trip = floor.route(from, end)
      if (trip) path = linePath(trip)
    }
    const d =
      local || (!row && i === 16)
        ? 0
        : Math.min(path.total * 0.95, (row ? 0.74 + 0.17 * rng() : 0.1 + 0.77 * rng()) * path.total)
    return {
      id,
      task: row?.task,
      companion: row?.task === 'With you',
      hand: row?.task === 'With you' && walkingBuddy(game)?.hand && canHoldPaws(game, id),
      recognises: !!row && (metInTown(game, id) || row.task === 'Waiting for you' || i % 4 === 0),
      index: i,
      path,
      d,
      p: path.at(d),
      dir: 1,
      face: local ? -0.28 : path.turn(d),
      speed: 0.68 + rng() * 0.42,
      moving: !local,
      wait: local ? 3.6 + 5.9 * rng() : 0,
      delay: 1.75 + 2.6 * rng(),
      mood: ['think', 'pose', 'photo', 'laugh', 'wave'][i % 5],
      greet: false,
    }
  })
}
let locals = [],
  nearby = [],
  selected = null,
  sceneClock = 0
function population(dt, pos, running, turn = 0) {
  const moving = !calm() && !topic && !quiz && !view && !inspection && !scanning
  sceneClock += moving ? dt : 0
  for (const n of locals) {
    if (n.companion) {
      placeCompanion(n, pos, turn, running)
      continue
    }
    n.distance = cityDist(n.p, pos)
    if (moving) {
      if (!running && residentApproach(n, pos, dt)) continue
      n.wait -= dt
      if (n.wait <= 0) {
        const d = clampXZ(n.d + dt * n.dir * n.speed, 0, n.path.total)
        const p = n.path.at(d)
        if (cityDist(pos, p) < 1.07 && cityDist(pos, p) < cityDist(n.p, pos)) {
          n.wait = 0.74
          if (n.index < 16) n.dir *= -1
          n.moving = false
          continue
        }
        const turn = bearing(n.p, p)
        n.face += turnDelta(n.face, turn) * Math.min(1, dt * 9.5)
        n.d = d
        n.p = p
        n.moving = true
        if (d === 0 || d === n.path.total) {
          n.dir = d === 0 ? 1 : -1
          n.wait = n.delay + (n.index < 16 ? 1.9 : 0)
          n.moving = false
          n.face = n.dir > 0 ? -0.32 : 0.4
        }
      }
    }
    n.distance = cityDist(n.p, pos)
  }
  const nearest = locals.slice().sort((a, b) => a.distance - b.distance)
  const featured = topic ? selected : !rover.moved && !running ? locals[game.pos] : nearest[0]
  if (!topic) selected = featured
  passer = featured.id
  nearby = [featured, ...nearest.filter((n) => n !== featured && n.distance < 17)].slice(
    0,
    innerWidth < 600 ? 6 : 8,
  )
  const buddy = locals.find((n) => n.companion)
  if (buddy && !nearby.includes(buddy)) nearby.push(buddy)
  makeSpace(pos, buddy, dt)
  // Actors outside the camera radius have routes and schedules only.
  const visibleIds = new Set([game.me, ...nearby.map((n) => n.id)])
  for (const [id, a] of actors)
    if (!visibleIds.has(id)) {
      releaseActor(a)
      actors.delete(id)
    }
  cast = [actor(game.me)]
  for (const n of nearby) {
    const id = n.id,
      first = n === featured,
      a = actor(id, false, !first)
    if (!a.parent.parent) world.scene.add(a.parent)
    n.actor = a
    cast.push(a)
    let [x, z] = n.placed
    if (topic && first) {
      x = pos[0] + 2.16
      z = pos[1] - 0.31
    }
    a.parent.position.set(x, 0.104, z)
    a.parent.visible =
      !((topic || quiz) && !first) && (n.companion ? !walking?.ride : !running || n.distance > 1.02)
    if (!a.parent.visible) continue
    if (!topic && !quiz && n.distance < 3.05 && !n.greet && !n.moving) {
      a.start = clock() + (n.index % 3) * 0.13
      a.anim = 'wave'
      n.greet = true
    } else if (n.distance > 4.7) n.greet = false
    if (!n.moving && !n.greet && clock() - a.start > 5) {
      a.start = clock() + 0.1
      a.anim = n.mood
    }
    pose3(a, dt, n.companion ? clock() : sceneClock, first && topic ? -0.31 : n.face, n.moving && moving)
    if (n.tandem && !topic && !quiz && !view) holdHands(cast[0], a, n.side)
  }
  return nearby
}
function talkTo(n) {
  if (!n || topic || quiz || walking || view || !n.actor?.parent.visible) return
  stopFeet()
  closeInspection()
  searchMode(false)
  selected = n
  passer = n.id
  cast[1] = n.actor
  chatNow()
}
function placePeople() {
  const box = q('.cw-near'),
    extra = q('.cw-neighbours')
  box.hidden = extra.hidden = !!(view || walking || topic || quiz || inspection || scanning)
  if (box.hidden) return
  const W = innerWidth,
    H = innerHeight,
    phone = W < 620,
    wide = H < 510 && W > H
  const occupied = [],
    touched = new Set()
  const faces = [{ p: rover.p }, ...nearby.map((n) => ({ p: n.placed, n }))].map(({ p, n }) => ({
    n,
    xyz: screen(p[0], 1.36, p[1]),
  }))
  let shown = 0
  const inFront = (n) => {
    const [x, z] = n.placed
    const [u, v, d] = screen(x, 2.38, z)
    if (d > 1 || d < 0 || u < 6 || u > W - 6 || v < 0 || v > H * 0.8) return null
    const half = n.approach ? Math.min(101, W * 0.29) : 58
    const xx = clampXZ(u, half, W - half)
    const yy = clampXZ(v, wide ? 108 : phone ? 182 : 128, H - (wide ? 90 : 154))
    if (
      n !== selected &&
      faces.some(
        ({ n: other, xyz: [a, b, d] }) =>
          other !== n && d < 1 && Math.abs(a - xx) < half + 24 && Math.abs(b - yy) < 46,
      )
    )
      return null
    if (occupied.some(([a, b]) => Math.abs(a - xx) < 112 && Math.abs(b - yy) < 53)) return null
    if (!shown || (!wide && (xx > 135 || yy > 222) && (xx < W - 100 || yy > 190))) return [xx, yy]
  }
  for (const n of nearby) {
    if (n.distance > 6.9 || shown >= (wide ? 1 : phone ? 2 : 3) || !n.actor.parent.visible) continue
    if (n.index !== game.pos && !world.floor.clear(rover.p, n.p)) continue
    const pt = inFront(n)
    if (!pt) continue
    const main = n === selected
    const el = main ? box : extra.children[shown]
    if (!el) continue
    const request = n.approach && !n.approach.back
    const name =
        CITIZENS[n.id].name +
        (request ? ' · ' + localText(cityDateReady(game, n.id) ? 'A date invitation' : 'Talk') : ''),
      label = txt('greet') + ' · ' + name
    const key = main ? 'chat' : 'talk-' + n.id
    if (el.dataset.person !== n.id || el.dataset.request !== String(!!request)) {
      el.dataset.request = String(!!request)
      el.innerHTML = ctl(
        key,
        (game.friends[n.id]?.dating ? icon('heart') : icon('speak')) + '<span>' + name + '</span>',
        label,
        'cw-talk',
      )
      el.dataset.person = n.id
    }
    el.hidden = false
    touched.add(el)
    putLabel(el, ...pt)
    occupied.push(pt)
    shown++
  }
  for (const el of [box, ...extra.children]) if (!touched.has(el)) el.hidden = true
}

// A shop counter seen just below eye level. Each object and its accessible button share one target.
function counter() {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(35, 1, 0.05, 30)
  lightScene(scene)
  const solid = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  const glazes = ['#ffe9b3', '#9ee1be', '#ffb9aa']
  const bases = glazes.map((color, i) => {
    const k = new Kit()
    k.cyl(0, -0.18, 0, 0.66, 0.72, 0.18, '#73423c', { seg: 36 })
    k.cyl(0, -0.04, 0, 0.715, 0.73, 0.11, '#fac986', { seg: 36 })
    k.cyl(0, 0.067, 0, 0.731, 0.717, 0.065, color, { seg: 36 })
    k.cyl(0, 0.132, 0, 0.59, 0.63, 0.009, '#fff6dd', { seg: 36 })
    k.cyl(0, 0.142, 0, 0.31, 0.31, 0.005, '#e1c793', { seg: 24 })
    return k.mesh(solid)
  })
  const figures = [0, 1, 2].map((_, i) => {
    const unit = new T.Group()
    unit.position.x = (i - 1) * 1.76
    const pad = bases[0].clone()
    unit.add(pad)
    const obj = new T.Group()
    unit.add(obj)
    scene.add(unit)
    return { unit, pad, obj }
  })
  function set(words) {
    for (const [i, w] of words.entries()) {
      const { obj } = figures[i]
      obj.clear()
      const {
        size: { w: width, h, d },
        geometry,
      } = buildThing(w, CITY_STOCK)
      const mesh = new T.Mesh(geometry, solid)
      mesh.scale.setScalar(1.09 / Math.max(0.01, h, width, d))
      obj.add(mesh)
    }
  }
  function paint(renderer, quiz, time) {
    const { wrong, selected } = quiz,
      W = innerWidth,
      H = innerHeight
    const wide = W > H && H <= 510,
      low = H < 630
    const hh = wide ? H * 0.44 : Math.min(W * 0.53, H * 0.36)
    const boxW = Math.min(W * 0.98, Math.round(hh * 2.39))
    const center = wide ? 0.407 * W : W * 0.5
    const bottom = wide ? 0.07 * H : Math.max(low ? 78 : 95, H * 0.132)
    const boxH = boxW / 2.39

    renderer.setViewport(center - boxW / 2, bottom, boxW, boxH)
    const old = renderer.autoClear
    renderer.autoClear = false
    renderer.clearDepth()
    camera.aspect = boxW / boxH
    camera.updateProjectionMatrix()
    camera.position.set(0, 1.94, 3.54)
    camera.lookAt(0, 0.61, 0)
    for (let i = 0; i < 3; i++) {
      const { pad, obj, unit } = figures[i]
      const chosen = selected === i
      pad.geometry = bases[chosen ? 1 : wrong.includes(i) ? 2 : 0].geometry
      obj.position.y = 0.155 + (chosen ? 0.17 : 0.016) * (time ? 1 + 0.38 * Math.cos(time * 4) : 1)
      obj.rotation.y = 0.18 + (time ? Math.sin(time * 1.41 + i * 0.8) * 0.21 : 0)
      const el = document.querySelector('#cw [data-city="find-' + i + '"]')
      if (el) {
        const w = boxW * 0.305
        el.style.cssText =
          'width:' +
          w +
          'px;height:' +
          boxH +
          'px;left:' +
          (center + unit.position.x * boxW * 0.179 - w / 2) +
          'px;bottom:' +
          bottom +
          'px'
      }
    }
    renderer.render(scene, camera)
    renderer.autoClear = old
    renderer.setViewport(0, 0, W, H)
  }
  return { set, paint }
}

// Dioramas share the street renderer. The underlying scene and its daily encounter stay paused.
// Geometry owned by the room is disposed on close. buildThing owns its reusable word geometry.
let roomStage = null
const modelOf = {
  pot: 'dzbanek',
  plant: 'kwiat doniczkowy',
  lamp: 'lampka nocna',
  vinyl: 'gramofon',
  chair: 'fotel',
  table: 'stolik kawowy',
}
const homeMarks = [
  [-2.85, -1.85],
  [0, -2.14],
  [2.85, -1.85],
  [-3.29, 1.04],
  [3.29, 1.04],
  [0, 2.38],
]
const dateMarks = [
  [-2.68, -1.03],
  [0, -1.46],
  [2.68, -1.03],
]
function venueSet(a, scene, solid) {
  const { place: p, g } = a,
    s = quarter(g),
    rnd = seeded(203 + VENUES.indexOf(p)),
    season = seasonOf([3, 6, 9, 0][s])
  const k = new Kit(),
    outside = ['river', 'street', 'park', 'tram'].includes(p)
  const wall = {
    home: '#87aaa0',
    cafe: '#e3ae82',
    bakery: '#f6c880',
    market: '#98b55e',
    cinema: '#833c52',
    bistro: '#53756a',
    florist: '#e2a8b7',
    gym: '#537891',
    pool: '#86cdc2',
    library: '#906247',
    hall: '#a4c7b1',
    shop: '#c47d7e',
  }[p]
  const ivory = '#fff2ca',
    ruby = '#9d3e4f',
    pine = '#306966',
    gold = '#e4a048',
    teal = '#387984'
  const floor = p === 'pool' ? '#9ddcdf' : outside ? '#e1c59c' : '#d18b5f'
  const dusk = g.stage === 'evening' || cityHour(g) >= 2
  scene.background = new T.Color(dusk ? '#585f91' : ['#a1e2ec', '#8cdce9', '#ffc990', '#c8dcec'][s])
  const box = (...args) => k.box(...args)
  const plant = (x, z, r = 1) => {
    k.at(
      x,
      0,
      z,
      0,
      () => {
        k.cyl(0, 0, 0, 0.24, 0.34, 0.49, '#ae513b')
        k.cyl(0, 0.41, 0, 0.36, 0.36, 0.09, ivory)
        for (let j = 0; j < 7; j++) {
          const theta = (2 * PI * j) / 7
          k.ball(
            Math.sin(theta) * 0.22,
            0.84 + 0.15 * Math.sin(j),
            Math.cos(theta) * 0.22,
            0.27,
            j % 2 ? '#55835d' : '#3e8b6c',
            { ky: 2.1, rz: -Math.sin(theta) * 0.62, rx: Math.cos(theta) * 0.45 },
          )
        }
      },
      r,
    )
  }
  function skyline(z, y = 0) {
    for (let i = -9; i <= 9; i++) {
      const x = i * 1.28,
        h = 0.8 + rnd() * 2.9,
        c = ['#cb7073', '#e6ac72', '#e7c89f', '#7d9eae'][Math.abs(i) % 4]
      box(x, y, z, 1.29, h, 0.8, c)
      k.roof(x, y + h, z, 1.38, 0.67, 0.91, i % 3 ? tile : jade)
      for (let l = 0; l < h - 0.4; l += 0.55)
        for (const d of [-0.32, 0.32])
          box(x + d, y + 0.14 + l, z + 0.41, 0.22, 0.33, 0.06, dusk ? '#ffdc84' : '#547383')
    }
    for (let i = 0; i < 4; i++) box(0.8, 2 + y + i * 0.86, z, 1.68 - i * 0.36, 1, 0.95, ivory)
    k.cone(0.8, 5.55 + y, z, 0.2, 1.4, jade)
    k.ball(-3.2, 5 + y, z, 0.73, dusk ? '#fff5bf' : '#ffce79')
  }
  // Individually coloured boards, or a tiled terrace.
  box(0, -0.4, 0, 15, 0.36, 11, floor)
  if (outside || p === 'pool') {
    for (let x = -8; x <= 8; x++)
      for (let z = -6; z <= 5; z++)
        box(
          x * 0.89 + (z % 2) * 0.445,
          -0.05,
          z * 0.85,
          0.875,
          0.062,
          0.836,
          p === 'pool' ? (x % 2 === 0 ? '#c5edef' : floor) : rnd() < 0.5 ? '#ecd6b6' : floor,
        )
  } else {
    for (let i = -12; i <= 12; i++)
      for (let j = -2; j < 2; j++)
        box(
          i * 0.52,
          -0.05,
          j * 3.25 + 1.6 - 0.42 * (i % 3),
          0.512,
          0.062,
          3.235,
          ['#dd9c6d', floor, '#e1ac7d'][Math.floor(rnd() * 3)],
        )
  }
  if (outside) {
    const grass = ['#93b961', '#79af61', '#d8a268', '#dfedf6'][s]
    skyline(-10)
    if (p === 'river') {
      box(0, -0.57, -7, 26, 0.36, 7, '#40b6bf')
      for (let i = 0; i < 55; i++)
        box((rnd() - 0.5) * 18, -0.21, -4 - rnd() * 5, 0.22 + rnd() * 0.85, 0.02, 0.08, '#a8f3e4')
      for (let i = -7; i <= 7; i++) {
        box(i * 0.86, 0, -3.36, 0.06, 0.85, 0.05, ink)
        box(i * 0.86, 0.8, -3.36, 0.9, 0.085, 0.09, ink)
      }
      box(0, 0.1, -7.55, 20, 0.32, 0.6, ivory)
      for (const x of [-3.6, 3.6]) {
        box(x, -0.5, -7.55, 0.17, 3.8, 0.24, ivory)
        for (let i = -4; i <= 4; i++)
          if (i)
            k.at(x + 0.42 * i, 1.78, -7.55, 0, () =>
              box(0, 0, 0, 0.043, Math.hypot(2.84, 0.84 * i), 0.04, ivory, {
                y: 0,
                rz: Math.atan2(0.84 * i, 2.84),
              }),
            )
      }
    } else if (p === 'tram') {
      for (const z of [-3.54, -4.76]) box(0, 0.032, z, 22, 0.036, 0.1, ink)
      k.at(-1, 0.11, -4.8, 0, () => tram(k), 0.92)
      for (const x of [-3.6, 3.6]) box(x, 0, -3, 0.12, 3, 0.12, ink)
      box(0, 2.9, -3, 8.2, 0.18, 1.2, ruby)
    } else if (p === 'street') {
      k.at(0, 0, -6, 0, () => castle(k), 0.82)
      for (const x of [-5, 5]) k.at(x, 0, -5, 0, () => shop(k, x < 0 ? 'bistro' : 'bakery', rnd), 0.8)
    } else {
      box(0, -0.2, -6.8, 20, 0.34, 7, grass)
      bench(k, -2.63, -3.16, 0.2)
      bench(k, 2.9, -3.14, -0.12)
      for (let i = -5; i <= 5; i++)
        k.at(i * 1.7, 0, -5 - rnd(), 0, () => tree(k, i % 3 ? 'linden' : 'fir', 1.25, season, rnd))
      for (let i = 0; i < 90; i++) k.ball((rnd() - 0.5) * 14, 0.21, -3.8 - rnd(), 0.095, i % 2 ? ruby : ivory)
    }
    for (const side of [-1, 1]) {
      lampPost(k, side * 3.92, -2.1)
      k.at(side * 4.85, 0, -0.4, 0, () => tree(k, 'linden', 1.22, season, rnd))
    }
  } else {
    skyline(-8, -0.4)
    for (const side of [-1, 1]) {
      box(side * 4.91, 0, -3.7, 4.52, 6, 0.22, wall)
      box(side * 5.45, 0, -0.7, 0.22, 5.5, 6.1, wall)
      box(side * 5.28, 0, -0.7, 0.08, 0.28, 6.1, wood)
      plant(4.29 * side, -2.33, 1.36)
    }
    box(0, 0, -3.7, 10.8, 0.82, 0.22, wall)
    box(0, 3.68, -3.7, 10.8, 2.36, 0.22, wall)
    for (const x of [-2.7, -1.35, 0, 1.35, 2.7]) box(x, 0.8, -3.58, 0.086, 3, 0.19, ivory)
    for (const y of [0.72, 2.94, 3.62]) box(0, y, -3.58, 5.68, 0.125, 0.23, ivory)
    box(0, 0, -3.52, 10.8, 0.18, 0.12, wood)
    if (p === 'home') {
      for (const side of [-1, 1]) {
        for (let i = 0; i < 5; i++)
          box(
            (2.46 + i * 0.124) * side,
            0.11,
            -3.26 + (i % 2) * 0.05,
            0.15,
            3.72,
            0.13,
            i % 2 ? ruby : '#c66365',
          )
        box(side * 3.94, 1.43, -3.48, 1.16, 1.43, 0.12, wood)
        box(side * 3.94, 1.54, -3.4, 0.95, 1.2, 0.06, ivory)
        box(side * 3.94, 1.65, -3.35, 0.76, 0.98, 0.04, side > 0 ? teal : '#e58667')
        k.ball(side * 3.93, 2.22, -3.31, 0.2, '#ffcb7c', { kz: 0.15 })
      }
      box(0, 0.02, 0.32, 5.6, 0.02, 3.92, ruby)
      box(0, 0.04, 0.32, 5.4, 0.014, 3.73, '#ffd688')
      box(0, 0.054, 0.32, 5.21, 0.012, 3.56, '#ac4453')
      for (let i = -5; i <= 5; i++)
        for (const z of [-1.22, 1.86]) box(0.45 * i, 0.068, z, 0.105, 0.008, 0.105, '#ffd584', { ry: PI / 4 })
    } else if (p === 'cinema') {
      box(0, 0.58, -3.3, 6.23, 3.54, 0.18, ink)
      box(0, 0.7, -3.19, 6, 3.28, 0.13, '#fff2cd')
      for (let i = 0; i < 8; i++) {
        const x = i * 0.87 - 3
        box(x, 0.1, -2.43, 0.77, 1.12, 0.33, ruby)
        box(x, 0.45, -2.27, 0.77, 0.24, 0.66, '#bd4451')
      }
      k.ball(0, 2.35, -3.05, 0.94, ruby, { kz: 0.08 })
      k.cyl(0, 0, 0, 0.45, 0.45, 0.1, ivory, { y: 2.35, z: -2.94, rx: PI / 2, seg: 3 })
    } else if (p === 'library' || p === 'shop') {
      for (const x of [-3.85, 3.85]) {
        box(x, 0, -3.21, 2.58, 3.74, 0.72, wood)
        for (let i = 0; i < 5; i++) {
          box(x, 0.24 + i * 0.67, -2.83, 2.55, 0.08, 0.42, '#724334')
          for (let j = 0; j < 10; j++)
            box(
              x + (j - 4.5) * 0.24,
              0.32 + i * 0.67,
              -2.84,
              0.21,
              0.33 + rnd() * 0.25,
              0.27,
              [teal, ivory, ruby, gold][Math.floor(rnd() * 4)],
            )
        }
      }
      if (p === 'shop')
        for (const [i, w] of ['szalik', 'płaszcz', 'okulary'].entries())
          k.at((i - 1) * 1.32, 1.54, -3.1, 0, () => drawShape(k, CITY_STOCK[w], CITY_STOCK), 0.94)
    } else if (p === 'gym') {
      for (let j = 0; j < 2; j++)
        for (const x of [-3.76, 3.76]) {
          const y = 0.65 + j * 0.72
          box(x, y, -3.06, 2.15, 0.095, 0.15, ink)
          for (const z of [-0.74, 0.74])
            k.cyl(0, 0, 0, 0.34, 0.34, 0.23, j ? ruby : jade, { y, x: x + z, z: -3.06, rz: PI / 2, seg: 16 })
        }
      for (let i = -1; i <= 1; i++) box(i * 2.83, 0.014, 0.1, 1.37, 0.024, 3.82, i ? teal : '#bc6b6b')
    } else if (p === 'pool') {
      box(0, 0.032, -2.61, 8.25, 0.04, 1.59, '#3ab8d6')
      for (let i = -20; i <= 20; i++) k.ball(i * 0.2, 0.069, -2.6, 0.092, i % 4 ? ivory : ruby)
      for (const x of [-3.9, -3.34]) k.cyl(x, 0.04, -1.94, 0.04, 0.04, 0.92, ink)
    } else if (p === 'hall' || p === 'florist') {
      for (let i = -6; i <= 6; i++) {
        plant(i * 0.71, -2.9, 1 + rnd())
        for (let j = 0; j < 4; j++)
          k.ball(i * 0.71 + j * 0.09, 1.4 + rnd(), -2.37, 0.156, [ruby, ivory, gold, '#e899a7'][j])
      }
      if (p === 'hall') for (const x of [-2.44, 2.44]) k.cyl(x, 0, -3.18, 0.19, 0.15, 4.45, ivory)
    } else {
      const accent = { bistro: pine, market: gold, cafe: ruby, bakery: '#c27838' }[p] || ruby
      awning(k, 0, 3.04, -3.0, 8.4, 1.0, ivory, accent)
      box(0, 0, -2.87, 7.88, 1.02, 1.0, accent)
      box(0, 1.02, -2.87, 8.12, 0.115, 1.12, ivory)
      for (let i = 0; i < 11; i++)
        k.at(
          (i - 5) * 0.67,
          1.14,
          -2.86,
          0.24,
          () => drawShape(k, CITY_STOCK[pools[p][i % pools[p].length]], CITY_STOCK),
          0.47,
        )
    }
    for (const x of [-2.56, 0, 2.56]) {
      k.cyl(x, 3.09, -1.4, 0.016, 0.018, 2.41, ink)
      k.ball(x, 3.08, -1.4, 0.155, '#ffe9a8')
      k.cyl(x, 3.06, -1.4, 0.38, 0.16, 0.28, gold, { seg: 18 })
    }
  }
  if (!a.home)
    for (const [x, z] of dateMarks) {
      k.cyl(x, 0.025, z, 0.69, 0.65, 0.1, wood, { seg: 32 })
      k.cyl(x, 0.125, z, 0.56, 0.58, 0.35, jade, { seg: 32 })
      k.cyl(x, 0.475, z, 0.72, 0.72, 0.09, gold, { seg: 32 })
      k.cyl(x, 0.565, z, 0.69, 0.69, 0.047, ivory, { seg: 32 })
    }
  const mesh = k.mesh(solid)
  scene.add(mesh)
  return mesh
}

function releaseRoom() {
  const previous = roomStage
  if (!previous) return
  roomStage = null
  previous.destroy()
  if (!host.hidden) {
    host.prepend(renderer.domElement)
    resize()
    wake()
  }
}
sheet.addEventListener('close', () => {
  if (!sheet.open) releaseRoom()
})
function mountRoom(a) {
  releaseRoom()
  try {
    init()
    return buildInterior(a)
  } catch (error) {
    fallback(error)
    return null
  }
}
function buildInterior(a) {
  const element = a.root.querySelector('.cityWindow')
  const surface = renderer.domElement
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(36, 1, 0.05, 95)
  const solid = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  lightScene(scene)
  const structure = venueSet(a, scene, solid)
  const party = [a.g.me, a.id].filter(Boolean).map((id, i) => {
    const hero = actor(id, true)
    hero.body.scale.setScalar(0.81)
    hero.parent.position.set(i ? 0.91 : a.id ? -0.91 : 0, 0.085, i ? 0.46 : 0.68)
    hero.direction = i ? -0.3 : 0.24
    scene.add(hero.parent)
    return hero
  })
  const spots = a.home ? homeMarks : dateMarks
  const collection = new T.Group()
  scene.add(collection)
  let frame = 0,
    last = 0,
    dirty = true,
    items = [],
    itemKey = '',
    stageW = 0,
    stageH = 0
  const pointerRay = new T.Raycaster()
  const controller = new AbortController(),
    signals = { signal: controller.signal }
  const board = { update, visit, gesture, destroy }
  roomStage = board
  cancelAnimationFrame(raf)
  element.insertBefore(surface, element.querySelector('.cityPins'))
  element.classList.add('rendered')
  function props() {
    const choices = roomPins(a)
    const key = choices.map((v) => v.key + !!v.placed).join()
    if (itemKey === key) return
    itemKey = key
    collection.clear()
    items = []
    for (const choice of choices) {
      const { slot: i, key } = choice
      const [x, z] = spots[i]
      if (a.home && !choice.placed) continue
      const object = buildThing(a.home ? modelOf[key] : key, CITY_STOCK)
      const holder = new T.Group(),
        model = new T.Mesh(object.geometry, solid)
      const { w, h, d } = object.size
      const limit = a.home
        ? { pot: 0.84, chair: 1.55, plant: 1.67, lamp: 1.11, vinyl: 1.14, table: 1.79 }[key]
        : 1.21
      const scale = limit / Math.max(w, h, d)
      model.scale.setScalar(scale)
      model.rotation.y = -x * 0.112 + 0.065
      holder.position.set(x, a.home ? 0.084 : 0.618, z)
      holder.add(model)
      const blob = shadow.clone()
      blob.scale.setScalar(0.83 * limit)
      blob.rotation.x = -PI / 2
      blob.position.y = 0.008
      holder.add(blob)
      collection.add(holder)
      items[i] = { holder, model, h: h * scale }
    }
  }
  function size() {
    const w = element.clientWidth,
      h = element.clientHeight
    if (!w || !h || (w === stageW && h === stageH)) return
    stageW = w
    stageH = h
    renderer.setPixelRatio(Math.min(1.75, devicePixelRatio))
    renderer.setSize(w, h, false)
    renderer.setViewport(0, 0, w, h)
    camera.aspect = w / h
    const dist = Math.max(9.56, 14.95 / camera.aspect)
    const lift = a.home ? 0.462 : 0.338
    camera.position.set(0.03, 1.04 + dist * Math.sin(lift), dist * Math.cos(lift) - 0.1)
    camera.lookAt(0, 1.03, -0.12)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    dirty = true
  }
  function markers() {
    for (const el of element.querySelectorAll('.cityPin')) {
      const i = +el.dataset.id,
        [x, z] = spots[i],
        obj = items[i]
      const y = obj ? obj.h + obj.holder.position.y + 0.32 : 0.21
      const v = new T.Vector3(x, y, z).project(camera)
      putLabel(
        el,
        Math.max(21, Math.min(stageW - 21, ((v.x + 1) * stageW) / 2)),
        Math.max(21, Math.min(stageH - 21, ((1 - v.y) * stageH) / 2)),
      )
    }
  }
  function tick() {
    frame = 0
    if (roomStage !== board || !roomIsCurrent(a) || document.hidden || lookup.open || voiceLab.open) return
    try {
      const motion = !calm(),
        now = clock(),
        dt = Math.min(0.09, now - last),
        t = motion ? now : 0
      if (!dirty && dt < 1 / 29) {
        frame = requestAnimationFrame(tick)
        return
      }
      last = now
      if (dirty) {
        size()
        markers()
      }
      for (const [i, character] of party.entries()) {
        const target = character.target,
          here = character.parent.position
        const dx = target ? target.x - here.x : 0,
          dz = target ? target.z - here.z : 0
        const length = Math.hypot(dx, dz),
          step = motion ? dt * 4.4 : Infinity
        const moving = length > step
        if (moving) {
          here.x += (dx * step) / length
          here.z += (dz * step) / length
        } else if (target) {
          here.x = target.x
          here.z = target.z
          character.target = null
          character.anim = target.anim
          character.start = now + 0.15 * i
        }
        pose3(character, dt, t, moving ? Math.atan2(dx, dz) : character.direction, moving)
      }
      if (!a.home)
        items.forEach(({ model }, i) => {
          model.rotation.y = -spots[i][0] * 0.15 + 0.09 + Math.sin(t * 1.6 + i) * 0.15
          model.position.y = a.found.includes(a.items[i]) ? 0.1 : 0.02
        })
      renderer.render(scene, camera)
      dirty = false
      if (motion) frame = requestAnimationFrame(tick)
    } catch (error) {
      fallback(error)
    }
  }
  function wakeBoard() {
    if (roomStage !== board) return
    dirty = true
    if (!frame) frame = requestAnimationFrame(tick)
  }
  function update() {
    if (roomStage !== board) return
    props()
    wakeBoard()
  }
  function gesture(anim) {
    for (const [i, hero] of party.entries()) {
      hero.anim = anim
      hero.start = clock() + 0.15 * i
      if (hero.target) hero.target.anim = anim
    }
    wakeBoard()
  }
  function approachSpot(x, z, anim = 'wave') {
    const sign = x >= 0 ? -1 : 1
    for (const [i, hero] of party.entries()) {
      const wide = a.home ? 2.16 : 3.37
      const u = T.MathUtils.clamp(x + i * sign * 1.46, -wide, wide)
      const v = T.MathUtils.clamp(z - 0.09 * i, a.home ? -0.68 : 0.13, a.home ? 1.46 : 2.69)
      hero.target = { x: u, z: v, anim }
      hero.direction = (i ? -1 : 1) * sign * 0.26
    }
    wakeBoard()
  }
  function visit(i, ok) {
    const [x, z] = spots[i]
    approachSpot(x, z + (z > 1.3 ? -1 : 1.18), ok ? 'clap' : 'think')
  }
  surface.addEventListener(
    'click',
    (e) => {
      if (roomStage !== board || !roomIsCurrent(a)) return
      const r = surface.getBoundingClientRect()
      pointerRay.setFromCamera(
        { x: (2 * (e.clientX - r.left)) / r.width - 1, y: 1 - (2 * (e.clientY - r.top)) / r.height },
        camera,
      )
      const hit = pointerRay.intersectObject(collection, true)[0]
      if (hit) {
        const index = items.findIndex((v) => v?.holder === hit.object.parent)
        const pin = element.querySelector('[data-do="city-target"][data-id="' + index + '"]')
        if (pin) {
          pin.click()
          return
        }
      }
      const { origin, direction } = pointerRay.ray
      if (direction.y < -0.01) {
        const d = -origin.y / direction.y
        approachSpot(origin.x + direction.x * d, origin.z + direction.z * d)
      }
    },
    signals,
  )
  document.addEventListener(
    'keydown',
    (e) => {
      if (
        roomStage !== board ||
        !roomIsCurrent(a) ||
        lookup.open ||
        voiceLab.open ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        e.target.matches('input,select,textarea')
      )
        return
      const dir = {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        w: [0, -1],
        a: [-1, 0],
        s: [0, 1],
        d: [1, 0],
      }[e.key]
      if (!dir) return
      e.preventDefault()
      e.stopPropagation()
      const pos = party[0].target || party[0].parent.position
      approachSpot(pos.x + 0.48 * dir[0], pos.z + 0.48 * dir[1])
    },
    { ...signals, capture: true },
  )
  const observer = new ResizeObserver(wakeBoard)
  observer.observe(element)
  for (const el of [lookup, voiceLab]) el.addEventListener('close', wakeBoard, signals)
  document.addEventListener('visibilitychange', wakeBoard, signals)
  function destroy() {
    controller.abort()
    observer.disconnect()
    cancelAnimationFrame(frame)
    element.classList.remove('rendered')
    element.querySelector('.cityRenderState').hidden = false
    element.querySelector('.cityRenderState').textContent = localText('Illustrated mode')
    for (const pin of element.querySelectorAll('.cityPin')) pin.removeAttribute('style')
    for (const hero of party) releaseActor(hero)
    structure.geometry.dispose()
    solid.dispose()
    scene.clear()
    if (element.contains(surface)) surface.remove()
    a.scene = null
  }
  props()
  size()
  tick()
  return roomStage === board ? board : null
}

// User-driven motion is separate from quick travel and never calls visit().
let rover = null,
  inspection = null,
  scanning = false,
  hunt = null
const pressed = new Map()
let stick = [0, 0],
  stickId = null,
  lastCheckpoint = null
const movingByHand = () => pressed.size > 0 || stick[0] !== 0 || stick[1] !== 0
const roaming = () => !!(rover && (movingByHand() || rover.walkTo || rover.step))
const inCity = () => !host.hidden && game === session && game?.stage === 'town' && !roomStage
function newRover(g) {
  const [x, z] = xy(g.pos),
    sp = g.citySpot
  const valid =
    Array.isArray(sp) &&
    sp.length >= 4 &&
    sp[0] === g.day &&
    sp[1] === g.pos &&
    Number.isInteger(sp[2]) &&
    Number.isInteger(sp[3]) &&
    world.floor.can(sp[2] / 100, sp[3] / 100)
  const p = valid ? [sp[2] / 100, sp[3] / 100] : [x - 1.04, z + 0.15]
  const facing = valid && Number.isInteger(sp[4]) && Math.abs(sp[4]) < 400 ? sp[4] / 100 : 0.18
  lastCheckpoint = valid ? sp.join('/') : null
  return { p, face: facing, moved: valid, walkTo: null, step: false, changed: false, near: g.pos }
}
function saveFeet() {
  if (!inCity() || !rover?.changed) return
  const spot = [
    game.day,
    game.pos,
    ...rover.p.map((n) => Math.round(n * 100)),
    Math.round(turnDelta(0, rover.face) * 100),
  ]
  if (spot.join('/') !== lastCheckpoint) {
    snapCityWalk(game)
    game.citySpot = spot
    lastCheckpoint = spot.join('/')
    storeGame()
  }
  rover.changed = false
}
function resetStick() {
  stick = [0, 0]
  stickId = null
  q('.cw-stick')?.style.removeProperty('--sx')
  q('.cw-stick')?.style.removeProperty('--sy')
}
function stopFeet(save = true) {
  pressed.clear()
  resetStick()
  if (!rover) return
  rover.walkTo = null
  rover.step = false
  host.classList.remove('cw-treading')
  if (save) saveFeet()
}
function steerKey(key, vec) {
  if (view || walking || topic || quiz || inspection || !rover) return
  rover.walkTo = null
  pressed.set(key, vec)
  hideIntro()
  wake()
}
window.addEventListener('keyup', (e) => {
  if (!pressed.delete(e.key.toLowerCase())) return
  if (!pressed.size && !stickId) stopFeet()
  wake()
})
window.addEventListener('blur', () => stopFeet())
window.addEventListener('pagehide', () => stopFeet())
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopFeet()
})
function installStick() {
  const node = q('.cw-stick')
  function move(e) {
    if (e.pointerId !== stickId) return
    const box = node.getBoundingClientRect(),
      r = box.width * 0.36
    const x = e.clientX - box.x - box.width * 0.5,
      y = e.clientY - box.y - box.height * 0.5
    const m = Math.hypot(x, y)
    stick = m < r * 0.14 ? [0, 0] : [x / Math.max(r, m), y / Math.max(r, m)]
    node.style.setProperty('--sx', r * stick[0] + 'px')
    node.style.setProperty('--sy', r * stick[1] + 'px')
    wake()
  }
  node.onpointerdown = (e) => {
    if (stickId != null || view || walking || topic || quiz || inspection || e.button > 0) return
    e.preventDefault()
    stopFeet()
    stickId = e.pointerId
    node.setPointerCapture(stickId)
    hideIntro()
    move(e)
  }
  node.onpointermove = move
  node.onpointerup =
    node.onpointercancel =
    node.onlostpointercapture =
      (e) => {
        if (e.pointerId !== stickId) return
        stopFeet()
        wake()
      }
}
function targetGround(dest) {
  if (!rover || !inCity() || walking || topic || quiz || inspection || view) return
  stopFeet()
  const path = world.floor.route(rover.p, dest)
  hideIntro()
  if (!path) {
    notice(localText('No path here'))
    return
  }
  const line = linePath(path)
  if (line.total < 0.095) return
  rover.walkTo = { line, s: 0 }
  wake()
}
function hideIntro() {
  q('.cw-intro')?.remove()
}
function closestStop(p) {
  let best = game.pos,
    d = cityDist(p, xy(best))
  for (let i = 0; i < 16; i++) {
    const n = cityDist(p, xy(i))
    if (n + 0.02 < d) {
      best = i
      d = n
    }
  }
  return { id: best, d }
}
function ticket(pos, near) {
  const k = VENUES[pos],
    line = PLACE_WORDS[pos]
  q('.cw-stop').innerHTML =
    '<div class="cw-copy"><b lang="pl">' +
    sentence(COACH, line) +
    '</b><small>' +
    localText(PLACES[k][0]) +
    '</small></div>' +
    speakBtn(COACH, line)
  q('.cw-name b').textContent = districtFor(pos)
  q('.cw-life').innerHTML = streetDayControls(pos, near)
  const label = near ? txt('enter') : localText('Go')
  const entry = q('[data-city=enter]')
  entry.innerHTML = label + icon('arrow')
  entry.setAttribute('aria-label', label + ' · ' + PLACES[k][1])
  entry.title = near ? (k === 'home' ? txt('enter') : txt('visit')) : localText('Walk here')
}
function footStep(dt) {
  const a = rover
  if (!a || walking || topic || quiz || inspection || view) return
  let [u, v] = stick
  for (const [x, z] of pressed.values()) {
    u += x
    v += z
  }
  let dest = null,
    step = dt * 4.45,
    focus = null
  if (u || v) {
    const n = Math.max(Math.hypot(u, v), 1)
    const theta = angle + 0.13,
      c = Math.cos(theta),
      s = Math.sin(theta)
    const dx = ((c * u + s * v) / n) * step,
      dz = ((c * v - s * u) / n) * step
    const [x, z] = a.p,
      count = Math.max(1, Math.ceil(step / 0.105))
    let p = x,
      r = z
    for (let i = 0; i < count; i++) {
      if (world.floor.can(p + dx / count, r)) p += dx / count
      if (world.floor.can(p, r + dz / count)) r += dz / count
    }
    dest = [p, r]
  } else if (a.walkTo) {
    const trip = a.walkTo
    trip.s = Math.min(trip.line.total, trip.s + step)
    dest = trip.line.at(trip.s)
    if (trip.s >= trip.line.total) {
      focus = trip.focus
      a.walkTo = null
    }
  }
  a.step = !!(dest && cityDist(a.p, dest) > 0.0001)
  if (a.step) {
    a.face += turnDelta(a.face, bearing(a.p, dest)) * Math.min(1, dt * 15)
    a.moved = a.changed = true
    a.p = dest
    const near = closestStop(dest)
    if (near.d <= 2.35 && game.pos !== near.id) game.pos = near.id
    const atDoor = near.d <= 2.72 && near.id === game.pos
    if (a.near !== near.id || a.atDoor !== atDoor) ticket(near.id, atDoor)
    a.near = near.id
    a.atDoor = atDoor
  }
  if (focus && focus === hunt && distanceToSpot(focus) < 9.6) faceSight(focus)
  host.classList.toggle('cw-treading', a.step)
  if (!movingByHand() && !a.walkTo && a.changed) saveFeet()
}
function travelFromFeet() {
  const n = closestStop(rover.p)
  if (n.d > 2.72 || n.id !== game.pos) return go(n.id)
  stopFeet()
  game.citySpot = null
  walk(game.pos, true)
}
function jumpTo(stop, done) {
  stopFeet()
  game.citySpot = null
  arrive(stop)
  done?.()
}
function enterStreetSight(id) {
  stopFeet()
  if (id === 'radar') return overview()
  if (id === 'scan') {
    searchMode(!scanning)
    return
  }
  if (id === 'book') {
    cityBook()
    return
  }
  if (id === 'close-card') {
    closeInspection()
    return
  }
  if (id === 'end-hunt') {
    hunt = null
    searchMode(false)
    return
  }
  if (id === 'ride') {
    choosePlatform()
    return
  }
  if (id === 'ride-end') {
    finishRide()
    return
  }
  if (id.startsWith('ride-')) {
    boardLine(Number(id.slice(5)))
    return
  }
  if (id.startsWith('look-')) {
    inspect(world.sights[+id.slice(5)])
    return
  }
  if (id.startsWith('door-')) {
    closeInspection()
    go(+id.slice(5))
    return
  }
  if (id.startsWith('talk-')) talkTo(nearby.find((n) => n.id === id.slice(5)))
}
function guideRadar() {
  const c = q('.cw-radar canvas')
  if (!c || !rover || !world || view || quiz || topic || inspection) return
  const d = c.getContext('2d')
  const [x, z] = rover.p
  d.save()
  d.clearRect(0, 0, 180, 180)
  d.translate(90, 90)
  d.rotate(angle + 0.13)
  const X = (a) => (a - x) * 3.85,
    Y = (b) => (b - z) * 3.85
  d.fillStyle = '#edd8b0'
  d.fillRect(-150, -150, 300, 300)
  d.fillStyle = '#86c9ce'
  for (let i = -38; i <= 38; i++) d.fillRect(X(mid(z + i) - 4.96), Y(z + i), 38.2, 4.35)
  const path = (a, color, r) => {
    d.strokeStyle = color
    d.lineWidth = r
    d.beginPath()
    a.forEach(([u, w], i) => d[i ? 'lineTo' : 'moveTo'](X(u), Y(w)))
    d.stroke()
  }
  for (const lane of roads3) path(lane.path, '#c29b79', 7)
  path(rail3.path, '#b85444', 3)
  for (const edge of world.edges) path(edge, '#fff6dc', 4)
  const dot = (a, b, color, r) => {
    d.fillStyle = color
    d.beginPath()
    d.arc(a, b, r, 0, Math.PI * 2)
    d.fill()
  }
  for (let i = 0; i < 16; i++) {
    const [u, v] = xy(i)
    d.fillStyle = '#985335'
    d.fillRect(X(u) - 5, Y(v - 3) - 4, 10, 8)
  }
  for (const n of locals) {
    const [u, v] = n.placed || n.p
    dot(X(u), Y(v), '#294863', 4.4)
    dot(X(u), Y(v), '#fff3be', 2.52)
  }
  if (hunt) {
    const u = X(hunt.x),
      w = Y(hunt.z),
      k = Math.max(1, Math.hypot(u, w) / 76)
    dot(u / k, w / k, '#75422c', 8.4)
    dot(u / k, w / k, '#ffb100', 5.8)
  }
  d.rotate(-rover.face)
  d.fillStyle = '#a83534'
  d.strokeStyle = '#fff9ea'
  d.lineWidth = 3
  d.beginPath()
  d.moveTo(0, 14)
  d.lineTo(9, -9)
  d.lineTo(0, -6)
  d.lineTo(-9, -9)
  d.closePath()
  d.stroke()
  d.fill()
  d.restore()
}

// Live scene picking. A moving car, tram or person keeps its own identity when selected.
const lensPicture =
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round"><circle cx="10.1" cy="10" r="6.8"/><path d="m15.3 15.3 5.3 5.3M7 10h6M10 7v6"/></svg>'
function streetControls() {
  const wrap = document.createElement('div')
  wrap.className = 'cw-controls'
  wrap.innerHTML =
    '<div class="cw-neighbours"><div></div><div></div><div></div></div>' +
    '<div class="cw-dots"></div><div class="cw-aim" hidden></div>' +
    '<div class="cw-stick" role="group" aria-label="' +
    localText('Move') +
    '"><i></i><b></b></div>' +
    ctl(
      'radar',
      '<canvas width="180" height="180" aria-hidden="true"></canvas><i>N</i>',
      txt('view'),
      'cw-radar',
    ) +
    '<div class="cw-tools3">' +
    ctl('scan', lensPicture, localText('Look around'), 'cw-scan') +
    ctl(
      'book',
      icon('book') + '<span>' + sightCount(game) + '/' + CITY_SIGHTS.length + '</span>',
      localText('Street discoveries'),
      'cw-sightbook',
    ) +
    '</div>' +
    '<div class="cw-quest" hidden></div>'
  host.appendChild(wrap)
  installStick()
  if (!rover.moved && !sightCount(game) && game.pos === 0 && !greetedCity.has(game)) {
    greetedCity.add(game)
    const tip = document.createElement('div')
    tip.className = 'cw-intro'
    tip.textContent = localText(
      innerWidth >= 840
        ? 'WASD to walk · F to talk · I to inspect · Drag to turn'
        : 'Tap the ground to walk. Tap people and things.',
    )
    wrap.appendChild(tip)
    setTimeout(() => tip.remove(), 7200)
  }
  if (rover.moved) {
    const n = closestStop(rover.p)
    rover.near = n.id
    rover.atDoor = n.d <= 2.72 && game.pos === n.id
    ticket(n.id, rover.atDoor)
  }
  setQuest()
}
const greetedCity = new WeakSet()
function distanceToSpot(s) {
  return Math.hypot(s.x - rover.p[0], s.z - rover.p[1])
}
function markerVisible(s) {
  if (s.target && !s.target.visible) return false
  if (s.target?.parent?.visible === false) return false
  if (distanceToSpot(s) > 13.5 && s !== hunt) return false
  if (s.word === 'trawa' && !world.floor.can(s.x, s.z)) return false
  return true
}
function searchMode(on) {
  scanning = on
  hideIntro()
  host.classList.toggle('cw-scanning', on)
  q('[data-city=scan]')?.setAttribute('aria-pressed', String(on))
  if (!on) q('.cw-dots')?.replaceChildren()
  wake()
}
function worldTap(e) {
  if (!rover || !inCity() || view || walking || topic || quiz || slide) return
  if (inspection) {
    closeInspection()
    return
  }
  const rect = renderer.domElement.getBoundingClientRect()
  const x = e.clientX - rect.x,
    y = e.clientY - rect.y
  ray.setFromCamera({ x: (x / rect.width) * 2 - 1, y: 1 - (y / rect.height) * 2 }, cam)
  if (!scanning) {
    for (const n of nearby) {
      if (!n.actor.parent.visible || n.distance > 10.2) continue
      if (ray.intersectObject(n.actor.parent, true).length) {
        talkTo(n)
        return
      }
    }
    if (ray.intersectObject(cast[0].parent, true).length) {
      gesture()
      return
    }
  }
  // Compute a screen-space target even for thin posts, spokes and small roadside signs.
  let match = null,
    best = Infinity
  for (const s of world.sights) {
    if (!markerVisible(s)) continue
    if (!scanning && ['ulica', 'przejście', 'trawa', 'most', 'rzeka'].includes(s.word)) continue
    const [u, v, d] = screen(s.x, s.y, s.z)
    if (d < 0 || d > 1) continue
    const size = clampXZ(Math.abs(screen(s.x, s.y + s.r, s.z)[1] - v), 15, 74)
    const ratio = Math.hypot(u - x, v - y) / size
    if (ratio < 1.12 && ratio < best) {
      best = ratio
      match = s
    }
  }
  const moving = world.sights.filter((s) => s.moving && markerVisible(s) && s.target)
  const hits = ray.intersectObjects(
    moving.map((s) => s.target),
    true,
  )
  if (hits.length) {
    let object = hits[0].object
    while (object) {
      const spot = moving.find((s) => s.target === object)
      if (spot) {
        match = spot
        break
      }
      object = object.parent
    }
  }
  if (match) return inspect(match)
  const hit = ray
    .intersectObjects(
      world.targets.filter((t) => t.visible),
      false,
    )
    .find((h) => h.point.y > 0.24)
  if (hit && hit.distance < 32) {
    const spot = world.sights.find((s) => s.venue === hit.object.userData.i)
    if (spot) return inspect(spot)
  }
  if (ray.ray.direction.y >= -0.0001) return
  const walkingSpot = ray.ray.at((0.075 - ray.ray.origin.y) / ray.ray.direction.y, new T.Vector3())
  if (!walkingSpot) return
  const { x: a, z: b } = walkingSpot
  if (scanning && !hunt?.moving) {
    const bridge = crossings.some(([lo, hi, h]) => a >= lo && a <= hi && Math.abs(h - b) < 1.17)
    const w = bridge
      ? 'most'
      : Math.abs(a - mid(b)) < 4.96
        ? 'rzeka'
        : roads3.some((l) => l.nearest(a, b).dist < 1.41)
          ? 'ulica'
          : world.edges.some(([l, r]) => linePath([l, r]).nearest(a, b).dist < 1.42)
            ? 'ulica'
            : 'trawa'
    const spot = world.sights
      .filter((s) => s.word === w)
      .sort((l, r) => cityDist([l.x, l.z], [a, b]) - cityDist([r.x, r.z], [a, b]))[0]
    return inspect(spot || { word: w, x: a, y: 0.1, z: b, venue: -1 })
  }
  targetGround([a, b])
}
function setQuest() {
  const el = q('.cw-quest')
  if (!el) return
  el.hidden = !hunt
  if (!hunt) {
    el.innerHTML = ''
    return
  }
  el.innerHTML =
    '<div><small>' +
    localText('Find') +
    '</small><b lang="pl">' +
    words(hunt.word) +
    '</b></div>' +
    wordAudio(hunt.word) +
    ctl('end-hunt', icon('close'), txt('close'))
}
function seek(w) {
  if (!inCity() || !CITY_SIGHTS.includes(w)) return
  stopFeet()
  if (view) overview()
  closeInspection()
  searchMode(false)
  const all = world.sights.filter((s) => s.word === w)
  hunt = all.sort((a, b) => distanceToSpot(a) - distanceToSpot(b))[0] || null
  setQuest()
  if (hunt) {
    // The magnifier holds a moving subject in place. The player can still walk or turn it off.
    if (hunt.moving) searchMode(true)
    if (distanceToSpot(hunt) < 9.6) faceSight(hunt)
    sayMaybe('word', w)
  }
  wake()
}
function faceSight(s) {
  const [x, z] = rover.p
  angle = turnDelta(0, Math.atan2(x - s.x, z - s.z) - 0.13)
  scale = 1.08
  elevation = 0.07
}
function inspect(s) {
  if (!s || !CITY_SIGHTS.includes(s.word) || !inCity()) return
  if (inspection) closeInspection()
  stopFeet()
  const w = s.word,
    found = hunt?.word === w
  if (found) {
    hunt = null
    setQuest()
  }
  searchMode(false)
  inspection = s
  noteSight(game, w, found)
  const trail = progressTrail(game, 'sight', w)
  if (trail) {
    storeGame()
    syncCityBalance(game)
  }
  const count = sightCount(game) + '/' + CITY_SIGHTS.length
  q('.cw-sightbook span').textContent = count
  const card = document.createElement('aside')
  card.className = 'cw-inspector'
  card.setAttribute('aria-live', 'polite')
  const title = found ? localText('Found it!') : localText('Street discoveries')
  const go =
    s.venue >= 0
      ? ctl('door-' + s.venue, icon('pin') + localText('Walk here'), localText('Walk here'), 'cw-jump')
      : ''
  const ride = ['tramwaj', 'przystanek'].includes(w)
    ? ctl('ride', localText('Ride tram 9') + icon('arrow'), localText('Ride tram 9'), 'cw-jump')
    : ''
  const save = game.savedWords?.some((entry) => entry.key === w)
  card.innerHTML =
    '<div class="cw-what"><small>' +
    title +
    ' · ' +
    count +
    '</small><b lang="pl">' +
    words(w) +
    '</b><span>' +
    localText(DICT[w][1]) +
    '</span></div>' +
    '<div class="cw-audio">' +
    wordAudio(w) +
    wordAudio(w, true) +
    ctl('close-card', icon('close'), txt('close')) +
    '</div>' +
    '<div class="cw-detail">' +
    button(
      'save-term',
      localText(save ? 'Saved to My words' : 'Save to My words'),
      save ? 'check' : 'book',
      'soft slim',
      'data-id="' + w + '" aria-pressed="' + !!save + '"',
    ) +
    (trail ? lifeButton('trails', localText('City missions'), 'map') : go + ride) +
    '</div>'
  host.appendChild(card)
  host.classList.add('cw-inspected')
  card.querySelector('[data-city=close-card]').focus({ preventScroll: true })
  sayMaybe('word', w)
  wake()
}
function closeInspection() {
  if (!inspection) return
  inspection = null
  q('.cw-inspector')?.remove()
  host.classList.remove('cw-inspected')
  hush()
  if (inCity()) host.focus({ preventScroll: true })
  wake()
}
let radarTime = 0
function paintStreet(t) {
  if (t - radarTime > 0.098 || dirty || !t || roaming()) {
    guideRadar()
    radarTime = t
  }
  const head = q('.cw-radar i')
  if (head) head.style.transform = 'rotate(' + (angle + 0.13) + 'rad)'
  const goal = q('.cw-aim')
  const end = rover.walkTo?.line.path.at(-1)
  goal.hidden = !end || !!(walking || view || topic || quiz || inspection)
  if (!goal.hidden) {
    const [u, v] = screen(end[0], 0.082, end[1])
    putLabel(goal, u, v)
  }
  const dots = q('.cw-dots')
  if (!(scanning || hunt || inspection) || view || walking || topic || quiz) {
    if (dots.childElementCount) dots.replaceChildren()
    return
  }
  const W = innerWidth,
    H = innerHeight,
    wide = H < 510 && W > H
  const at = inspection || hunt
  const survey = scanning && !hunt?.moving
  const spots = inspection
    ? [inspection]
    : survey
      ? world.sights.filter(markerVisible).sort((a, b) => distanceToSpot(a) - distanceToSpot(b))
      : [hunt]
  if (hunt && survey && !inspection) spots.unshift(hunt)
  const wordsShown = new Set(),
    coords = []
  const blockers = Array.from(
    host.querySelectorAll('.cw-quest,.cw-dock,.cw-stick,.cw-tools3,.cw-talk,.cw-radar,.cw-inspector'),
  )
    .filter((el) => el.offsetWidth && getComputedStyle(el).visibility !== 'hidden')
    .map((el) => el.getBoundingClientRect())
  const clear = (x, y) =>
    !blockers.some((r) => x > r.left - 24 && x < r.right + 24 && y > r.top - 24 && y < r.bottom + 24)
  function nudge(x, y) {
    if (clear(x, y)) return [x, y]
    for (let r = 16; r < Math.max(W, H); r += 16)
      for (let k = 0; k < 16; k++) {
        const a = (k * PI) / 8,
          u = x - r * Math.cos(a),
          v = y - r * Math.sin(a)
        if (u >= 25 && u <= W - 25 && v >= lo && v <= hi && clear(u, v)) return [u, v]
      }
    return [x, y]
  }
  let count = 0
  const lo = wide ? 85 : W < 680 ? 153 : 100,
    hi = H - (wide ? 92 : inspection ? 199 : 176)
  for (const s of spots) {
    if (wordsShown.has(s.word)) continue
    let [u, v, d] = screen(s.x, s.y + 0.14, s.z)
    const selected = s === at
    const off = u < 0 || u > W || v < 0 || v > H || d > 1 || d < 0
    if (!selected && (off || u < 25 || u > W - 25 || v < lo || v > hi || !clear(u, v))) continue
    if (!selected && coords.some(([x, y]) => Math.hypot(x - u, y - v) < 59)) continue
    if (d > 1 || d < 0) {
      u = u > W / 2 ? 28 : W - 28
      v = hi
    }
    u = clampXZ(u, 29, W - 29)
    v = clampXZ(v, lo, hi)
    if (selected) [u, v] = nudge(u, v)
    const index = world.sights.indexOf(s)
    let pin = dots.children[count]
    if (!pin) {
      pin = document.createElement('button')
      pin.className = 'streetPin'
      dots.appendChild(pin)
    }
    const pull =
      selected && s === hunt && !inspection && ((off && distanceToSpot(s) > 6) || distanceToSpot(s) > 12)
    const key = (pull ? 'lead-' : 'look-') + index
    if (pin.dataset.city !== key || pin.classList.contains('focused') !== selected) {
      pin.dataset.city = key
      pin.classList.toggle('focused', selected)
      pin.classList.toggle('lead', pull)
      pin.title = pin.ariaLabel =
        (pull ? localText('Follow the marker') : localText('Look around')) + ' · ' + s.word
      pin.innerHTML = pull ? icon('pin') : '<i></i>'
    }
    pin.disabled = !!inspection
    putLabel(pin, u, v)
    coords.push([u, v])
    wordsShown.add(s.word)
    count++
    if (count >= (W < 600 ? 6 : 9)) break
  }
  while (dots.children.length > count) dots.lastElementChild.remove()
}
function leadTo(s) {
  if (!s) return
  const [x, z] = s.venue >= 0 ? xy(s.venue) : [s.x, s.z]
  const near =
    s.venue >= 0
      ? [x, z]
      : s.word === 'most'
        ? world.floor.snap([x, z - 1.12], 2)
        : world.floor.snap([x, z + 1.6], 5) || world.floor.snap([x, z], 5)
  if (!near) return notice(localText('No path here'))
  if (s.moving) searchMode(true)
  targetGround(near)
  if (rover.walkTo) rover.walkTo.focus = s
}
let boardingStop
function choosePlatform() {
  const at =
    inspection?.platform ??
    (inspection?.venue === VENUES.indexOf('tram') ? railTimetable.findIndex((s) => s.key === 'tram') : -1)
  boardingStop = railTimetable[at]?.s
  closeInspection()
  const list = railTimetable
    .map(({ key }, i) => {
      return ctl(
        'ride-' + i,
        '<b>9</b><span lang="pl">' +
          PLACES[key][1] +
          '<small>' +
          localText(PLACES[key][0]) +
          '</small></span>' +
          icon('arrow'),
        PLACES[key][1],
        i === at ? 'here' : '',
      )
    })
    .join('')
  modal(
    localText('Ride tram 9'),
    '<p>' +
      localText('Choose a stop. The ride is free.') +
      '</p><div class="cw-places cw-rail">' +
      list +
      '</div>',
  )
}
function boardLine(i, done) {
  if (!railTimetable[i] || !inCity()) return
  closeSheet()
  stopFeet()
  const id = VENUES.indexOf(railTimetable[i].key)
  const boardKey = railTimetable.find((s) => s.s === boardingStop)?.key
  if (!done && boardKey && currentTrail(game)?.step?.op === 'ride') {
    done = () => {
      const outcome = progressTrail(game, 'ride', VENUES[id], boardKey)
      if (outcome) routeChanged(outcome)
    }
  }
  const start = boardingStop ?? world.boulevard.current(),
    end = railTimetable[i].s
  boardingStop = undefined
  if (calm() || Math.abs(end - start) < 2) {
    world.boulevard.station(end)
    return jumpTo(id, done)
  }
  walking = {
    ride: true,
    done,
    id,
    time: clock(),
    duration: clampXZ(Math.abs(end - start) / 9, 1.55, 9),
    start,
    end,
  }
  host.classList.add('cw-moving', 'cw-riding')
  q('.cw-message').innerHTML =
    '<b>9  ·  ' +
    PLACES[railTimetable[i].key][1] +
    '</b>' +
    ctl('ride-end', icon('next'), localText('Next stop'))
  angle = 0
  scale = 1
  wake()
}
function finishRide() {
  if (!walking?.ride) return
  world.boulevard.station(walking.end)
  arrive(walking.id)
}

// Time and weather live in the scene. The calendar remains in the story.
// Keep lamps and windows in their owner's occlusion group, including on camera turns.
function makeCityAir(scene, sun, index) {
  const ambient = scene.children.find((o) => o.isHemisphereLight)
  const fill = scene.children.find((o) => o !== sun && o.isDirectionalLight)
  const rng = seeded(6609 + index),
    evening = []
  const glass = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const pen = c.getContext('2d')
  const radial = pen.createRadialGradient(32, 32, 1, 32, 32, 31)
  for (const [at, color] of [
    [0, '#ffffeaff'],
    [0.11, '#ffecb3da'],
    [0.35, '#ffc5546a'],
    [1, '#ff862300'],
  ])
    radial.addColorStop(at, color)
  pen.fillStyle = radial
  pen.fillRect(0, 0, 64, 64)
  const flare = new T.CanvasTexture(c)
  flare.colorSpace = T.SRGBColorSpace
  const halo = new T.PointsMaterial({
    map: flare,
    blending: T.AdditiveBlending,
    size: 3.1,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
  })
  function lights(k, group) {
    if (k.windows.length) {
      const b = new Kit()
      for (const { m, always } of k.windows) {
        if (!always && rng() < 0.34) continue
        b.m = m
        b.box(0, -0.5, 0.011, 0.975, 0.98, 0.004, rng() < 0.45 ? '#ffcd76' : '#ffedb9', { shade: 0 })
      }
      if (b.p.length) {
        const windows = b.mesh(glass)
        group.add(windows)
        evening.push(windows)
      }
    }
    if (k.glows.length) {
      const points = new T.BufferGeometry()
      points.setAttribute(
        'position',
        new T.Float32BufferAttribute(
          k.glows.filter((p) => p.size >= 1).flatMap((p) => [p.x, p.y, p.z + 0.085]),
          3,
        ),
      )
      const aura = new T.Points(points, halo)
      group.add(aura)
      evening.push(aura)
    }
  }
  // One instanced draw per street, including on phones. Recycle a small volume around the player.
  const count = innerWidth < 620 ? 128 : 236
  const drops = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshBasicMaterial({ transparent: true, depthWrite: false }),
    count,
  )
  const transform = new T.Object3D()
  const particles = Array.from({ length: count }, () => [
    rng() * 19,
    rng() * 11,
    rng() * 19,
    0.5 + rng(),
    rng() * 6.28,
  ])
  drops.frustumCulled = false
  drops.renderOrder = 2
  scene.add(drops)
  let period, weather
  function set(g) {
    const n = cityHour(g),
      sky = citySky(g)
    if (period === n && weather === sky) return
    period = n
    weather = sky
    const wet = sky === 'Rain',
      snow = sky === 'Snow'
    const [cap, horizon, sunColor, power, hemi, ground, boost, sx, sy, sz] = [
      [
        ['#79cddd', '#7cccec', '#ecae97', '#abbfdb'][index],
        ['#ffe7c9', '#fff1d2', '#ffd7b7', '#e7eaff'][index],
        '#fff0d6',
        2.13,
        '#fff4f5',
        '#ffdfd2',
        1.72,
        -23,
        46,
        19,
      ],
      ['#559cde', '#ffefd7', '#fff6e3', 2.28, '#fffaff', '#e9d2b2', 1.78, 10, 57, 9],
      ['#7b66a8', '#ffa775', '#ffbb81', 2.64, '#ffd9cf', '#dbabbd', 1.42, 44, 21, 19],
      ['#111532', '#394672', '#a8c6ff', 1.1, '#b3c5ff', '#b599ca', 0.99, 13, 39, -24],
    ][period]
    const clouds = wet || snow,
      night = period === 3
    const top = clouds && !night ? (wet ? '#687891' : '#8ca0c3') : cap
    const haze = clouds && !night ? (wet ? '#b8c5d2' : '#edeefd') : horizon
    const sk = scene.background.image,
      ctx = sk.getContext('2d')
    const grad = ctx.createLinearGradient(0, 0, 0, sk.height)
    grad.addColorStop(0, top)
    grad.addColorStop(0.59, haze)
    grad.addColorStop(1, haze)
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, sk.width, sk.height)
    scene.background.needsUpdate = true
    scene.fog.color.set(haze)
    sun.position.set(sx, sy, sz)
    sun.color.set(sunColor)
    sun.intensity = power * (clouds ? 0.55 : 1)
    sun.shadow.intensity = night || clouds ? 0.24 : 0.48
    sun.shadow.needsUpdate = true
    ambient.color.set(wet && !night ? '#dce4f9' : hemi)
    ambient.groundColor.set(ground)
    ambient.intensity = boost
    fill.color.set(night ? '#ffbd91' : '#bbdeff')
    fill.intensity = night ? 0.58 : 0.51
    fill.position.set(...(night ? [-3, 5, 8] : [6, 5, -12]))
    halo.opacity = night ? 0.94 : 0.68
    for (const light of evening) light.visible = light.userData.lit = n >= 2 || wet
    drops.count = ['Clear', 'Frost'].includes(sky) ? 0 : clouds ? count : Math.ceil(count * 0.24)
    drops.material.opacity = wet ? 0.62 : 0.87
    drops.material.color.set(wet ? '#d5e7ff' : snow ? '#fffafa' : sky === 'Blossom' ? '#ffbcdf' : '#f59939')
  }
  function update(t, p, overview) {
    drops.visible = !overview && !!drops.count
    if (!drops.visible) return
    const rain = weather === 'Rain',
      snow = weather === 'Snow',
      speed = rain ? 10 : snow ? 1.13 : 0.88
    const wrap = (v, m) => v - Math.floor(v / m) * m
    for (let i = 0; i < drops.count; i++) {
      const [u, v, w, r, phase] = particles[i]
      const y = wrap(v - t * speed * (0.8 + 0.28 * r), 11)
      const sway = rain ? -y * 0.14 : 0.72 * Math.sin(phase + t * r)
      const x = p[0] - 9.5 + wrap(u - p[0] + sway, 19),
        z = p[1] - 9.5 + wrap(w - p[1] + (rain ? 0 : Math.cos(phase + t)), 19)
      transform.position.set(x, y, z)
      const size = (rain ? 0.011 : snow ? 0.04 : 0.058) * r
      transform.scale.set(size, rain ? 0.205 : snow ? size : size * 0.4, rain ? size : size * 0.8)
      transform.rotation.set(
        rain ? 0 : phase + t * 1.7,
        rain ? 0 : t * 0.42 + phase,
        rain ? 0.14 : t * 1.54 + phase,
      )
      transform.updateMatrix()
      drops.setMatrixAt(i, transform.matrix)
    }
    drops.instanceMatrix.needsUpdate = true
  }
  return {
    lights,
    set,
    update,
    dispose() {
      drops.geometry.dispose()
      drops.material.dispose()
      drops.dispose()
      scene.remove(drops)
      flare.dispose()
      halo.dispose()
      glass.dispose()
    },
  }
}
function seasonGarland(k, id, x, z, season) {
  if (!['bakery', 'cafe', 'market', 'street', 'park', 'hall', 'florist'].includes(id)) return
  const palettes = [
    ['#ff99b8', '#ffedb6', '#ffdfed'],
    ['#4be1ce', '#fff6c1', '#f35658'],
    ['#d45335', '#ff9914', '#ffcb59'],
    ['#fffbd1', '#cf3948', '#64bea0'],
  ]
  for (let j = 0; j <= 32; j++) {
    const t = (j - 16) / 16,
      u = x + 3.6 * t,
      y = 2.58 + 0.42 * t * t
    k.box(u, y, z, 0.239, 0.023, 0.02, '#5e4d44', { rz: 0.23 * t, snow: 0 })
    if (j === 0 || j === 32) k.cyl(u, 2.1, z, 0.02, 0.02, 0.94, '#423649')
    if (j % 2 === 1) {
      const color = palettes[season][Math.floor(j / 2) % 3]
      if (season === 1) k.cyl(u, y - 0.19, z, 0.012, 0.102, 0.18, color, { seg: 4 })
      else k.ball(u, y - 0.078, z, season === 3 ? 0.085 : 0.068, color, { det: 0 })
      if (season === 3 && j % 6 === 1) k.ball(u, y - 0.08, z, 0.045, '#ffec92', { shade: 0 })
    }
  }
}

function streetDayControls(pos, near) {
  const k = VENUES[pos],
    g = game,
    r = currentTrail(g)
  const [time, , glyph] = CITY_HOURS[cityHour(g)]
  const today = localText('Warsaw today'),
    air = localText(citySky(g))
  const contact =
    cityConcern(g)?.id || invitationFrom(g) || (appointment(g)?.state === 'yes' ? appointment(g).id : null)
  const local = near && k !== 'home'
  const detail = local ? 'Step inside' : contact ? 'Plans' : r ? 'City missions' : 'Conversations'
  const verb = local ? 'venue' : contact ? 'person' : r ? 'trails' : 'guide'
  const id = local ? k : contact || ''
  return `<button type="button" class="lifeToday ${contact || r ? 'lifeNews' : ''}" data-do="life-today" title="${today} · ${air}" aria-label="${today}">${icon(glyph)}<span>${time}</span><em>${air}</em></button>
 <button type="button" class="lifeEnter" data-do="life-${verb}" data-id="${id}" title="${localText(detail)}">${icon(local ? 'storefront' : contact ? 'people' : r ? 'map' : 'speak')}<span>${localText(detail)}</span></button>`
}
// Resolve the side of a companion on the pavement. If the street narrows the pair
// falls into single file. Rejoin on the same side as soon as the path opens.
function placeCompanion(n, pos, turn, running) {
  const floor = world.floor
  const choices = [n.side || 1, -(n.side || 1)]
  n.tandem = false
  for (const sign of choices) {
    const gap = n.hand ? 1.17 : 1.55
    const p = [pos[0] + Math.cos(turn) * sign * gap, pos[1] - Math.sin(turn) * sign * gap]
    if (!floor.can(...p) || !floor.clear(pos, p)) continue
    n.tandem = n.hand
    n.side = sign
    n.p = p
    break
  }
  if (!n.tandem && (!n.p || cityDist(n.p, pos) > 1.65 || n.hand)) {
    const behind = [pos[0] - Math.sin(turn) * 1.24, pos[1] - Math.cos(turn) * 1.24]
    n.p = floor.can(...behind) && floor.clear(pos, behind) ? behind : floor.snap(behind) || pos
  }
  n.face = turn
  n.distance = cityDist(n.p, pos)
  n.moving = running || rover.step
}
function holdHands(a, b, side) {
  // The two bear/fox shoulders differ in width, so solve each reach independently.
  for (const [actor, sign] of [
    [a, side],
    [b, -side],
  ]) {
    const o = actor.animal,
      arm = sign > 0 ? o.armL : o.armR
    const reach = 0.585 / actor.body.scale.x - Math.abs(arm.position.x)
    const bend = Math.asin(clampXZ(reach / 0.665, -0.88, 0.88))
    arm.rotation.set(-0.06, 0, sign * (bend + 0.13))
    arm.children[1].rotation.set(-0.02, 0, -sign * 0.21)
    o.prop.visible = false
    actor.holding = true
  }
}
function residentApproach(n, pos, dt) {
  // One approach at a time, keeping a clear line back to the route.
  const base = n.path.at(n.d),
    distance = cityDist(n.p, pos)
  if (n.approach) {
    const walk = n.approach
    if (rover.step || distance > 4 || sceneClock > walk.until) walk.back = true
    const dest = walk.back ? base : walk.to
    const step = Math.min(1, (dt * 1.35) / Math.max(0.00001, cityDist(n.p, dest)))
    n.moving = step < 1
    n.face = bearing(n.p, walk.back ? dest : pos)
    n.p = lerpXZ(n.p, dest, step)
    n.distance = cityDist(n.p, pos)
    if (walk.back && step === 1) {
      n.approach = null
      n.wait = 0.8
    }
    return true
  }
  if (
    n.reached ||
    rover.step ||
    distance < 2.1 ||
    distance > 4.5 ||
    !n.recognises ||
    locals.some((other) => other.approach)
  )
    return false
  const to = lerpXZ(pos, n.p, 1.66 / distance)
  if (!world.floor.clear(n.p, to) || !world.floor.clear(to, pos)) return false
  n.approach = { to, until: sceneClock + 5.25 }
  n.reached = true
  return false
}

// Separate the bodies on crowded pavements. A pedestrian can step to the side of
// the pair, but cannot take a shortcut through a wall or onto the Vistula.
function makeSpace(pos, buddy, dt) {
  const c = Math.cos(angle + 0.13),
    s = Math.sin(angle + 0.13)
  const reserved = [pos, ...(buddy ? [buddy.p] : [])]
  const { floor } = world
  for (const n of nearby) {
    n.placed = n.p
    if (n === buddy || n.distance > 9 || view || topic || quiz) {
      n.offset = null
      continue
    }
    const free = ([x, z]) => {
      for (const other of reserved) {
        const dx = x - other[0],
          dz = z - other[1]
        const side = Math.abs(dx * c - dz * s)
        const depth = dx * s + dz * c
        // At the normal camera angle, a foreground head can hide a player
        // two metres behind it, even when their feet are far apart.
        if (side < 1.38 && depth > -1.55 && depth < 2.8) return false
      }
      return true
    }
    const last = n.offset && [n.p[0] + n.offset[0], n.p[1] + n.offset[1]]
    const valid = (p) => free(p) && floor.can(...p) && floor.clear(n.p, p)
    let target = free(n.p) ? n.p : null
    if (!target && last && valid(last)) target = last
    if (!target) {
      let cost = Infinity
      for (const [x, z] of reserved) {
        for (const [u, v] of [
          [1.48, 0],
          [-1.48, 0],
          [1.68, -1],
          [-1.68, -1],
          [0, -1.89],
          [1.56, 1.08],
          [-1.56, 1.08],
          [0, 2.95],
        ]) {
          const p = [x + c * u + s * v, z - s * u + c * v]
          const score = cityDist(p, n.p) + (last ? cityDist(p, last) * 0.44 : 0) + Math.max(0, v) * 0.36
          if (score < cost && score < 4.2 && valid(p)) {
            target = p
            cost = score
          }
        }
      }
    }
    if (!target) target = n.p
    if (last && !calm() && !walking) {
      const blend = lerpXZ(last, target, Math.min(1, dt * 7))
      if (valid(blend)) target = blend
    }
    n.offset = target === n.p ? null : [target[0] - n.p[0], target[1] - n.p[1]]
    n.placed = target
    reserved.push(target)
  }
}

const host = document.createElement('section')
host.id = 'cw'
host.hidden = true
host.setAttribute('aria-label', 'Warsaw 3D')
document.body.appendChild(host)
const q = (s) => host.querySelector(s)
const txt = (key) =>
  ({
    find: ['Find it', 'Finde es', 'Bul', 'Tìm đồ', '找物品'],
    tip: ['Pick the object', 'Wähle den Gegenstand', 'Nesneyi seç', 'Chọn đồ vật', '选出物品'],
    nextWord: ['Next', 'Weiter', 'Sonraki', 'Tiếp', '下一个'],
    againPlay: ['Play again', 'Noch einmal', 'Tekrar oyna', 'Chơi lại', '再来一次'],
    good: ['Correct', 'Richtig', 'Doğru', 'Đúng', '答对了'],
    retry: ['Try again', 'Noch einmal', 'Tekrar dene', 'Thử lại', '再试一次'],
    done: ['Done', 'Fertig', 'Bitti', 'Xong', '完成'],
    enter: ['Enter', 'Betreten', 'Gir', 'Vào', '进入'],
    map: ['Places', 'Orte', 'Yerler', 'Địa điểm', '地点'],
    work: ['Work', 'Arbeit', 'İş', 'Làm việc', '工作'],
    swap: ['Change character', 'Figur wechseln', 'Karakter değiştir', 'Đổi nhân vật', '更换角色'],
    again: ['Another question', 'Nächste Frage', 'Başka soru', 'Câu hỏi khác', '再问一个'],
    close: ['Close', 'Schließen', 'Kapat', 'Đóng', '关闭'],
    greet: ['Talk', 'Reden', 'Konuş', 'Trò chuyện', '聊天'],
    practice: ['Practice · Free', 'Üben · Kostenlos', 'Pratik · Ücretsiz', 'Luyện tập miễn phí', '免费练习'],
    visit: [
      'Going inside uses one activity. Walking and chatting are free.',
      'Eintreten kostet eine Aktivität. Gehen und Reden sind kostenlos.',
      'İçeri girmek bir etkinlik hakkı kullanır. Yürümek ve sohbet ücretsiz.',
      'Vào trong tính một hoạt động. Đi bộ và trò chuyện miễn phí.',
      '进入地点消耗一次活动机会，散步和聊天免费。',
    ],
    next: ['Next stop', 'Nächster Ort', 'Sonraki durak', 'Điểm tiếp theo', '下一站'],
    prev: ['Previous stop', 'Voriger Ort', 'Önceki durak', 'Điểm trước', '上一站'],
    view: ['City view', 'Stadtansicht', 'Şehir görünümü', 'Toàn cảnh', '城市全景'],
    follow: ['Follow', 'Folgen', 'Takip et', 'Theo dõi', '跟随'],
    tap: [
      'Tap a place to walk there',
      'Tippe auf einen Ort, um dorthin zu gehen',
      'Yürümek için bir yere dokun',
      'Chạm vào một nơi để đi tới đó',
      '点按地点即可前往',
    ],
    daily: ['Day', 'Tag', 'Gün', 'Ngày', '天'],
    map2: ['2D map', '2D-Karte', '2D harita', 'Bản đồ 2D', '2D 地图'],
  })[key]?.[localeColumn + 1] || localText(key)
const ctl = (cmd, text, title, cls = '') =>
  `<button type="button" class="${cls}" data-city="${cmd}" title="${title}" aria-label="${title}">${text}</button>`
const act = (cmd, k, label) =>
  `<button data-do="${cmd}" title="${label}" aria-label="${label}">${icon(k)}</button>`
const ordered = [
  'home',
  'cafe',
  'park',
  'hall',
  'river',
  'pool',
  'gym',
  'bistro',
  'bakery',
  'street',
  'market',
  'florist',
  'library',
  'shop',
  'tram',
  'cinema',
].map((id) => VENUES.indexOf(id))
const clock = () => performance.now() / 1000
let renderer,
  world,
  cam,
  unit = 0,
  live = false,
  failed = false,
  walking = null,
  raf = 0,
  prev = 0,
  dirty = true,
  cast = [],
  passer,
  topic = null,
  view = 0,
  look = [0, 0],
  scale = 1,
  angle = 0
let actors = new Map(),
  session = null,
  activeDay = '',
  roster = [],
  chatter = null
const ray = new T.Raycaster(),
  stockArtCache = new Map()
let quiz = null,
  tray
const calm = () => !prefs.motion || matchMedia('(prefers-reduced-motion: reduce)').matches
function releaseActor(a) {
  a.parent.removeFromParent()
  const buffers = new Set()
  a.body.traverse((node) => {
    if (node.geometry) buffers.add(node.geometry)
  })
  for (const geo of buffers) geo.dispose()
}
function resetCast() {
  for (const a of actors.values()) releaseActor(a)
  cast = []
  actors.clear()
}
function shadowBlob() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const a = c.getContext('2d'),
    g = a.createRadialGradient(32, 32, 1, 32, 32, 32)
  g.addColorStop(0, 'rgba(49,25,48,.48)')
  g.addColorStop(0.64, 'rgba(59,30,39,.32)')
  g.addColorStop(1, 'rgba(56,24,44,0)')
  a.fillStyle = g
  a.fillRect(0, 0, 64, 64)
  const tex = new T.CanvasTexture(c)
  return new T.Mesh(
    new T.PlaneGeometry(1.7, 1.3),
    new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
  )
}
let shadow
function actor(id, temporary = false, extra = false) {
  if (!temporary && actors.has(id)) return actors.get(id)
  const animal = friend(id, extra ? 0.37 : innerWidth < 620 ? 0.55 : 0.74),
    parent = new T.Group(),
    body = new T.Group()
  body.scale.setScalar(0.79)
  body.add(animal.group)
  parent.add(body)
  shadow ??= shadowBlob()
  const spot = shadow.clone()
  spot.rotation.x = -Math.PI / 2
  spot.position.y = 0.008
  parent.add(spot)
  const obj = { animal, parent, body, id, anim: 'wave', start: clock() }
  if (!temporary) actors.set(id, obj)
  return obj
}
function pose3(a, dt, t, turn, move = false) {
  const o = a.animal,
    m = clock() - a.start
  if (a.holding) {
    a.holding = false
    o.prop.visible = true
  }
  if (move && !calm()) {
    o.move(dt, t, 6.6, turn)
    o.group.rotation.y = turn
  } else {
    o.stand(dt, t, false)
    o.group.rotation.y = turn
    if (m >= 0 && m < 2.1 && !calm())
      o.act(a.anim, Math.max(0, Math.min(1, m * 7, (2.1 - m) * 3.2)), m, t, turn)
  }
}
function init() {
  if (renderer) return
  const surface = document.createElement('canvas')
  const gl = surface.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
  if (!gl) throw Error('WebGL 2 unavailable')
  renderer = new T.WebGLRenderer({ canvas: surface, context: gl, alpha: true, antialias: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  cam = new T.PerspectiveCamera(36, 1, 0.09, 220)
  surface.setAttribute('aria-hidden', 'true')
  surface.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    fallback('3D paused')
  })
  surface.addEventListener('click', worldTap)
  installGestures(surface)
}
let slide = false,
  elevation = 0,
  startDrag = null,
  atlas = null
function installGestures(surface) {
  const pts = new Map()
  surface.addEventListener('pointerdown', (e) => {
    if (roomStage || walking || topic || quiz) return
    surface.setPointerCapture(e.pointerId)
    pts.set(e.pointerId, [e.clientX, e.clientY])
    slide = false
    startDrag = {
      x: e.clientX,
      y: e.clientY,
      a: angle,
      tilt: elevation,
      s: scale,
      gap: pts.size === 2 ? gap() : 0,
      mx: atlas?.x,
      my: atlas?.y,
    }
  })
  const gap = () => {
    const [[x, y], [a, b]] = [...pts.values()]
    return Math.hypot(x - a, y - b)
  }
  surface.addEventListener('pointermove', (e) => {
    if (roomStage || !pts.has(e.pointerId) || walking || topic || quiz) return
    pts.set(e.pointerId, [e.clientX, e.clientY])
    if (view && atlas) {
      if (pts.size === 1 && Math.hypot(e.clientX - startDrag.x, e.clientY - startDrag.y) > 5) {
        slide = true
        atlas.x = startDrag.mx + startDrag.x - e.clientX
        atlas.y = startDrag.my + startDrag.y - e.clientY
      }
    } else if (pts.size === 2 && startDrag.gap) {
      slide = true
      scale = T.MathUtils.clamp((startDrag.s * startDrag.gap) / Math.max(1, gap()), 0.72, 1.95)
    } else if (
      pts.size === 1 &&
      !startDrag.gap &&
      Math.hypot(e.clientX - startDrag.x, e.clientY - startDrag.y) > 6 &&
      !view
    ) {
      slide = true
      angle = turnDelta(0, startDrag.a + (startDrag.x - e.clientX) / 163)
      elevation = clampXZ(startDrag.tilt + (startDrag.y - e.clientY) / 390, -0.25, 0.62)
      hideIntro()
    }
    wake()
  })
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'])
    surface.addEventListener(t, (e) => pts.delete(e.pointerId))
  surface.addEventListener(
    'wheel',
    (e) => {
      if (roomStage || view || walking || topic || quiz) return
      e.preventDefault()
      scale = T.MathUtils.clamp(scale * Math.exp(e.deltaY * 0.0012), 0.72, 1.95)
      wake()
    },
    { passive: false },
  )
}
function setupMap() {
  init()
  const g = game,
    k = quarter(g)
  if (!world || unit !== k) {
    resetCast()
    world?.dispose()
    locals = []
    hunt = null
    unit = k
    world = makeWorld(k)
  }
  if (session !== g) {
    locals = []
    hunt = null
    session = g
    activeDay = ''
    chatter = createChatter(
      (id) =>
        CHATS[id].map((entry) => ({
          text: entry.question,
          entry,
          kind: entry.key === 'arrival' ? 'hello' : 'own',
        })),
      { now: () => new Set(['']) },
    )
  }
  const key = cityNowKey(g)
  world.air?.set(g)
  if (activeDay !== key || !locals.length) {
    const schedule = citySchedule(g)
    roster = schedule.map((r) => r.id)
    locals = neighbourhood(world.floor, roster, g.seed + g.day * 47 + cityHour(g), schedule)
    hunt = null
    activeDay = key
  }
  rover = newRover(g)
  selected = locals[g.pos]
  passer = selected.id
  cast = [actor(g.me), actor(passer)]
  for (const a of cast) {
    if (!a.parent.parent) world.scene.add(a.parent)
    a.start = clock()
    a.anim = 'wave'
  }
  elevation = 0
  look = [...xy(g.pos)]
  quiz = null
  topic = null
  walking = null
  view = 0
  scale = 1
  angle = 0
  dirty = true
  buildHud()
  streetControls()
  host.hidden = false
  host.tabIndex = -1
  app.inert = true
  host.prepend(renderer.domElement)
  document.body.classList.add('in-walk')
  if (!sheet.open && !lookup.open && !voiceLab.open) host.focus({ preventScroll: true })
  resize()
  draw()
}
function buildHud() {
  const g = game,
    n = CAST[g.me].name
  const place = VENUES[g.pos],
    here = PLACES[place],
    district = districtFor(g.pos)
  host.innerHTML = `<div class="cw-fade"></div><div class="cw-hud">
 <div class="cw-top"><div class="cw-profile">
  <button data-city="switch" aria-label="${txt('swap')}" title="${txt('swap')}">${avatar(g.me)}<span><b>${n} ▾</b><small>${txt('daily')} ${g.day} · ${season(g)[2]}${slotCaption(g)}</small></span></button>
  <button data-do="city-guide" class="cw-balance ${activeDelivery(g) ? 'hasRoute' : ''}" title="${localText('Shops and errands')}" aria-label="${localText('Shops and errands')} · ${g.coins} zł">${icon('storefront')} ${g.coins} zł</button></div>
  <div class="cw-tools">${ctl('flat', icon('map') + '<span>' + txt('map2') + '</span>', txt('map2')) + act('inventory', 'pack', localText('Backpack')) + act('relationships', 'people', localText('Friends')) + act('journal', 'book', localText('Polish')) + ctl('sound', icon(prefs.muted ? 'muted' : 'sound'), localText(prefs.muted ? 'Sound on' : 'Mute sound')) + act('settings', 'gear', localText('Settings'))}</div>
 </div>
 <div class="cw-name"><small>WARSZAWA</small><b>${district}</b>
  <div class="cw-life">${streetDayControls(g.pos, cityDist(rover.p, xy(g.pos)) <= 2.72)}</div></div>
 <div class="cw-pins"></div><div class="cw-near"></div>
 <div class="cw-message" role="status"></div>
 <div class="cw-dock">
 ${activeDelivery(g) ? `<button class="cw-route" data-do="city-guide">${icon('pin')} ${localText(PLACES[deliveryStop(g)][0])} · ${localText(GOODS[activeDelivery(g).item][0])}</button>` : ''}
 <div class="cw-shortcuts">
  ${ctl('places', icon('pin') + txt('map'), txt('map'))}
  ${ctl('view', icon('map') + txt('view'), txt('view'))}
  <button data-city="practice">${icon('sparkle') + txt('find')}</button>
  <button data-do="work-board">${icon('briefcase') + txt('work')}</button>
 </div>
 <div class="cw-ticket">${ctl('prev', icon('back'), txt('prev'), 'cw-side')}
  <div class="cw-stop"><div class="cw-copy"><b lang="pl">${sentence(COACH, PLACE_WORDS[g.pos])}</b><small>${localText(here[0])}</small></div>
   ${speakBtn(COACH, PLACE_WORDS[g.pos])}</div>
   ${ctl('enter', txt('enter') + icon('arrow'), txt('enter'), 'cw-enter')}
   ${ctl('next', icon('next'), txt('next'), 'cw-side')}
 </div></div>
 </div>`
  for (const [i, id] of VENUES.entries()) {
    const el = document.createElement('button')
    el.className = 'cw-pin'
    el.dataset.city = 'stop-' + i
    el.textContent = PLACES[id][1]
    el.lang = 'pl'
    el.hidden = true
    el.title = localText(PLACES[id][0])
    q('.cw-pins').append(el)
  }
  q('.cw-near').innerHTML = ctl(
    'chat',
    icon('speak') + '<span>' + CITIZENS[passer].name + '</span>',
    txt('greet') + ' · ' + CITIZENS[passer].name,
    'cw-talk',
  )
  if (place !== 'home') q('[data-city="enter"]').title = txt('visit')
  for (const img of host.querySelectorAll('img[data-art]')) img.src = ASSETS[img.dataset.art]
}

function resize() {
  if (host.hidden || roomStage) return
  renderer.setPixelRatio(Math.min(1.7, devicePixelRatio, Math.sqrt(2350000 / (innerWidth * innerHeight))))
  renderer.setSize(innerWidth, innerHeight, false)
  cam.aspect = innerWidth / innerHeight
  cam.updateProjectionMatrix()
  dirty = true
}
const projected = new T.Vector3()
function screen(x, y, z) {
  projected.set(x, y, z).project(cam)
  return [((1 + projected.x) * innerWidth) / 2, ((1 - projected.y) * innerHeight) / 2, projected.z]
}
function putLabel(el, x, y) {
  el.style.left = x.toFixed(1) + 'px'
  el.style.top = y.toFixed(1) + 'px'
}
function labels(x, z) {
  const W = innerWidth,
    H = innerHeight
  placePeople()
  const pins = q('.cw-pins').children
  if (!view || walking || topic || quiz) {
    q('.cw-pins').hidden = true
    return
  }
  q('.cw-pins').hidden = false
  const placed = []
  for (const [i, p] of [...pins].entries()) {
    const [a, b] = xy(i),
      [u, v] = screen(a, 1, b - 0.3)
    p.hidden = false
    p.classList.toggle('here', i === game.pos)
    const w = p.offsetWidth / 2 + 3,
      h = p.offsetHeight + 6
    let y = v,
      tries = 0
    while (placed.some(([x0, y0, r]) => Math.abs(u - x0) < r + w && Math.abs(y - y0) < h) && tries++ < 6)
      y -= h
    placed.push([u, y, w])
    putLabel(p, u, y)
    p.style.visibility = u + w < 0 || u - w > W || y < 58 || y > H - 76 ? 'hidden' : 'visible'
  }
}
function draw() {
  if (host.hidden || roomStage) return
  cancelAnimationFrame(raf)
  const now = clock(),
    dt = Math.min(0.09, now - prev),
    motion = !calm()
  if (document.hidden || roomStage || sheet.open || lookup.open || voiceLab.open) {
    stopFeet()
    prev = 0
    return
  }
  const frame = () => {
    try {
      draw()
    } catch (error) {
      fallback(error)
    }
  }
  if (!dirty && !walking && !roaming() && (!motion || view || inspection || scanning)) return
  if (!dirty && dt < 1 / 32) {
    raf = requestAnimationFrame(frame)
    return
  }
  prev = now
  footStep(dt)
  let [x, z] = rover.moved ? rover.p : look,
    spin = 0.18,
    lift = 0
  if (walking?.ride) {
    const r = walking,
      f = clampXZ((now - r.time) / r.duration, 0, 1)
    if (f >= 1 || !motion) {
      finishRide()
      return
    }
    r.rail = r.start + (r.end - r.start) * f * f * (3 - 2 * f)
    ;[x, z] = rail3.at(r.rail)
    lift = 0.55
  } else if (walking) {
    const r = walking,
      f = Math.max(0, Math.min((now - r.time) / r.duration, 1))
    if (f >= 1 || !motion) {
      arrive(r.id)
      return
    }
    const d = f * r.total
    let i = 1
    while (i < r.path.length - 1 && r.pos[i] < d) i++
    const [a, b] = r.path[i - 1],
      [u, v] = r.path[i]
    const s = (d - r.pos[i - 1]) / (r.pos[i] - r.pos[i - 1])
    x = a + (u - a) * s
    z = b + (v - b) * s
    spin = Math.atan2(u - a, v - b)
    lift = Math.min(1, Math.sin(f * Math.PI) * 2) * Math.min(1, r.total / 24)
  }
  const t = motion ? now : 0,
    subject = cast[0]
  const foot = walking ? [x, z] : rover.p
  if (topic || quiz) {
    x = rover.p[0] + 1.04
    z = rover.p[1] - 0.15
  }
  subject.parent.position.set(foot[0], 0.104, foot[1])
  subject.parent.visible = !walking?.ride
  pose3(subject, dt, t, walking ? spin : topic || quiz ? 0.18 : rover.face, !!walking || rover.step)
  population(dt, foot, !!walking, walking ? spin : rover.face)
  world.boulevard.update(
    dt,
    ...foot,
    nearby.map((n) => n.placed),
    view,
    !motion || !!topic || !!quiz || !!inspection || !!view || scanning,
  )
  for (const [i, obj] of world.boats.entries()) {
    obj.rotation.y = 0.56 + 0.07 * Math.sin(t + i)
    obj.rotation.z = 0.046 * Math.sin(t * 1.7 + i)
  }
  const W = innerWidth,
    H = innerHeight,
    wide = H < 510 && W > H
  cam.clearViewOffset()
  cam.aspect = W / H
  const fit = Math.max(1, 0.75 / cam.aspect)
  if (view) {
    const fw = Math.max(W, 1090, H * 1.34),
      fh = Math.max(H, 760),
      h = Math.max(143, (181 * fh) / fw)
    cam.far = Math.max(260, h * 2)
    cam.position.set(-7, h * 0.89, 3 + h * 0.455)
    cam.lookAt(-7, 0, 5)
    world.scene.fog.near = h * 1.18
    world.scene.fog.far = h * 1.68
    cam.setViewOffset(fw, fh, 0, 0, fw, fh)
    cam.updateMatrixWorld()
    if (!atlas) {
      const proj = new T.Vector3(x, 1, z).project(cam)
      atlas = { x: ((proj.x + 1) * fw) / 2 - W / 2, y: ((1 - proj.y) * fh) / 2 - H / 2 }
    }
    atlas.x = T.MathUtils.clamp(atlas.x, 0, fw - W)
    atlas.y = T.MathUtils.clamp(atlas.y, 0, fh - H)
    cam.setViewOffset(fw, fh, atlas.x, atlas.y, W, H)
  } else {
    const a = topic || quiz ? 0.13 : angle + 0.13,
      dist = (topic ? 9.5 : quiz ? 11.42 : 13.55) * fit * scale + lift * 11
    const alpha = (topic ? 0.27 : quiz ? 0.345 : 0.565 + elevation) + lift * 0.4
    const aimZ = z - (topic ? 0.25 : quiz ? 1.35 : 0.67 * Math.cos(a)),
      aimY = topic ? 0.62 : quiz ? 0.52 : 1.02
    const off = wide ? (W / H) * dist * (quiz ? 0.037 : 0.078) : 0
    cam.position.set(
      x + off + dist * Math.cos(alpha) * Math.sin(a),
      aimY + dist * Math.sin(alpha),
      aimZ + dist * Math.cos(alpha) * Math.cos(a),
    )
    cam.lookAt(x + off, aimY, aimZ)
    world.scene.fog.near = dist * 1.12
    world.scene.fog.far = dist + 39
  }
  cam.updateProjectionMatrix()
  cam.updateMatrixWorld()
  world.cut(view ? Infinity : z, x, cam)
  if (dirty || !view || walking) labels(x, z)
  paintStreet(t)
  world.air?.update(t, foot, view)
  renderer.render(world.scene, cam)
  if (quiz) tray.paint(renderer, quiz, t)
  dirty = false
  if ((motion && !view && !inspection && !scanning) || walking || roaming())
    raf = requestAnimationFrame(frame)
}
function wake() {
  if (!host.hidden) {
    dirty = true
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(() => {
      try {
        draw()
      } catch (e) {
        fallback(e)
      }
    })
  }
}
function arrive(id) {
  const done = walking?.done
  walking = null
  if (game !== session || game?.stage !== 'town') return
  game.pos = id
  if (game.citySpot) game.citySpot = null
  rover = null
  snapCityWalk(game)
  redraw(false)
  done?.()
}
function overview() {
  if (walking) return
  stopFeet()
  searchMode(false)
  hideIntro()
  elevation = 0
  view = view ? 0 : 1
  atlas = null
  angle = 0
  scale = 1
  const el = q('[data-city=view]'),
    name = txt(view ? 'follow' : 'view')
  el.innerHTML = icon(view ? 'pin' : 'map') + name
  el.title = name
  el.setAttribute('aria-label', name)
  q('.cw-message').textContent = view ? txt('tap') : ''
  host.classList.toggle('cw-overview', !!view)
  wake()
}
function go(i, done) {
  if (!VENUES[i] || walking || host.hidden) return
  if (sheet.open) closeSheet()
  stopFeet()
  searchMode(false)
  hideIntro()
  if (i === game.pos && !rover.moved) {
    if (view) overview()
    else gesture()
    done?.()
    return
  }
  if (calm()) {
    arrive(i)
    done?.()
    return
  }
  const path = world.floor.route(rover.p, xy(i))
  if (!path) return notice(localText('No path here'))
  const pos = [0]
  for (let j = 1; j < path.length; j++)
    pos.push(pos[j - 1] + Math.hypot(path[j][0] - path[j - 1][0], path[j][1] - path[j - 1][1]))
  const total = pos.at(-1)
  if (total < 0.06) return jumpTo(i, done)
  if (view) overview()
  if (topic) endChat()
  walking = { id: i, path, pos, total, done, time: clock(), duration: Math.min(3.65, 0.78 + total * 0.035) }
  host.classList.add('cw-moving')
  angle = 0
  scale = 1
  q('.cw-message').textContent = '→  ' + PLACES[VENUES[i]][1]
  wake()
}
function directory3() {
  const cards = VENUES.map(
    (id, i) => `<button data-city="stop-${i}" class="${game.pos === i ? 'current' : ''}">
  <img data-art="${seasonalArt(game, PLACES[id][2])}" alt=""><span><b lang="pl">${PLACES[id][1]}</b><small>${PLACES[id][0]}</small></span></button>`,
  ).join('')
  modal(txt('map'), `${todayDirectory(game)}<p>${txt('tap')}</p><div class="cw-places">${cards}</div>`)
}
let gestureIndex = 0
function gesture() {
  const actions = ['wave', 'bow', 'dance', 'laugh', 'think', 'clap', 'photo', 'pose']
  cast[0].anim = actions[gestureIndex++ % actions.length]
  cast[0].start = clock()
  cast[1].anim = cast[0].anim === 'photo' ? 'pose' : cast[0].anim
  cast[1].start = clock() + 0.25
  wake()
}
function sayMaybe(id, line) {
  if (!prefs.muted && prefs.autoplay && AUDIO[id + '|' + pl(line)]) say(id, line, false, true)
}
function chatNow() {
  if (walking || host.hidden) return
  if (view) overview()
  angle = 0
  scale = 1
  stopFeet()
  searchMode(false)
  hideIntro()
  topic = chatter(passer).entry
  cast[1].anim = 'think'
  cast[1].start = clock()
  displayChat(null)
  sayMaybe(passer, topic.question)
}
function displayChat(i) {
  const picked = i !== null,
    line = picked ? topic.answers[i][1] : topic.question
  const choice = (
    ans,
    j,
  ) => `<div class="cw-answer"><div><b lang="pl">${sentence(game.me, ans)}</b><small>${localText(en(ans))}</small></div>
  ${speakBtn(game.me, ans)}${ctl('reply-' + j, icon('arrow'), pl(ans), 'cw-choice')}</div>`
  const who = CITIZENS[passer]
  const card = q('.cw-chat') || document.createElement('div')
  card.className = 'cw-chat'
  card.innerHTML = `<div class="cw-who"><b>${who.name}</b> <span>${txt('practice')}</span><button class="cw-plans" data-do="life-person" data-id="${passer}">${icon(cityDateReady(game, passer) ? 'heart' : 'calendar')}${localText('Plans')}</button>${ctl('done', icon('close'), txt('close'))}</div>
  <div class="cw-reply"><div><b lang="pl">${sentence(passer, line)}</b><small>${localText(en(line))}</small></div>${speakBtn(passer, line)}</div>
  ${!picked ? topic.answers.map(([ans], j) => choice(ans, j)).join('') : ``}`
  if (picked)
    card.innerHTML += `<div class="cw-last">${ctl('chat', txt('again'), txt('again'))}${ctl('done', txt('close'), txt('close'), 'cw-choice')}</div>`
  host.appendChild(card)
  host.classList.add('cw-talking')
  card.querySelector('button').focus({ preventScroll: true })
  wake()
}
function endChat() {
  hush()
  topic = null
  q('.cw-chat')?.remove()
  host.classList.remove('cw-talking')
  q('.cw-talk')?.focus({ preventScroll: true })
  wake()
}
function respond(n) {
  if (!topic || !topic.answers[n]) return
  const reply = topic.answers[n][1]
  if (rememberStreet(game, passer, topic.key, n)) storeGame()
  cast[0].anim = n ? 'wave' : 'bow'
  cast[0].start = clock()
  cast[1].anim = n ? 'laugh' : 'clap'
  cast[1].start = clock() + 0.3
  displayChat(n)
  sayMaybe(passer, reply)
}

function renderProduct(key, n) {
  const word = JOBS[key].stock[n][0]
  if (!stockArtCache.has(word)) {
    const f = buildThing(word, CITY_STOCK)
    const { w, h, d } = f.size,
      len = Math.max(w, d, h)
    const scene = new T.Scene()
    lightScene(scene)
    const cam = new T.PerspectiveCamera(20, 1, 0.1, 10)
    const material = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
    const mesh = new T.Mesh(f.geometry, material)
    mesh.position.set(0, -h / (2 * len), 0)
    mesh.scale.setScalar(1 / len)
    scene.add(mesh)
    cam.position.set(0.84, 1.58, 3.8)
    cam.lookAt(0, 0, 0)
    renderer.setPixelRatio(1)
    renderer.setSize(300, 300, false)
    renderer.render(scene, cam)
    stockArtCache.set(word, renderer.domElement.toDataURL('image/webp', 0.94))
    material.dispose()
  }
  return stockArtCache.get(word)
}
function shiftImages() {
  if (!live || failed) return
  init()
  for (const img of app.querySelectorAll('.stockArt img,.labelProduct img')) {
    const match = img.dataset.art.match(/^stock-([a-z]+)(\d)$/)
    if (!match) continue
    img.src = renderProduct(match[1], +match[2])
    img.dataset.cwProduct = 'true'
  }
}
function hide() {
  cancelAnimationFrame(raf)
  stopFeet(false)
  rover = null
  scanning = false
  inspection = null
  host.hidden = true
  host.className = ''
  host.replaceChildren()
  document.body.classList.remove('in-walk')
  app.inert = false
  quiz = null
  topic = null
  walking = null
}
function fallback(error) {
  console.warn('Using painted Warsaw.', String(error))
  failed = true
  releaseRoom()
  graphicsUnavailable()
  live = false
  hide()
  for (const img of app.querySelectorAll('[data-cw-product]')) img.src = ASSETS[img.dataset.art]
  if (game?.stage === 'town') centreMap(game.pos)
}
function refresh(enabled) {
  live = enabled
  hide()
  if (!enabled || failed) return false
  try {
    if (game?.stage === 'town') setupMap()
    if (game?.stage === 'work') shiftImages()
    return !failed
  } catch (error) {
    fallback(error)
    return false
  }
}
function syncSound() {
  const el = q('[data-city=sound]')
  if (el) {
    el.innerHTML = icon(prefs.muted ? 'muted' : 'sound')
    el.title = localText(prefs.muted ? 'Sound on' : 'Mute sound')
    el.setAttribute('aria-label', el.title)
  }
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-do]') && !host.hidden) syncSound()
})
function action(cmd) {
  if (cmd === 'ride-end') return finishRide()
  if (host.hidden || walking || !game || game.stage !== 'town') return
  if (cmd.startsWith('lead-')) return leadTo(world.sights[+cmd.slice(5)])
  if (
    ['radar', 'scan', 'book', 'close-card', 'end-hunt', 'ride'].includes(cmd) ||
    /^(ride|look|door|talk)-/.test(cmd)
  )
    return enterStreetSight(cmd)
  if (cmd.startsWith('stop-')) return go(Number(cmd.slice(5)))
  if (cmd.startsWith('find-')) return pickWord(Number(cmd.slice(5)))
  if (cmd.startsWith('reply-')) return respond(Number(cmd.slice(6)))
  switch (cmd) {
    case 'sound':
      toggleMute(!prefs.muted)
      syncSound()
      break
    case 'practice':
      beginFind()
      break
    case 'close-find':
      stopFind()
      break
    case 'next-word':
      nextWord()
      break
    case 'view':
      overview()
      break
    case 'prev':
    case 'next':
      go(ordered[(ordered.indexOf(game.pos) + (cmd === 'next' ? 1 : 15)) % 16])
      break
    case 'flat':
      setCityView(false)
      break
    case 'places':
      directory3()
      break
    case 'switch':
      switchHome()
      break
    case 'chat':
      chatNow()
      break
    case 'done':
      endChat()
      break
    case 'enter':
      if (!host.hidden) travelFromFeet()
      break
  }
}
document.addEventListener(
  'click',
  (e) => {
    const hit = e.target.closest('[data-city]')
    if (!hit || hit.disabled || !hit.isConnected) return
    e.preventDefault()
    e.stopPropagation()
    try {
      action(hit.dataset.city)
    } catch (error) {
      fallback(error)
    }
  },
  true,
)
document.addEventListener(
  'keydown',
  (e) => {
    if (
      host.hidden ||
      sheet.open ||
      lookup.open ||
      voiceLab.open ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.target.matches('input,select,textarea')
    )
      return
    const k = e.key.toLowerCase(),
      dirs = {
        arrowup: [0, -1],
        w: [0, -1],
        arrowdown: [0, 1],
        s: [0, 1],
        arrowleft: [-1, 0],
        a: [-1, 0],
        arrowright: [1, 0],
        d: [1, 0],
      }
    if (quiz && ['1', '2', '3'].includes(k)) {
      e.preventDefault()
      e.stopPropagation()
      if (!e.repeat) pickWord(+k - 1)
      return
    }
    if (k === 'escape' && (inspection || scanning || rover?.walkTo || hunt) && !topic && !quiz && !view) {
      e.preventDefault()
      e.stopPropagation()
      if (inspection) closeInspection()
      else if (scanning) searchMode(false)
      else if (rover.walkTo) {
        stopFeet()
        wake()
      } else {
        hunt = null
        setQuest()
        wake()
      }
      return
    }
    if (!e.repeat && !view && !topic && !quiz && !inspection && !walking && ['f', 'i'].includes(k)) {
      e.preventDefault()
      e.stopPropagation()
      if (k === 'i') action('scan')
      else {
        const person = nearby.find((n) => n.distance <= 6.9)
        if (person) talkTo(person)
      }
      return
    }
    if (k === 'escape' && (view || topic || quiz)) {
      e.stopPropagation()
      e.preventDefault()
      if (quiz) stopFind()
      else if (topic) endChat()
      else overview()
      return
    }
    if (dirs[k] || k === 'e' || (k === 'enter' && !e.target.closest('button,[data-word]'))) {
      e.stopPropagation()
      e.preventDefault()
      if (topic || quiz || walking || inspection || e.repeat) return
      if (dirs[k] && view) go(directionFrom(game.pos, ...dirs[k]))
      else if (dirs[k]) steerKey(k, dirs[k])
      else action('enter')
    }
  },
  true,
)
for (const dialog of [sheet, lookup, voiceLab]) dialog.addEventListener('close', wake)
window.addEventListener('resize', () => {
  if (!host.hidden) {
    resize()
    atlas = null
    wake()
  }
})
document.addEventListener('visibilitychange', wake)
window.warsawWalk = {
  refresh,
  go,
  visible: () => !host.hidden,
  talkingTo: () => (topic ? passer : null),
  byDoor: (i) => !rover || (!walking && cityDist(rover.p, xy(i)) <= 2.72),
  ride(from, to, done) {
    const start = railTimetable.find((s) => s.key === from),
      i = railTimetable.findIndex((s) => s.key === to)
    if (!start || i < 0 || !inCity() || !byDoor(game, from)) return
    boardingStop = start.s
    boardLine(i, done)
  },
  find() {
    if (!host.hidden && !walking && !quiz) beginFind()
  },
  seek,
  room: mountRoom,
  leaveRoom: releaseRoom,
}

function beginFind() {
  if (view) overview()
  if (topic) endChat()
  stopFeet()
  searchMode(false)
  hideIntro()
  tray ??= counter()
  quiz = { deck: streetDeck(game, VENUES[game.pos], Math.floor(Math.random() * 1e8)), i: -1 }
  scale = 1
  angle = 0
  host.classList.add('cw-finding')
  nextWord()
}
function nextWord() {
  if (!quiz) return
  const a = quiz
  if (a.i !== -1 && a.selected == null) return
  if (++a.i === a.deck.length) {
    stopFind()
    return
  }
  a.target = a.deck[a.i]
  a.wrong = []
  a.selected = null
  const seed = Math.floor(Math.random() * 1e8)
  a.items = streetOptions(a.deck, a.i, seed)
  tray.set(a.items)
  findPanel()
  sayMaybe('word', a.target)
}
function stopFind() {
  quiz = null
  hush()
  q('.cw-find')?.remove()
  host.classList.remove('cw-finding')
  q('[data-city=practice]')?.focus({ preventScroll: true })
  wake()
}
function pickWord(n) {
  if (!quiz || quiz.selected != null || quiz.wrong.includes(n) || !quiz.items[n]) return
  const a = quiz,
    right = a.items[n] === a.target
  markStreetWord(game, VENUES[game.pos], a.target, right, !!a.wrong.length)
  storeGame()
  if (right) a.selected = n
  else a.wrong.push(n)
  cast[1].anim = right ? 'clap' : 'think'
  cast[1].start = clock()
  cast[0].anim = right ? 'wave' : 'think'
  cast[0].start = clock()
  sayMaybe('word', a.items[n])
  findPanel()
}
function findPanel() {
  const a = quiz,
    ok = a.selected != null,
    complete = a.i + 1 === a.deck.length
  const last = ok ? a.target : a.items[a.wrong.at(-1)]
  const control = q('.cw-find') || document.createElement('div')
  control.className = 'cw-find'
  const word = (w) => `<span lang="pl">${words(w)}</span>`
  control.innerHTML = `<div class="cw-q">
 <div><small>${txt('find')}  ·  ${a.i + 1} / ${a.deck.length}</small><b>${word(a.target)}</b></div>
 ${wordAudio(a.target)}${wordAudio(a.target, true)}${ctl('close-find', icon('close'), txt('close'))}</div>
 ${a.items.map((w, i) => `<button class="cw-object" data-city="find-${i}" aria-label="${i + 1} · ${localText(DICT[w][1])}" ${ok || a.wrong.includes(i) ? 'disabled' : ''}><span>${ok || a.wrong.includes(i) ? w : i + 1}</span></button>`).join('')}
 <div class="cw-answerline" aria-live="polite">
 <div>${last ? `<small>${ok ? txt('good') : txt('retry')}</small>${word(last)} · ${localText(DICT[last][1])}` : `<small>${txt('practice')}</small>${txt('tip')}`}</div>
 ${ok ? ctl('next-word', txt(complete ? 'done' : 'nextWord') + icon('next'), txt(complete ? 'done' : 'nextWord'), 'cw-choice') : ''}
 </div>`
  host.appendChild(control)
  if (ok) q('[data-city=next-word]').focus({ preventScroll: true })
  wake()
}

}
installWarsawWalk()
})()
