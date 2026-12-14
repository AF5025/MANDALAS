'use strict';
/* ===== Utilidades ===== */
const S=1024,C=512,R=496;
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
function rng(s){let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const pick=(r,a)=>a[Math.floor(r()*a.length)],rint=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const hex2rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const x=hex2rgb(a),y=hex2rgb(b);return'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*t)).join(',')+')';};
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function toast(t,ms=2200){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,ms);}

/* ===== Datos ===== */
const STYLES=[
 {n:'Floral',e:'🌸',m:['petal','roundPetal','teardrop','leafPair','dot','tulip'],sym:[8,10,12,16],rings:[4,7],nest:.4,gap:.5},
 {n:'Geométrico',e:'🔷',m:['diamond','spike','block','diamond','dot','arch'],sym:[6,8,12,16],rings:[5,8],nest:.5,band:.3,gap:.4},
 {n:'Estrellas',e:'⭐',m:['spike','spike','diamond','dot','teardrop'],sym:[5,6,8,10,12],rings:[4,7],nest:.5,gap:.6},
 {n:'Zen',e:'🪷',m:['roundPetal','scallop','petal','arch'],sym:[6,8,10],rings:[3,5],nest:.25,gap:.2,minArc:40,maxArc:200,lw:4},
 {n:'Ondas',e:'🌊',m:['scallop','scallop','roundPetal','teardrop','dot','arch'],sym:[8,10,12,16],rings:[5,8],nest:.4,band:.25,gap:.4},
 {n:'Corazones',e:'💖',m:['heart','heart','petal','dot','scallop'],sym:[6,8,10,12],rings:[4,6],nest:.35,gap:.4},
 {n:'Sol y Luna',e:'☀️',m:['spike','scallop','roundPetal','dot','tulip'],sym:[12,16,20],rings:[4,7],nest:.4,gap:.5},
 {n:'Para chicos',e:'🧸',m:['roundPetal','heart','scallop','petal','dot'],sym:[5,6,8],rings:[2,4],nest:.1,gap:.15,minArc:80,maxArc:260,lw:5.5},
 {n:'Encaje',e:'🕸️',m:['dot','scallop','petal','teardrop','arch','leafPair'],sym:[12,16,24],rings:[7,10],nest:.3,band:.3,gap:.5,minArc:20,lw:2.8},
 {n:'Cósmico',e:'🌌',m:['spike','diamond','dot','teardrop','spike'],sym:[7,8,9,12],rings:[5,8],nest:.5,gap:.6},
 {n:'Loto',e:'🌺',m:['petal','roundPetal','petal','tulip','leafPair'],sym:[8,10,12,16],rings:[4,6],nest:.6,gap:.3,over:.35},
 {n:'Experto',e:'🧠',m:['petal','roundPetal','spike','diamond','teardrop','scallop','tulip','heart','arch','block','leafPair','dot'],sym:[12,16,24],rings:[8,11],nest:.6,band:.25,gap:.6,minArc:16,lw:2.4},
];
const PER_STYLE=50;
const PALS=[
 ['Pastel',['#ffb3c7','#ffd6a5','#fdffb6','#caffbf','#9bf6ff','#a0c4ff','#bdb2ff','#ffc6ff','#f1c0e8','#cfbaf0']],
 ['Atardecer',['#ff5e5b','#ff8c42','#ffb347','#ffd166','#f25f5c','#c44569','#9b5de5','#f15bb5','#fee440','#6a0572']],
 ['Océano',['#03045e','#0077b6','#00b4d8','#48cae4','#90e0ef','#caf0f8','#2a9d8f','#76c893','#e9f5db','#ffd6a5']],
 ['Bosque',['#283618','#606c38','#8a9a5b','#b5c99a','#dda15e','#bc6c25','#fefae0','#e9c46a','#7f5539','#a3b18a']],
 ['Neón',['#ff006e','#fb5607','#ffbe0b','#8338ec','#3a86ff','#06d6a0','#f72585','#4cc9f0','#b5179e','#00f5d4']],
 ['Tierra',['#6f1d1b','#bb9457','#432818','#99582a','#ffe6a7','#d4a373','#e76f51','#f4a261','#264653','#2a9d8f']],
 ['Arcoíris',['#e63946','#f77f00','#fcbf49','#06d6a0','#118ab2','#073b4c','#8338ec','#ff70a6','#70d6ff','#ffd670']],
 ['Dulce',['#ff99c8','#fcf6bd','#d0f4de','#a9def9','#e4c1f9','#ff70a6','#ff9770','#ffd670','#e9ff70','#70d6ff']],
 ['Noche',['#10002b','#240046','#3c096c','#5a189a','#7b2cbf','#9d4edd','#c77dff','#e0aaff','#ffd60a','#4cc9f0']],
 ['Clásico',['#000000','#555555','#aaaaaa','#ffffff','#d62828','#f77f00','#fcbf49','#2a9d8f','#264653','#6d597a']],
];
const TOOLS=[['fill','🪣','Balde'],['pencil','✏️','Lápiz'],['marker','🖊️','Marcador'],['crayon','🖍️','Crayón'],['water','💧','Acuarela'],['sparkle','✨','Brillos'],['eraser','🧽','Goma']];
const RULES=[
 {t:'Usá como máximo 4 colores',ok:s=>s.colors.size<=4},
 {t:'Usá al menos 7 colores distintos',ok:s=>s.colors.size>=7},
 {t:'Hacé al menos 3 degradés 🌈',ok:s=>s.grads>=3},
 {t:'Usá al menos 3 herramientas',ok:s=>s.tools.size>=3},
];
const NLV=60,LV_ST=[7,3,0,5,4,10,6,2,1,9,8,11];
const levelDesc=L=>({key:'l:'+L,mode:'level',level:L,style:LV_ST[(L-1)%12],seed:9000+L,cx:Math.min(1,(L-1)/45),title:'Nivel '+L});
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const dayNum=s=>Math.round(new Date(s+'T12:00:00').getTime()/864e5);
const dailyDesc=()=>{const t=today(),n=dayNum(t);return{key:'d:'+t,mode:'daily',style:n%11,seed:n,cx:.5,title:'Mandala del día'};};

