import * as THREE from 'three';
import {W,H,REGIONS,PLACES,PEOPLE,ALL} from './data.js';
import {T,S,GW,GH,CELL,hM,grid,regAt,clamp,lerp,sst,rng,hash,noise,fbm,LAKE,MARSH,SEA_D} from './terrain.js';
import {Kit,plants,figure,heron,critter,build,cairn} from './models.js';
import {ITEMS,ORIGINS,SKILLS,ACH,HITOS,QUESTS,TALK,ENDS,EPI,GUIA,targets} from './story.js';
import {U} from './rutas.js';import {svg} from './icons.js';import * as Au from './audio.js';import {arboles} from './atlas.js';
const $=s=>document.querySelector(s),KEY='hontanar-partida-1',V3=THREE.Vector3;
// ---------- partida ----------
const fresh=()=>({v:1,name:'Alba',origin:'riberenos',cloak:'#2f5f5a',skin:'#b9825a',hair:'#3b2a20',hat:'ala',skills:[],items:{},found:[],regs:[],q:{main:0},xp:0,lvl:1,pts:0,hp:100,st:100,pos:[488,472],yaw:2.2,time:7.6,trail:[],ach:[],hitos:[],flores:[],farol:[],kills:0,end:null});
export let save=fresh();let has=false,started=false,loaded=false,paused=true,noStore=false;
export const load=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));if(d?.v==1){save={...fresh(),...d};has=true}}catch{}};
const store=()=>{if(!started&&!has)return;try{localStorage.setItem(KEY,JSON.stringify(save));noStore=false}catch{noStore=true}has=true};
export const hasSave=()=>has,active=()=>has,pos=()=>save.pos;
export const atlasApi={has:id=>has&&save.found.includes(id),trail:()=>has?save.trail:null,pos:()=>has?save.pos:null,lake:()=>save.end=='mar'?1:save.end=='reparto'?.6:0};
const maxHp=()=>100+(save.origin=='riberenos'?25:0)+(save.lvl-1)*5,maxSt=()=>100+(save.origin=='velanderos'?30:0)+(save.lvl-1)*4,sk=k=>save.skills.includes(k);
// ---------- estado de escena ----------
let R,scene,cam,sun,hemi,sky,uT={value:0},uR={value:200},mat,gmat,veg,vmat,water=[],wmat,fogC=new THREE.Color(),pl,npcs=[],places=[],inter=[],chunks=new Map(),foes=[],crit=[],decks=[],gcol,px=0,py=0,pz=0,vy=0,air=false,yaw=2.2,camY=.32,camD=7,keys={},drag=null,stick=null,cool=0,ring,ring2,stepT=0,cur=null,curReg='',simon=null,slabs=[],lamps=[],flowers=[],hurtT=0,saveT=0,fpsT=0,fpsN=0,q=1,fase='',talking=false,farMesh,lakeM,mot,talkOff=null;
const deckY=(D,q)=>D.h+(1-q*q)*D.arc;
function onDeck(x,z){for(const D of decks){if(D.round){const d=Math.hypot(x-D.x,z-D.z);if(d<D.round)return D.h;continue}const dx=x-D.x,dz=z-D.z,u=dx*Math.cos(D.a)-dz*Math.sin(D.a),v=dx*Math.sin(D.a)+dz*Math.cos(D.a),q=v/(D.len/2);if(Math.abs(u)<D.w/2+.1&&Math.abs(q)<1)return deckY(D,q)}return null}
let DT=null;const dz=(X,Y)=>{if(!DT)return 0;const x=clamp(X-.25,0,1598.9),y=clamp(Y-.25,0,998.9),i=x|0,j=y|0,u=x-i,v=y-j,k=j*1600+i;return lerp(lerp(DT[k],DT[k+1],u),lerp(DT[k+1600],DT[k+1601],u),v)};
async function detalle(){try{const b=await(await fetch(U('img/detalle.png'))).blob(),m=await createImageBitmap(b,{colorSpaceConversion:'none',premultiplyAlpha:'none'}),c=document.createElement('canvas');c.width=1600;c.height=1000;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(m,0,0);const d=g.getImageData(0,0,1600,1000).data,o=new Float32Array(16e5);for(let i=0;i<o.length;i++)o[i]=(d[i*4]*256+d[i*4+1])*.125-80;if(Math.abs(o[0])<40)DT=o}catch{}}
export const terr=(x,z)=>hM(x/S,z/S)+dz(x/S,z/S)+noise(x/11,z/11,900)*.28;
const ground=(x,z,ref=1e9)=>{const t=terr(x,z),d=onDeck(x,z);return d!==null&&d>t-.3&&d<ref+1.35?d:t};
const inSalar=(X,Y)=>Math.hypot((X-SEA_D.x)/SEA_D.rx,(Y-SEA_D.y)/SEA_D.ry)<1.02;
function waterAt(x,z){const X=x/S,Y=z/S;let w=T.dc&&grid(T.dc,X,Y)<30?0:-99;if(Math.hypot((X-MARSH.x)/MARSH.rx,(Y-MARSH.y)/MARSH.ry)<.9)w=MARSH.lvl;if(Math.hypot(X-LAKE.x,Y-LAKE.y)<LAKE.r+2)w=LAKE.lvl;const i=clamp(Math.round(Y/CELL),0,GH-1)*GW+clamp(Math.round(X/CELL),0,GW-1);if(T.riverD[i]<5)w=Math.max(w,T.riverL[i]);return w}

