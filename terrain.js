// Modelo de terreno único: lo usan el mapa 2D y el mundo 3D.
import {W,H,COAST,ISLES,RIDGES,RIVERS,ROADS,REGIONS,PLACES} from './data.js';
export const CELL=2.5, GW=W/CELL, GH=H/CELL, S=2.5; // S: metros de juego por unidad de mapa
export const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const hash=(x,y=0,s=0)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(s|0,2147483647-97);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
export const rng=s=>{let a=s*7919+13|0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
export function noise(x,y,s=0){const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return lerp(lerp(hash(i,j,s),hash(i+1,j,s),a),lerp(hash(i,j+1,s),hash(i+1,j+1,s),a),b)*2-1}
export function fbm(x,y,o=4,s=0){let r=0,a=.5,f=1;for(let i=0;i<o;i++){r+=a*noise(x*f,y*f,s+i);a*=.5;f*=2.03}return r}
export function rough(p,n,amp,closed,seed=1){const R=rng(seed);for(let k=0;k<n;k++){const q=[];const L=p.length;for(let i=0;i<L;i++){const a=p[i];q.push(a);if(!closed&&i==L-1)break;const b=p[(i+1)%L],dx=b[0]-a[0],dy=b[1]-a[1],r=(R()-.5)*amp;q.push([(a[0]+b[0])/2-dy*r,(a[1]+b[1])/2+dx*r])}p=q;amp*=.92}return p}
export function smoothPath(p,step=4){const o=[];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c,n=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/step));for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3);o.push([f(0),f(1)])}}o.push(p[p.length-1]);return o}

export const T={};
function nearest(seeds){ // transformada de distancia 8SSEDT con índice de semilla
  const D=new Float32Array(GW*GH).fill(1e9),I=new Int32Array(GW*GH).fill(-1);
  const d2=(x,y,k)=>(seeds[k][0]/CELL-x)**2+(seeds[k][1]/CELL-y)**2;
  seeds.forEach((s,k)=>{const x=clamp(Math.round(s[0]/CELL),0,GW-1),y=clamp(Math.round(s[1]/CELL),0,GH-1),i=y*GW+x,d=d2(x,y,k);if(d<D[i]){D[i]=d;I[i]=k}});
  const t=(x,y,dx,dy)=>{const a=x+dx,b=y+dy;if(a<0||b<0||a>=GW||b>=GH)return;const k=I[b*GW+a];if(k<0)return;const d=d2(x,y,k),i=y*GW+x;if(d<D[i]){D[i]=d;I[i]=k}};
  for(let y=0;y<GH;y++){for(let x=0;x<GW;x++){t(x,y,-1,0);t(x,y,0,-1);t(x,y,-1,-1);t(x,y,1,-1)}for(let x=GW-1;x>=0;x--)t(x,y,1,0)}
  for(let y=GH-1;y>=0;y--){for(let x=GW-1;x>=0;x--){t(x,y,1,0);t(x,y,0,1);t(x,y,1,1);t(x,y,-1,1)}for(let x=0;x<GW;x++)t(x,y,-1,0)}
  for(let i=0;i<D.length;i++)D[i]=Math.sqrt(D[i])*CELL;return{D,I};
}
function inside(poly,m){for(let y=0;y<GH;y++){const Y=y*CELL,xs=[];for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(a[1]>Y!=b[1]>Y)xs.push((b[0]-a[0])*(Y-a[1])/(b[1]-a[1])+a[0])}xs.sort((a,b)=>a-b);for(let k=0;k<xs.length;k+=2)for(let x=Math.max(0,Math.ceil(xs[k]/CELL));x<=Math.min(GW-1,xs[k+1]/CELL);x++)m[y*GW+x]=1}}
const dense=(p,st=1.5)=>{const o=[];for(let i=0;i<p.length-1;i++){const[a,b]=[p[i],p[i+1]],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/st));for(let k=0;k<n;k++)o.push([lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)])}return o};
export const LAKE={x:742,y:318,r:13}, SEA_D={x:1270,y:432,rx:118,ry:92}, MARSH={x:1190,y:762,rx:120,ry:74,lvl:2};