/* Progreso (localStorage) y obras (IndexedDB) */
const P=Object.assign({stars:{},streak:0,last:'',done:0,sug:true,recent:[]},JSON.parse(localStorage.getItem('mp')||'{}'));
const saveP=()=>localStorage.setItem('mp',JSON.stringify(P));
const db=(()=>{let p;const open=()=>p||(p=new Promise((ok,ko)=>{const r=indexedDB.open('mandalas',1);r.onupgradeneeded=()=>r.result.createObjectStore('works',{keyPath:'key'});r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error);}));
 const tx=(m,f)=>open().then(d=>new Promise((ok,ko)=>{const t=d.transaction('works',m),q=f(t.objectStore('works'));t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>ko(t.error);}));
 return{get:k=>tx('readonly',s=>s.get(k)),put:v=>tx('readwrite',s=>s.put(v)),all:()=>tx('readonly',s=>s.getAll()),del:k=>tx('readwrite',s=>s.delete(k))};})();
navigator.storage&&navigator.storage.persist&&navigator.storage.persist();

/* ===== Generador de mandalas ===== */
const MOT={
 petal:[['M',0,0],['C',.35,-1,.75,-.9,1,0],['C',.75,.9,.35,1,0,0]],
 roundPetal:[['M',0,-.45],['C',.35,-1.05,1.02,-1.05,1,0],['C',1.02,1.05,.35,1.05,0,.45],['L',0,-.45]],
 spike:[['M',0,-1],['L',1,0],['L',0,1],['L',0,-1]],
 diamond:[['M',0,0],['L',.5,-1],['L',1,0],['L',.5,1],['L',0,0]],
 teardrop:[['M',0,0],['C',.25,-.35,.45,-1,.75,-.9],['C',1.05,-.75,1.05,.75,.75,.9],['C',.45,1,.25,.35,0,0]],
 scallop:[['M',0,-1],['C',1.25,-1,1.25,1,0,1],['L',0,-1]],
 tulip:[['M',.05,-.45],['C',.3,-.5,.45,-1,.95,-.85],['L',.68,-.28],['L',1,0],['L',.68,.28],['L',.95,.85],['C',.45,1,.3,.5,.05,.45],['L',.05,-.45]],
 heart:[['M',.08,0],['C',.3,-.35,.45,-1,.78,-.9],['C',1.02,-.82,1.02,-.25,.82,0],['C',1.02,.25,1.02,.82,.78,.9],['C',.45,1,.3,.35,.08,0]],
 block:[['M',0,-.92],['L',1,-.92],['L',1,.92],['L',0,.92],['L',0,-.92]],
 arch:[['M',0,-.9],['L',.6,-.9],['C',1.05,-.9,1.05,.9,.6,.9],['L',0,.9],['L',0,-.9]],
};
const ID_T={uo:0,us:1,vo:0,vs:1,tl:0};
function mp(g,T,u,v){u=T.uo+u*T.us;v=T.vo+v*T.vs+u*T.tl;const r=g.r1+u*(g.r2-g.r1),a=g.a+v*g.w;return(C+r*Math.cos(a)).toFixed(1)+' '+(C+r*Math.sin(a)).toFixed(1);}
function shape(cm,g,T){let s='',lu=0,lv=0;for(const c of cm){if(c[0]==='M'){s+='M'+mp(g,T,c[1],c[2]);}else if(c[0]==='L'){for(let i=1;i<=6;i++){const t=i/6;s+='L'+mp(g,T,lu+(c[1]-lu)*t,lv+(c[2]-lv)*t);}}else{s+='C'+mp(g,T,c[1],c[2])+' '+mp(g,T,c[3],c[4])+' '+mp(g,T,c[5],c[6]);}const n=c.length;lu=c[n-2];lv=c[n-1];}return s+'Z';}
const circ=(x,y,r)=>`M${(x-r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2*r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2*r).toFixed(1)} 0Z`;