function initGL(){
  R=new THREE.WebGLRenderer({canvas:$('#g3d'),antialias:true,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
  scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0xcfd8c8,.0013);cam=new THREE.PerspectiveCamera(58,1,.1,5200);
  hemi=new THREE.HemisphereLight(0xdfeef0,0x8a7a50,1.5);sun=new THREE.DirectionalLight(0xffe6b8,2.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,near:10,far:420});sun.shadow.bias=-.0006;sun.shadow.normalBias=.5;scene.add(hemi,sun,sun.target);pLamp=new THREE.PointLight(0xffc878,0,30,1.5);fLamp=new THREE.PointLight(0xffa04a,0,48,1.4);scene.add(pLamp,fLamp);
  mat=figure.mat=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true,side:THREE.DoubleSide,shadowSide:THREE.BackSide});gmat=figure.gm=new THREE.MeshBasicMaterial({vertexColors:true});
  vmat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});vmat.onBeforeCompile=s=>{s.uniforms.uT=uT;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;\n#ifdef USE_INSTANCING\nvec3 ip=vec3(instanceMatrix[3]);float sw=min(position.y*position.y*.012,.28)+min(position.y,.9)*.03;transformed.x+=sin(uT*1.5+ip.x*.12+ip.z*.1)*sw;transformed.z+=cos(uT*1.2+ip.z*.14)*sw*.7;\n#endif')};
  sky=new THREE.Mesh(new THREE.SphereGeometry(4200,32,18),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new THREE.Color},b:{value:new THREE.Color},s:{value:new V3},sc:{value:new THREE.Color},n:{value:0},t:uT},vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d;uniform vec3 a,b,s,sc;uniform float n,t;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return ns(p)*.5+ns(p*2.1)*.25+ns(p*4.3)*.13+ns(p*8.7)*.07;}
   void main(){vec3 D=normalize(d);float y=max(D.y,0.);vec3 c=mix(b,a,pow(min(1.,y*1.7),.62));float m=max(dot(D,s),0.);c+=sc*(pow(m,9.)*.32+pow(m,900.)*6.+pow(m,60.)*.3);
   if(D.y>.02){vec2 p=D.xz/(D.y+.12)*1.5+t*.006;float f=smoothstep(.46,.8,fb(p));vec3 cc=mix(b*1.12+sc*.25,vec3(1.)*(1.-n)+b*n,.35);c=mix(c,cc,f*smoothstep(.02,.22,D.y)*.62);vec2 g=floor(D.xz/(D.y+.3)*150.);float st=step(.9972,h(g));c+=st*n*(1.-f)*smoothstep(.05,.3,D.y)*.9;}
   gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`}));sky.frustumCulled=false;scene.add(sky);
  // Mejora: olas físicas (desplazamiento de vértices) en el vertexShader del agua
  wmat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:uT,a:sky.material.uniforms.a,b:sky.material.uniforms.b,s:sky.material.uniforms.s,sc:sky.material.uniforms.sc,l:{value:1},fd:{value:.0013},fc:{value:fogC}},vertexShader:'uniform float t;varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=sin(p.x*.22+t*1.4)*.045+cos(p.z*.19-t*1.1)*.035;w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:`varying vec3 w;uniform vec3 a,b,s,sc,fc;uniform float t,l,fd;
   float g(vec2 p){return sin(p.x*1.1+t*1.1)*.5+sin(p.x*.6-p.y*.9+t*.8)*.6+sin(p.y*1.7+p.x*.4-t*1.3)*.35+sin((p.x+p.y)*3.1+t*2.)*.12;}
   void main(){vec3 v=cameraPosition-w;float d=length(v);v