export function build(){
  const N=GW*GH, t0=performance.now();
  T.coast=[COAST,...ISLES].map((p,i)=>rough(p,i?4:5,i?.5:.42,true,i+3));
  const land=T.land=new Uint8Array(N);T.coast.forEach(p=>inside(p,land));
  const cd=nearest(T.coast.flatMap(p=>dense([...p,p[0]],2))).D;
  const dc=T.dc=new Float32Array(N);for(let i=0;i<N;i++)dc[i]=land[i]?cd[i]:-cd[i];
  // regiones
  const reg=T.reg=new Uint8Array(N),mainN=REGIONS.length-1;
  for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const X=x*CELL,Y=y*CELL,wx=X+fbm(X/70,Y/70,3,40)*60,wy=Y+fbm(X/70,Y/70,3,50)*60;let b=1e9,k=0;for(let r=0;r<mainN;r++){const R=REGIONS[r],w=R.id=='yunque'?[1.5,.72]:R.id=='ventisca'?[.8,1.45]:R.id=='llanos'?[1,1.1]:[1,1];const d=((wx-R.x)*w[0])**2+((wy-R.y)*w[1])**2;if(d<b){b=d;k=r}}
    if((X<385&&Y>755)||(X<430&&Y>900))k=mainN;reg[y*GW+x]=k}
  // cordilleras
  const rd=RIDGES.map((r,i)=>({...r,D:nearest(dense(rough(r.p,3,.35,false,60+i),2)).D}));
  const h=T.h=new Float32Array(N);
  for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const i=y*GW+x,X=x*CELL,Y=y*CELL,d=dc[i];
    if(d<=0){h[i]=Math.max(-26,d*.42-.6);continue}
    let v=1.2+11*sst(0,150,d)+(fbm(X/46,Y/46,4,1)*9+3)*sst(4,50,d);
    const pd=Math.hypot((X-740)/1.12,Y-325)+fbm(X/50,Y/50,3,9)*36;v+=40*sst(165,70,pd);
    for(const r of rd){const a=Math.max(0,1-(r.D[i]+fbm(X/24,Y/24,3,20)*16)/r.w);if(a>0){const rn=1-Math.abs(fbm(X/30,Y/30,4,30))*2;v+=r.h*Math.pow(a,1.55)*(.45+.65*rn)}}
    const sd=Math.hypot((X-SEA_D.x)/SEA_D.rx,(Y-SEA_D.y)/SEA_D.ry)+fbm(X/40,Y/40,3,70)*.16;v=lerp(5+noise(X/9,Y/9,3)*.25,v,sst(.86,1.3,sd));
    const md=Math.hypot((X-MARSH.x)/MARSH.rx,(Y-MARSH.y)/MARSH.ry)+fbm(X/40,Y/40,3,80)*.2;v=lerp(MARSH.lvl+.1+fbm(X/13,Y/13,3,81)*3.2,v,sst(.8,1.25,md));
    h[i]=v*sst(-2,14,d)+.2}
  const raw=(X,Y)=>{const x=clamp(X/CELL,0,GW-1.01),y=clamp(Y/CELL,0,GH-1.01),i=x|0,j=y|0,u=x-i,v=y-j,k=j*GW+i;return lerp(lerp(h[k],h[k+1],u),lerp(h[k+GW],h[k+GW+1],u),v)};
  // explanadas bajo los lugares
  for(const p of PLACES){const R=p.t=='puerto'||p.t=='mina'||p.t=='laguna'?12:p.t=='hondamar'?20:15,lv=p.lvl=Math.max(p.r=='cienaga'?2.7:2.2,p.t=='mina'?raw(p.x,p.y)*.8:raw(p.x,p.y));
    for(let y=Math.max(0,(p.y-R*2)/CELL|0);y<=Math.min(GH-1,(p.y+R*2)/CELL);y++)for(let x=Math.max(0,(p.x-R*2)/CELL|0);x<=Math.min(GW-1,(p.x+R*2)/CELL);x++){const i=y*GW+x,d=Math.hypot(x*CELL-p.x,y*CELL-p.y);if(land[i])h[i]=lerp(lv,h[i],sst(R*.62,R*1.9,d))}}
  // caminos: perfil suavizado
  T.roads=ROADS.map((r,i)=>({n:r.n,p:smoothPath(r.p,4)}));const rs=[],rl=[];
  for(const r of T.roads){const q=dense(r.p,2);let L=q.map(p=>raw(...p));for(let k=0;k<26;k++){const M=L.slice();for(let i=1;i<L.length-1;i++){let s=0,n=0;for(let j=-3;j<=3;j++)if(L[i+j]!==undefined){s+=L[i+j];n++}M[i]=s/n}L=M}q.forEach((p,i)=>{rs.push(p);rl.push(Math.max(2.6,L[i]))})}
  const rn=nearest(rs);T.roadD=rn.D;
  for(let i=0;i<N;i++)if(land[i]&&rn.D[i]<26)h[i]=lerp(rl[rn.I[i]],h[i],sst(3.5,24,rn.D[i]));
  // ríos: nivel siempre descendente
  const ws=[],wl=[],ww=[];
  T.rivers=RIVERS.map((r,ri)=>{const p=smoothPath(rough(r.p,3,.34,false,90+ri),3);let q=dense(p,2);const cut=q.findIndex(a=>{const i=(Math.round(a[1]/CELL))*GW+Math.round(a[0]/CELL);return dc[i]<-5});if(cut>0)q=q.slice(0,cut);
    let L=q.map(a=>raw(...a));for(let k=0;k<12;k++)L=L.map((v,i)=>(v+(L[i-1]??v)+(L[i+1]??v)+(L[i-2]??v)+(L[i+2]??v))/5);
    let m=1e9;L=L.map((v,i)=>{const e=(q.length-1-i)*.16;m=Math.min(m,Math.max(v-.5,.12));return m});
    const wid=q.map((_,i)=>lerp(1.6,3.6,i/q.length));
    q.forEach((a,i)=>{ws.push(a);wl.push(L[i]);ww.push(r.dry?1:wid[i])});return{...r,p:q,L,wid}});
  // los afluentes se unen al nivel del río principal
  const wn=nearest(ws);T.riverD=wn.D;T.riverL=new Float32Array(N);
  for(let i=0;i<N;i++){T.riverL[i]=wl[wn.I[i]];if(wn.D[i]<34&&dc[i]>-6){const lv=wl[wn.I[i]],w=ww[wn.I[i]],d=wn.D[i],bank=lerp(lv+.7,h[i],sst(w+2,32,d));h[i]=lerp(lv-.95,bank,sst(w*.55,w+2.2,d))}}
  // laguna madre
  const ly=(LAKE.lvl=raw(LAKE.x,LAKE.y)+.2);
  for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const i=y*GW+x,d=Math.hypot(x*CELL-LAKE.x,(y*CELL-LAKE.y)*1.2);if(d<LAKE.r*2)h[i]=lerp(ly-3,lerp(ly+.6,h[i],sst(LAKE.r+2,LAKE.r*2,d)),sst(LAKE.r*.6,LAKE.r+1,d))}
  T.ms=performance.now()-t0;return T;
}
// altura bicúbica en metros de juego
const cr=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
export function hM(X,Y){const x=clamp(X/CELL,1,GW-3.01),y=clamp(Y/CELL,1,GH-3.01),i=x|0,j=y|0,u=x-i,v=y-j,h=T.h,r=k=>{const o=(j+k)*GW+i;return cr(h[o-1],h[o],h[o+1],h[o+2],u)};return cr(r(-1),r(0),r(1),r(2),v)}
export const grid=(A,X,Y)=>{const x=clamp(X/CELL,0,GW-1.01),y=clamp(Y/CELL,0,GH-1.01),i=x|0,j=y|0,u=x-i,v=y-j,k=j*GW+i;return lerp(lerp(A[k],A[k+1],u),lerp(A[k+GW],A[k+GW+1],u),v)};
export const regAt=(X,Y)=>REGIONS[T.reg[clamp(Math.round(Y/CELL),0,GH-1)*GW+clamp(Math.round(X/CELL),0,GW-1)]];
export function contour(f,lvl,w=GW,hh=GH,c=CELL,q0=null){ // marching squares → segmentos encadenados en Path2D
  const P=new Path2D(),E=(a,b)=>(lvl-a)/(b-a);
  for(let y=0;y<hh-1;y++)for(let x=0;x<w-1;x++){const a=f(x,y),b=f(x+1,y),d=f(x,y+1),e=f(x+1,y+1),k=(a>lvl)|(b>lvl)<<1|(e>lvl)<<2|(d>lvl)<<3;if(k==0||k==15)continue;
    const t=[x+E(a,b),y],r=[x+1,y+E(b,e)],o=[x+E(d,e),y+1],l=[x,y+E(a,d)],s=(p,q)=>{const a=q0?q0(p[0]*c,p[1]*c):p[1]*c,b=q0?q0(q[0]*c,q[1]*c):q[1]*c;P.moveTo(p[0]*c,a);P.lineTo(q[0]*c,b)};
    if(k==1||k==14)s(l,t);else if(k==2||k==13)s(t,r);else if(k==3||k==12)s(l,r);else if(k==4||k==11)s(r,o);else if(k==6||k==9)s(t,o);else if(k==7||k==8)s(l,o);else{s(l,t);s(r,o)}}
  return P}