function generate(seed,si,cx){
 const st=STYLES[si],r=rng((seed*7919+si*104729+13)>>>0),regs=[];
 const add=(d,grp,sym)=>regs.push({d,grp,sym});
 function motif(m,g,grp,n,nest){
  if(m==='dot'){const rm=(g.r1+g.r2)/2,rad=Math.max(5,Math.min((g.r2-g.r1)*.42,rm*g.w*.95)),x=C+rm*Math.cos(g.a),y=C+rm*Math.sin(g.a);add(circ(x,y,rad),grp,n);if(nest&&rad>14)add(circ(x,y,rad*.5),grp+'n',n);return;}
  if(m==='leafPair'){add(shape(MOT.petal,g,{uo:0,us:1,vo:-.48,vs:.5,tl:-.25}),grp,n);add(shape(MOT.petal,g,{uo:0,us:1,vo:.48,vs:.5,tl:.25}),grp+'b',n);return;}
  add(shape(MOT[m],g,ID_T),grp,n);
  if(nest)add(shape(MOT[m],g,{uo:.22,us:.58,vo:0,vs:.55,tl:0}),grp+'n',n);
 }
 const N=pick(r,st.sym);
 const nr=cx==null?rint(r,st.rings[0],st.rings[1]):Math.round(st.rings[0]+(st.rings[1]-st.rings[0])*cx);
 const rc=R*(.09+r()*.06),band=[],ws=[];
 for(let i=0;i<nr;i++){const b=i>0&&r()<(st.band||.12);band.push(b);ws.push(b?.28:.7+r()*.9);}
 const tot=ws.reduce((a,b)=>a+b),b=[R];let cur=R;for(const x of ws){cur-=x/tot*(R-rc);b.push(cur);}
 const rot0=-Math.PI/2,minArc=st.minArc||26,maxArc=st.maxArc||150;
 for(let i=0;i<nr;i++){
  const ro=b[i],ri=b[i+1],h=ro-ri,rm=(ro+ri)/2;
  add(circ(C,C,ro),'d'+i,N);
  let n=N;while(n>4&&n%2===0&&2*Math.PI*rm/n<minArc)n/=2;
  while(2*Math.PI*rm/n>maxArc&&n<48)n*=2;
  if(band[i]){if(h>16&&r()<.6)for(let k=0;k<n*2;k++)add(circ(C+rm*Math.cos(rot0+k*Math.PI/n),C+rm*Math.sin(rot0+k*Math.PI/n),Math.min(h*.36,rm*Math.PI/n*.4)),'b'+i,n*2);continue;}
  const m=pick(r,st.m),full=m==='scallop'||m==='block'||m==='arch';
  const w=Math.PI/n*(full?.96:.8+r()*.18),off=rot0+(i%2)*Math.PI/n;
  const u1=i>0&&st.over?1+st.over*r():.97,nest=r()<st.nest,gap=r()<st.gap,m2=pick(r,['dot','spike','petal','teardrop','dot']);
  for(let k=0;k<n;k++){
   const a=off+k*2*Math.PI/n;
   motif(m,{r1:ri+h*.04,r2:ri+h*u1,a,w},'m'+i,n,nest);
   if(gap)motif(m2,{r1:ri+h*.06,r2:ri+h*.55,a:a+Math.PI/n,w:w*.42},'g'+i,n,false);
  }
 }
 add(circ(C,C,rc),'c',N);
 const cn=N>8&&N%2===0?N/2:N;
 for(let k=0;k<cn;k++)motif(r()<.5?'petal':'roundPetal',{r1:rc*.2,r2:rc*.92,a:rot0+k*2*Math.PI/cn,w:Math.PI/cn*.9},'cp',cn,false);
 add(circ(C,C,rc*.26),'cc',1);
 return{regs,N,lw:st.lw||3.4,seed,si};
}
function suggestColors(M){const r=rng(M.seed*31+M.si+7),pal=pick(r,PALS.slice(0,9))[1],st=rint(r,0,9),k=pick(r,[3,7]),map={};let j=0;
 for(const g of M.regs)if(!(g.grp in map))map[g.grp]=pal[(st+k*j++)%10];return map;}
function drawArt(cv,M,colors,px){cv.width=cv.height=px;const c=cv.getContext('2d'),k=px/S;c.setTransform(k,0,0,k,0,0);c.fillStyle='#fff';c.fillRect(0,0,S,S);
 c.lineWidth=Math.max(M.lw,.9/k);c.lineJoin='round';c.strokeStyle='#2d2640';
 M.regs.forEach(g=>{const p=new Path2D(g.d);c.fillStyle=colors?colors[g.grp]:'#fff';c.fill(p);c.stroke(p);});}

/* ===== Editor ===== */
const paint=$('#paint'),lines=$('#lines'),pctx=paint.getContext('2d'),stage=$('#stage'),board=$('#board');
const idc=document.createElement('canvas');idc.width=idc.height=S;const ictx=idc.getContext('2d',{willReadFrequently:true});
const tmp=document.createElement('canvas');tmp.width=tmp.height=S;const tctx=tmp.getContext('2d');
let cur=null,M=null,ids=null,info=null,masks=new Map(),groups={},painted=new Set(),countable=new Set();
let tool='fill',size=18,grad=false,sym=false,colA='#ff6b9d',colB='#ffd36b',slot='A',palIdx=0;
let undoS=[],redoS=[],stroke=null,dirty=false,saveT=0;
const stats={colors:new Set(),grads:0,tools:new Set(),elapsed:0};

function buildLayers(){
 const paths=M.regs.map(g=>new Path2D(g.d)),lc=lines.getContext('2d');
 lc.globalCompositeOperation='source-over';lc.fillStyle='#fff';lc.fillRect(0,0,S,S);lc.lineWidth=M.lw;lc.lineJoin='round';lc.strokeStyle='#000';
 for(const p of paths){lc.fill(p);lc.stroke(p);}
 const li=lc.getImageData(0,0,S,S),d=li.data;for(let i=0;i<d.length;i+=4){const a=255-d[i];d[i]=45;d[i+1]=38;d[i+2]=64;d[i+3]=a;}lc.putImageData(li,0,0);
 ictx.fillStyle='#000';ictx.fillRect(0,0,S,S);
 paths.forEach((p,i)=>{const id=i+1;ictx.fillStyle=`rgb(${id&255},${id>>8},0)`;ictx.fill(p);});
 const dd=ictx.getImageData(0,0,S,S).data,n=paths.length+1;ids=new Uint16Array(S*S);
 info={x0:new Int16Array(n).fill(S),y0:new Int16Array(n).fill(S),x1:new Int16Array(n).fill(-1),y1:new Int16Array(n).fill(-1),cnt:new Int32Array(n),r0:new Float32Array(n).fill(1e9),r1:new Float32Array(n)};
 for(let y=0,p=0;y<S;y++)for(let x=0;x<S;x++,p++){let id=dd[p*4]|(dd[p*4+1]<<8);if(id>=n)id=0;ids[p]=id;
  if(x<info.x0[id])info.x0[id]=x;if(x>info.x1[id])info.x1[id]=x;if(y<info.y0[id])info.y0[id]=y;if(y>info.y1[id])info.y1[id]=y;info.cnt[id]++;
  const rr=Math.hypot(x-C,y-C);if(rr<info.r0[id])info.r0[id]=rr;if(rr>info.r1[id])info.r1[id]=rr;}
 masks.clear();maskPx=0;groups={};countable=new Set();
 M.regs.forEach((g,i)=>{(groups[g.grp]=groups[g.grp]||[]).push(i+1);if(info.cnt[i+1]>=40)countable.add(i+1);});
}
let maskPx=0;
function getMask(key,list){let m=masks.get(key);if(m){masks.delete(key);masks.set(key,m);return m;}
 const mark=new Uint8Array(info.cnt.length);let x0=S,y0=S,x1=-1,y1=-1,r0=1e9,r1=0;
 for(const id of list){if(!info.cnt[id])continue;mark[id]=1;x0=Math.min(x0,info.x0[id]);y0=Math.min(y0,info.y0[id]);x1=Math.max(x1,info.x1[id]);y1=Math.max(y1,info.y1[id]);r0=Math.min(r0,info.r0[id]);r1=Math.max(r1,info.r1[id]);}
 if(x1<0)return null;x0=Math.max(0,x0-1);y0=Math.max(0,y0-1);x1=Math.min(S-1,x1+1);y1=Math.min(S-1,y1+1);const w=x1-x0+1,h=y1-y0+1;
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d'),im=c.createImageData(w,h),d=new Uint32Array(im.data.buffer),K=0xff000000;
 for(let y=0;y<h;y++){const row=(y+y0)*S+x0,o=y*w;for(let x=0;x<w;x++){if(mark[ids[row+x]]){const q=o+x;d[q]=K;if(x>0)d[q-1]=K;if(x<w-1)d[q+1]=K;if(y>0)d[q-w]=K;if(y<h-1)d[q+w]=K;}}}
 c.putImageData(im,0,0);m={cv,x:x0,y:y0,w,h,r0,r1};masks.set(key,m);maskPx+=w*h;
 while(maskPx>12e6&&masks.size>1){const k=masks.keys().next().value,o=masks.get(k);maskPx-=o.w*o.h;masks.delete(k);}return m;}
const grpOf=id=>M.regs[id-1].grp,idsOf=id=>sym?groups[grpOf(id)]:[id];
const maskOf=id=>sym?getMask('g'+grpOf(id),groups[grpOf(id)]):getMask(id,[id]);
function idAt(p){const X=Math.round(p.x),Y=Math.round(p.y);if(X<0||Y<0||X>=S||Y>=S)return -1;const v=new Map();let best=-1,bn=0;
 for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const x=X+dx,y=Y+dy;if(x<0||y<0||x>=S||y>=S)continue;const id=ids[y*S+x],c=(v.get(id)||0)+(dx||dy?1:3);v.set(id,c);if(c>bn){bn=c;best=id;}}return best;}
const rot=(p,a)=>{const dx=p.x-C,dy=p.y-C,c=Math.cos(a),s=Math.sin(a);return{x:C+dx*c-dy*s,y:C+dx*s+dy*c};};

function useColor(){stats.colors.add(colA);if(grad&&tool==='fill')stats.colors.add(colB);const rc=P.recent.filter(c=>c!==colA);rc.unshift(colA);P.recent=rc.slice(0,8);}
function markPainted(id){if(countable.has(id))painted.add(id);}
function clipMask(t,cv,x,y,w,h){t.save();t.beginPath();t.rect(0,0,w,h);t.clip();t.globalCompositeOperation='destination-in';t.drawImage(cv,x,y);t.restore();}
function fillMask(m){const t=tctx;t.globalCompositeOperation='source-over';t.clearRect(0,0,m.w,m.h);
 if(grad){const g=t.createRadialGradient(C-m.x,C-m.y,m.r0,C-m.x,C-m.y,Math.max(m.r1,m.r0+2));g.addColorStop(0,colA);g.addColorStop(1,colB);t.fillStyle=g;}else t.fillStyle=colA;
 t.fillRect(0,0,m.w,m.h);clipMask(t,m.cv,0,0,m.w,m.h);pctx.drawImage(tmp,0,0,m.w,m.h,m.x,m.y,m.w,m.h);}
function doFill(p){const id=idAt(p);if(id<1)return;snapshot();const m=maskOf(id);if(m)fillMask(m);idsOf(id).forEach(markPainted);
 useColor();if(grad)stats.grads++;stats.tools.add('fill');after();}
const line=(t,a,b)=>{if(a.x===b.x&&a.y===b.y){t.beginPath();t.arc(a.x,a.y,t.lineWidth/2,0,7);t.fill();return;}t.beginPath();t.moveTo(a.x,a.y);t.lineTo(b.x,b.y);t.stroke();};
function along(a,b,step,f){const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.max(1,Math.ceil(d/step));for(let i=d?1:0;i<=n;i++)f(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n);}
function speck(t,x,y,rad,k,sz,a0,a1){for(let i=0;i<k;i++){const an=Math.random()*6.283,rr=Math.sqrt(Math.random())*rad;t.globalAlpha=a0+Math.random()*(a1-a0);t.fillRect(x+Math.cos(an)*rr,y+Math.sin(an)*rr,sz,sz);}t.globalAlpha=1;}
const BR={
 marker(t,a,b){t.strokeStyle=t.fillStyle=colA;t.lineCap=t.lineJoin='round';t.lineWidth=size;line(t,a,b);},
 eraser(t,a,b){t.strokeStyle=t.fillStyle='#000';t.lineCap='round';t.lineWidth=size*1.3;line(t,a,b);},
 pencil(t,a,b){t.fillStyle=colA;const rad=Math.max(1.5,size*.3);along(a,b,1.2,(x,y)=>speck(t,x,y,rad,5,1.6,.25,.7));},
 crayon(t,a,b){t.fillStyle=colA;const rad=Math.max(3,size*.55);along(a,b,2,(x,y)=>speck(t,x,y,rad,12,2.4,.45,.95));},
 water(t,a,b){const [r,g,bb]=hex2rgb(colA),rad=size*.9;along(a,b,Math.max(2,size/6),(x,y)=>{const gr=t.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,`rgba(${r},${g},${bb},.1)`);gr.addColorStop(1,`rgba(${r},${g},${bb},0)`);t.fillStyle=gr;t.beginPath();t.arc(x,y,rad,0,7);t.fill();});},
 sparkle(t,a,b){along(a,b,Math.max(3,size/3),(x,y)=>{for(let i=0;i<3;i++){const an=Math.random()*6.283,rr=Math.random()*size*.6,px=x+Math.cos(an)*rr,py=y+Math.sin(an)*rr,s=1+Math.random()*2.5;
  t.fillStyle=Math.random()<.3?'#fff':mix(colA,'#ffffff',Math.random()*.6);t.beginPath();t.arc(px,py,s,0,7);t.fill();if(Math.random()<.12){t.fillStyle='#fff';t.fillRect(px-s*3,py-.6,s*6,1.2);t.fillRect(px-.6,py-s*3,1.2,s*6);}}});},
};
function strokeStart(p){const id=idAt(p);if(id<1){stroke=null;return;}snapshot();
 const n=sym?Math.min(M.regs[id-1].sym,12):1,rots=[];for(let k=0;k<n;k++)rots.push(k*2*Math.PI/n);
 stroke={id,m:maskOf(id),rots,last:p,pend:[p],raf:0};
 if(tool!=='eraser'){idsOf(id).forEach(markPainted);useColor();stats.tools.add(tool);}flush();}
function queue(p){stroke.pend.push(p);if(!stroke.raf)stroke.raf=requestAnimationFrame(flush);}
function flush(){if(!stroke)return;if(stroke.raf){cancelAnimationFrame(stroke.raf);stroke.raf=0;}const pts=stroke.pend,m=stroke.m;if(!pts.length||!m)return;stroke.pend=[];
 const a=stroke.last,all=[a,...pts],pad=size*1.3+6;let bx0=1e9,by0=1e9,bx1=-1e9,by1=-1e9;
 for(const r of stroke.rots)for(const q0 of all){const q=r?rot(q0,r):q0;if(q.x<bx0)bx0=q.x;if(q.y<by0)by0=q.y;if(q.x>bx1)bx1=q.x;if(q.y>by1)by1=q.y;}
 bx0=Math.max(Math.floor(bx0-pad),m.x);by0=Math.max(Math.floor(by0-pad),m.y);bx1=Math.min(Math.ceil(bx1+pad),m.x+m.w);by1=Math.min(Math.ceil(by1+pad),m.y+m.h);
 stroke.last=pts[pts.length-1];const w=bx1-bx0,h=by1-by0;if(w<=0||h<=0)return;
 const t=tctx;t.globalCompositeOperation='source-over';t.clearRect(0,0,w,h);t.save();t.beginPath();t.rect(0,0,w,h);t.clip();t.translate(-bx0,-by0);
 for(const r of stroke.rots){t.save();if(r){t.translate(C,C);t.rotate(r);t.translate(-C,-C);}let q=a;for(const b of pts){BR[tool](t,q,b);q=b;}t.restore();}
 t.restore();clipMask(t,m.cv,m.x-bx0,m.y-by0,w,h);
 pctx.globalCompositeOperation=tool==='eraser'?'destination-out':'source-over';pctx.drawImage(tmp,0,0,w,h,bx0,by0,w,h);pctx.globalCompositeOperation='source-over';}
function eraseZones(){const m=stroke.m;if(m){pctx.globalCompositeOperation='destination-out';pctx.drawImage(m.cv,m.x,m.y);pctx.globalCompositeOperation='source-over';}idsOf(stroke.id).forEach(i=>painted.delete(i));}

const pool=[];function grab(){const c=pool.pop()||Object.assign(document.createElement('canvas'),{width:S,height:S}),x=c.getContext('2d');x.clearRect(0,0,S,S);x.drawImage(paint,0,0);return{img:c,painted:new Set(painted)};}
function put(s){pctx.clearRect(0,0,S,S);pctx.drawImage(s.img,0,0);painted=s.painted;pool.push(s.img);}
function snapshot(){undoS.push(grab());if(undoS.length>6)pool.push(undoS.shift().img);redoS.forEach(s=>pool.push(s.img));redoS=[];updUR();}
function swapState(from,to){const s=from.pop();if(!s)return;to.push(grab());put(s);after(true);}
function updUR(){$('#undo').disabled=!undoS.length;$('#redo').disabled=!redoS.length;}
function after(keepRedo){dirty=true;updUR();updProg();clearTimeout(saveT);saveT=setTimeout(saveNow,6000);checkDone();}
const pct=()=>countable.size?Math.round(painted.size/countable.size*100):0;
function updProg(){const v=pct();$('#progBar').style.width=v+'%';$('#progTxt').textContent=v+'%';updRule();}
function tgt(){return Math.max(2,Math.ceil(countable.size*3.5/60));}
function updRule(){const el=$('#rule');if(!cur)return;const d=cur.desc;
 if(d.mode==='level'){const ru=RULES[(d.level-1)%4],T=tgt();el.hidden=false;el.textContent=`🎯 ${ru.t} ${ru.ok(stats)?'✅':'⬜'}   ⏱ ${fmt(stats.elapsed)} / ${T}:00`;}
 else if(d.mode==='daily'){el.hidden=false;el.textContent=P.last===today()?'🔥 ¡Mandala del día terminado! Racha: '+P.streak:'📅 Terminalo hoy para sumar a tu racha 🔥';}
 else el.hidden=true;}

/* Vista: zoom y desplazamiento */
const view={s:1,x:0,y:0};let bs=300;
function applyView(){board.style.transform=`translate(${view.x}px,${view.y}px) scale(${view.s})`;}
function fitBoard(){const W=stage.clientWidth,H=stage.clientHeight;bs=Math.max(100,Math.min(W,H)-16);board.style.width=board.style.height=bs+'px';view.s=1;view.x=(W-bs)/2;view.y=(H-bs)/2;applyView();}
function zoomAt(mx,my,ns){ns=Math.min(5,Math.max(.8,ns));const bx=(mx-view.x)/view.s,by=(my-view.y)/view.s;view.s=ns;view.x=mx-bx*ns;view.y=my-by*ns;applyView();}
const toCanvas=e=>{const r=paint.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*S,y:(e.clientY-r.top)/r.height*S};};
const ptrs=new Map();let act=null,gest=null;
stage.addEventListener('pointerdown',e=>{if(e.target.closest('#sug,#fit'))return;if(stage.classList.contains('busy'))return;
 stage.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(ptrs.size===2){if(act&&act.type==='stroke'&&stroke){if(stroke.raf)cancelAnimationFrame(stroke.raf);const s=undoS.pop();if(s)put(s);stroke=null;}act=null;
  const [a,b]=[...ptrs.values()],sr=stage.getBoundingClientRect();gest={d0:Math.hypot(a.x-b.x,a.y-b.y),s0:view.s,bx:((a.x+b.x)/2-sr.left-view.x)/view.s,by:((a.y+b.y)/2-sr.top-view.y)/view.s};return;}
 if(ptrs.size>2)return;
 if(tool==='fill')act={type:'tap',sx:e.clientX,sy:e.clientY,vx:view.x,vy:view.y,moved:false,p:toCanvas(e)};
 else{act={type:'stroke',sx:e.clientX,sy:e.clientY,moved:false};strokeStart(toCanvas(e));}});
stage.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(gest&&ptrs.size>=2){const [a,b]=[...ptrs.values()],sr=stage.getBoundingClientRect(),d=Math.hypot(a.x-b.x,a.y-b.y);view.s=Math.min(5,Math.max(.8,gest.s0*d/gest.d0));view.x=(a.x+b.x)/2-sr.left-gest.bx*view.s;view.y=(a.y+b.y)/2-sr.top-gest.by*view.s;applyView();return;}
 if(!act)return;
 if(act.type==='tap'){const dx=e.clientX-act.sx,dy=e.clientY-act.sy;if(Math.hypot(dx,dy)>10)act.moved=true;if(act.moved){view.x=act.vx+dx;view.y=act.vy+dy;applyView();}}
 else if(stroke){if(Math.hypot(e.clientX-act.sx,e.clientY-act.sy)>8)act.moved=true;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const ev of evs)queue(toCanvas(ev));}});
function endPtr(e,cancel){if(!ptrs.delete(e.pointerId))return;if(gest){if(ptrs.size<2)gest=null;act=null;return;}
 if(act&&act.type==='tap'&&!act.moved&&!cancel)doFill(act.p);
 if(act&&act.type==='stroke'&&stroke){flush();if(tool==='eraser'&&!act.moved&&!cancel)eraseZones();stroke=null;after();}act=null;}
stage.addEventListener('pointerup',e=>endPtr(e,false));stage.addEventListener('pointercancel',e=>endPtr(e,true));
stage.addEventListener('wheel',e=>{e.preventDefault();const sr=stage.getBoundingClientRect();zoomAt(e.clientX-sr.left,e.clientY-sr.top,view.s*(e.deltaY<0?1.15:1/1.15));},{passive:false});
$('#fit').onclick=fitBoard;addEventListener('resize',()=>cur&&fitBoard());

/* Panel de herramientas y colores */
function buildPanel(){
 const tl=$('#tools');TOOLS.forEach(([id,ic,n])=>{const b=mk('button','',`${ic}<small>${n}</small>`);b.dataset.t=id;b.onclick=()=>{tool=id;syncPanel();if(id==='eraser')toast('🧽 Tocá una zona para borrarla entera, o pasá el dedo para borrar de a poco');};tl.append(b);});
 const pt=$('#palTabs');PALS.forEach(([n,c],i)=>{const b=mk('button');b.title=n;b.style.background=`conic-gradient(${c.slice(0,6).join(',')},${c[0]})`;b.onclick=()=>{palIdx=i;syncPanel();};pt.append(b);});
 $('#size').oninput=e=>size=+e.target.value;
 $('#gradT').onclick=()=>{grad=!grad;if(!grad)slot='A';syncPanel();if(grad)toast('🌈 Elegí color A y color B, y tocá una zona');};
 $('#symT').onclick=()=>{sym=!sym;syncPanel();if(sym)toast('❄️ Simetría: se pinta igual en todas las partes iguales');};
 $('#slotA').onclick=()=>{slot='A';syncPanel();};$('#slotB').onclick=()=>{slot='B';syncPanel();};
 $('#custom').oninput=e=>setColor(e.target.value);
}
function setColor(c){if(slot==='B')colB=c;else colA=c;syncPanel();}
function syncPanel(){
 $$('#tools button').forEach(b=>b.classList.toggle('on',b.dataset.t===tool));
 $$('#palTabs button').forEach((b,i)=>b.classList.toggle('on',i===palIdx));
 $('#szRow').style.visibility=tool==='fill'?'hidden':'visible';$('#gradT').hidden=tool!=='fill';
 $('#gradT').classList.toggle('on',grad);$('#symT').classList.toggle('on',sym);
 $('#slotB').hidden=!(grad&&tool==='fill');$('#slotA').style.background=colA;$('#slotB').style.background=colB;
 $('#slotA').classList.toggle('on',slot==='A');$('#slotB').classList.toggle('on',slot==='B');
 const sw=$('#swatches'),act=slot==='B'?colB:colA;sw.innerHTML='';
 const addSw=c=>{const b=mk('button');b.style.background=c;b.classList.toggle('on',c===act);b.onclick=()=>setColor(c);sw.append(b);};
 if(P.recent.length){P.recent.forEach(addSw);sw.append(mk('hr'));}PALS[palIdx][1].forEach(addSw);
}

/* Abrir, guardar, terminar */
async function openWork(desc){
 if(cur)await saveNow();
 show('ed');stage.classList.add('busy');$('#edTitle').textContent=desc.title;await new Promise(r=>setTimeout(r,30));
 M=generate(desc.seed,desc.style,desc.cx);buildLayers();pctx.clearRect(0,0,S,S);undoS.concat(redoS).forEach(s=>pool.push(s.img));undoS=[];redoS=[];
 const rec=await db.get(desc.key).catch(()=>null);
 cur={desc,done:false};painted=new Set();Object.assign(stats,{colors:new Set(),grads:0,tools:new Set(),elapsed:0});
 if(rec){if(rec.blob){const bm=await createImageBitmap(rec.blob);pctx.drawImage(bm,0,0);}painted=new Set((rec.painted||[]).filter(i=>countable.has(i)));
  Object.assign(stats,{colors:new Set(rec.colors||[]),grads:rec.grads||0,tools:new Set(rec.tools||[]),elapsed:rec.elapsed||0});cur.done=!!rec.done;}
 fitBoard();updUR();updProg();syncPanel();
 const sc=$('#sug');sc.classList.remove('bigS');sc.hidden=true;$('#sugBtn').hidden=!P.sug;
 stage.classList.remove('busy');dirty=false;
 if(!rec)toast(desc.mode==='level'?'🎯 '+RULES[(desc.level-1)%4].t:'👆 Tocá una zona para pintarla');
}
function compose(px){const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,px,px);x.drawImage(paint,0,0,px,px);x.drawImage(lines,0,0,px,px);return c;}
async function saveNow(){clearTimeout(saveT);if(!cur||!dirty)return;if(ptrs.size&&!document.hidden){saveT=setTimeout(saveNow,1500);return;}dirty=false;saveP();
 const d=cur.desc,rec={...d,painted:[...painted],colors:[...stats.colors],grads:stats.grads,tools:[...stats.tools],elapsed:stats.elapsed,done:cur.done,pct:pct(),updated:Date.now(),thumb:compose(240).toDataURL('image/jpeg',.82)};
 rec.blob=await new Promise(r=>paint.toBlob(r,'image/png'));
 try{await db.put(rec);}catch(e){toast('⚠️ No se pudo guardar: '+e.message);}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow();});
addEventListener('pagehide',saveNow);
setInterval(()=>{if(cur&&!cur.done&&!document.hidden&&$('#ed').classList.contains('on')){stats.elapsed++;if(cur.desc.mode==='level')updRule();if(stats.elapsed%15===0)dirty=true;}},1000);

function checkDone(){if(!cur||cur.done||!countable.size||painted.size<countable.size)return;cur.done=true;dirty=true;P.done++;
 const d=cur.desc;let h='<div style="font-size:54px">🎉</div><h2>¡Mandala terminado!</h2>',btn=[];
 if(d.mode==='level'){const ru=RULES[(d.level-1)%4],T=tgt(),s2=ru.ok(stats),s3=stats.elapsed<=T*60,n=1+s2+s3;P.stars[d.level]=Math.max(P.stars[d.level]||0,n);
  h+=`<div class="stars">${'⭐'.repeat(n)}${'☆'.repeat(3-n)}</div><ul><li>✅ Completaste el mandala</li><li>${s2?'✅':'❌'} ${ru.t}</li><li>${s3?'✅':'❌'} Menos de ${T} min (tardaste ${fmt(stats.elapsed)})</li></ul>`;
  if(d.level<NLV)btn.push(['next','Siguiente nivel ➜',1]);if(n<3)btn.push(['retry','Reintentar por 3 ⭐']);}
 else if(d.mode==='daily'){const t=today();if(P.last!==t){const y=new Date(Date.now()-864e5),ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');P.streak=P.last===ys?P.streak+1:1;P.last=t;}
  h+=`<p style="font-size:22px">🔥 Racha: <b>${P.streak}</b> día${P.streak>1?'s':''}</p><p>Volvé mañana por un mandala nuevo.</p>`;}
 else h+='<p>¡Quedó hermoso! Compartilo con quien quieras.</p>';
 btn.unshift(['share','📤 Compartir imagen',!btn.length]);btn.push(['stay','Seguir pintando']);
 saveP();saveNow();updRule();confetti();
 modal(h,btn,a=>{if(a==='share')share();if(a==='next')openWork(levelDesc(d.level+1));if(a==='retry')db.del(d.key).then(()=>openWork(d));});}
function modal(h,btns,cb){const c=$('#mcard');c.innerHTML=h+'<div class="btns">'+btns.map(([a,t,p])=>`<button data-a="${a}" class="${p?'pri':''}">${t}</button>`).join('')+'</div>';
 $('#modal').hidden=false;c.querySelectorAll('button').forEach(b=>b.onclick=()=>{$('#modal').hidden=true;cb&&cb(b.dataset.a);});}
function confetti(){const em=['🌸','✨','⭐','💜','🎨','🌈','💖'];for(let i=0;i<40;i++){const s=mk('span','conf',em[i%em.length]);s.style.left=Math.random()*100+'vw';s.style.setProperty('--dx',(Math.random()*200-100)+'px');s.style.animationDuration=(1.8+Math.random()*1.8)+'s';s.style.animationDelay=Math.random()*.6+'s';document.body.append(s);setTimeout(()=>s.remove(),4500);}}
async function share(){const blob=await new Promise(r=>compose(1024).toBlob(r,'image/png')),f=new File([blob],'mi-mandala.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Mi mandala',text:'¡Mirá el mandala que pinté! 🎨'});}catch(e){}}
 else{const a=mk('a');a.href=URL.createObjectURL(blob);a.download='mi-mandala.png';a.click();toast('💾 Imagen descargada');}}

$('#undo').onclick=()=>swapState(undoS,redoS);$('#redo').onclick=()=>swapState(redoS,undoS);
$('#shareBtn').onclick=share;
$('#sugBtn').onclick=()=>{const sc=$('#sug');if(sc.hidden){drawArt(sc,M,suggestColors(M),360);sc.hidden=false;toast('💡 Es solo una idea: ¡pintalo como quieras!');}else sc.hidden=true;};
$('#sug').onclick=e=>e.currentTarget.classList.toggle('bigS');

/* ===== Pantallas ===== */
function show(id,push=true){$$('.screen').forEach(s=>s.classList.toggle('on',s.id===id));if(push)history.pushState({s:id},'');
 if(id==='home')renderHome();if(id==='gal')renderGal();if(id==='lv')renderLv();if(id==='works')renderWorks();scrollTo(0,0);}
addEventListener('popstate',e=>{$('#modal').hidden=true;if($('#ed').classList.contains('on')){saveNow();cur=null;}show(e.state&&e.state.s||'home',false);});
$$('.back').forEach(b=>b.onclick=()=>history.back());
$$('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
$('#dailyBtn').onclick=()=>openWork(dailyDesc());
const totalStars=()=>Object.values(P.stars).reduce((a,b)=>a+b,0);
function renderHome(){$('#stStars').textContent=totalStars();$('#stDone').textContent=P.done;
 const y=new Date(Date.now()-864e5),ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');
 $('#stStreak').textContent=P.last===today()||P.last===ys?P.streak:0;$('#optSug').checked=P.sug;}
$('#optSug').onchange=e=>{P.sug=e.target.checked;saveP();};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);thq.push(e.target);if(thq.length===1)requestAnimationFrame(thRun);}),{rootMargin:'300px'});
const thq=[];function thRun(){const c=thq.shift();if(!c)return;if(c.isConnected)drawArt(c,generate(+c.dataset.seed,+c.dataset.st),null,240);if(thq.length)requestAnimationFrame(thRun);}
let galSt=0;
async function worksMap(){const m={};(await db.all().catch(()=>[])).forEach(w=>m[w.key]=w);return m;}
async function renderGal(){const tabs=$('#galTabs');tabs.innerHTML='';
 STYLES.forEach((s,i)=>{const b=mk('button',i===galSt?'on':'',s.e+' '+s.n);b.onclick=()=>{galSt=i;renderGal();};tabs.append(b);});
 const wm=await worksMap(),g=$('#galGrid');g.innerHTML='';
 for(let i=0;i<PER_STYLE;i++){const key='f:'+galSt+':'+i,w=wm[key],t=mk('button','tile');
  if(w&&w.thumb){const im=mk('img');im.src=w.thumb;t.append(im,mk('span','tag',w.done?'✅':w.pct+'%'));}
  else{const c=mk('canvas');c.dataset.seed=galSt*1000+i;c.dataset.st=galSt;t.append(c);io.observe(c);}
  t.onclick=()=>openWork({key,mode:'free',style:galSt,seed:galSt*1000+i,title:STYLES[galSt].n+' '+(i+1)});g.append(t);}}
$('#surprise').onclick=()=>{const st=Math.floor(Math.random()*12),seed=100000+Math.floor(Math.random()*9e5);openWork({key:'r:'+seed,mode:'free',style:st,seed,title:'Sorpresa '+STYLES[st].e});};
function renderLv(){$('#lvStars').textContent=totalStars()+' / '+NLV*3;const g=$('#lvGrid');g.innerHTML='';let nextSet=false;
 for(let L=1;L<=NLV;L++){const s=P.stars[L]||0,open=L===1||(P.stars[L-1]||0)>0,b=mk('button','lvb'+(open?'':' lock'),`${open?L:'🔒'}<small>${open?'★'.repeat(s)+'☆'.repeat(3-s):''}</small>`);
  if(open&&!s&&!nextSet){b.classList.add('next');nextSet=true;}
  b.onclick=()=>open?openWork(levelDesc(L)):toast('Ganá al menos 1 ⭐ en el nivel '+(L-1));g.append(b);}}
async function renderWorks(){const g=$('#wkGrid');const ws=(await db.all().catch(()=>[])).sort((a,b)=>b.updated-a.updated);g.innerHTML=ws.length?'':'<p class="hint" style="grid-column:1/-1">Todavía no pintaste nada. ¡Empezá en Modo libre! 🌸</p>';
 ws.forEach(w=>{const t=mk('button','tile'),im=mk('img');im.src=w.thumb;const del=mk('span','del','✕');
  del.onclick=e=>{e.stopPropagation();modal('<h2>¿Borrar esta obra?</h2><p>No se puede deshacer.</p>',[['del','Borrar',1],['no','Cancelar']],a=>{if(a==='del')db.del(w.key).then(renderWorks);});};
  t.append(im,mk('span','tag',(w.done?'✅ ':w.pct+'% ')+w.title),del);t.onclick=()=>openWork({key:w.key,mode:w.mode,style:w.style,seed:w.seed,cx:w.cx,level:w.level,title:w.title});g.append(t);});}

/* Instalación */
let instEv=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;$('#install').hidden=false;});
$('#install').onclick=async()=>{if(!instEv)return;instEv.prompt();await instEv.userChoice;instEv=null;$('#install').hidden=true;};
if(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!navigator.standalone)$('#iosHint').hidden=false;
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js');

/* Inicio */
buildPanel();history.replaceState({s:'home'},'');renderHome();
(()=>{const hm=generate(Math.floor(Math.random()*1e5),Math.floor(Math.random()*11));drawArt($('#heroC'),hm,suggestColors(hm),400);})();
