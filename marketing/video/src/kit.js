// shared helpers for every film. W/H/FILM come from stage2.html
const BAR=2.4,B=.6,INK='#1E1A17',CREAM='#FBF0D6',V=H>W;
const zTop=(s,z)=>(s.style.zIndex=z,s);
function flip(s,t,d=.9){const sh=el(s,'shade');A(s,t,d,{ry:-94},'io',{ry:0});A(sh,t,d*.8,{o:1},'io',{o:0});S(t+.02,'page',1)}
function whip(a,b,t,d=.6,vert=V){const k=vert?'y':'x',D=vert?H:W;A(a,t,d,{[k]:-D},'io5',{[k]:0});A(b,t,d,{[k]:0},'io5',{[k]:D});for(const s of[a,b]){A(s,t,d/2,{b:16},'in',{b:0});A(s,t+d/2,d/2,{b:0},'out')}S(t,'whoosh',.8,.2)}
function iris(s,t,x,y,d=.8){F(t,t+d,p=>{s.style.clipPath=p>=1?'':`circle(${E.io(p)*2300}px at ${x}px ${y}px)`});S(t,'whooshup',.75)}
const doodle=(d,c=INK,w=7,f='none',x='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" filter="url(#boil)" ${x}/>`;
const LEAF='M6 30 C14 6 50 2 74 14 C62 40 26 48 6 30 Z';
const leaf=(p,st,c='#5DB35E')=>svg(p,80,50,doodle(LEAF,INK,6,c),st);
// every Pip has a leaf floating above the star; {noleaf:1} opts out
const pip0=window.pip;window.pip=(p,size,o={})=>{const d=pip0(p,size,o);if(o.noleaf)return d;const k=size/250,lf=leaf(d,{transformOrigin:'0 0'}),ph=size*.013;F(0,1e6,(_,t)=>{lf.style.transform=`translate(${(89+Math.sin(t*1.7+ph)*7)*k}px,${(-76+Math.sin(t*2.3+ph)*7)*k}px) rotate(${-6+Math.sin(t*1.9+ph)*7}deg) scale(${k})`});return d};
const Pp='M0 150 L0 0 C34 -10 92 -4 90 44 C88 92 34 92 4 84';
function lockup(s,cx,cy,k,t,o={}){const g=el(s,'abs',null,{left:cx+'px',top:cy+'px',width:'0',height:'0'}),inn=el(g,'abs',null,{width:'0',height:'0',transform:`scale(${k})`});
 const pp=(l,tp,r)=>svg(inn,120,170,`<path d="${Pp}" fill="none" stroke="${o.c||CREAM}" stroke-width="29" stroke-linecap="round" stroke-linejoin="round" filter="url(#boil)"/>`,{left:l,top:tp,rotate:r});
 const l=pp('-292px','-110px','-17deg'),r=pp('176px','-122px','16deg'),pw=el(inn,'abs',null,{left:'-125px',top:'-190px'}),p=pip(pw,250,{noleaf:1,look:[[t+1.2,5,0],[t+1.8,-5,0],[t+2.4,0,0]]});pw.style.transformOrigin='125px 270px';
 A(pw,t+.1,.3,{y:0},'in',{y:-1100});A(pw,t+.4,.09,{sy:.78,sx:1.18},'out');A(pw,t+.49,.75,{sy:1,sx:1},'spring');S(t+.4,'land',.9);S(t+.45,'pop',.6);
 draw(l.querySelector('path'),t+.75,.35);draw(r.querySelector('path'),t+1,.35);S(t+.75,'brush',.7,-.4);S(t+1,'brush',.7,.4);
 const lf=leaf(inn,{});F(t,t+30,(_,u)=>{const q=clamp((u-t-.9)/1.5);lf.style.transform=`translate(${-36+Math.sin(q*9)*90*(1-q)}px,${lerp(-900,-262,E.out(q))+Math.sin(u*2)*3*q}px) rotate(${Math.sin(q*9+1)*30*(1-q)-6}deg)`});return{g,pw,p}}
const NOTE='畫面為功能示意，論文與譯文為虛構示範內容；AI 回答請對照原文確認。';
function endcard(t0,t1,line,o={}){const s=zTop(scene(o.id||'end',t0,t1+1,o.cls||'wine'),o.z||60);const c=o.cls==='cream'?'var(--ink)':'#FFF6EC';
 lockup(s,W/2,V?800:420,V?1.35:1.3,t0+(o.lag??.15),{c:o.cls==='cream'?'#9B2F35':CREAM});head(s,line,0,V?1180:735,V?84:80,t0+1.5,null,{w:W,align:'center',color:c,st:.04});
 sub(s,'Pip　陪你讀論文',0,V?1420:870,V?38:34,t0+2.0,null,{w:W,align:'center',color:o.cls==='cream'?'var(--accent)':'#F1D9B8',st:{letterSpacing:'.12em',fontWeight:700}});
 if(!o.nourl){const u=el(s,'abs en','readwithpip.pages.dev',V?{left:'190px',top:'1500px',width:'700px',textAlign:'center',fontSize:'56px',fontWeight:600,color:INK,background:'#F6D23E',borderRadius:'14px',padding:'18px 0'}:{left:'680px',top:'934px',width:'560px',textAlign:'center',fontSize:'44px',fontWeight:600,color:INK,background:'#F6D23E',borderRadius:'12px',padding:'10px 0'});A(u,t0+2.5,.6,{y:0,o:1},'back',{y:60,o:0})}
 sub(s,V?NOTE.replace('；','；<br>'):NOTE,0,V?1660:1030,24,t0+2.3,null,{w:W,align:'center',color:o.cls==='cream'?'#85776a':'#dcb3a6'});S(t0+1.5,'final',.8);return s}
// caption that lives in the vertical safe area
const cap=(s,txt,t0,t1,o={})=>head(s,txt,V?(o.x??80):(o.x??120),o.y??(V?220:350),o.size??(V?96:92),t0,t1,{align:o.align||'left',w:o.w,color:o.color,st:o.st??.03});
const capS=(s,txt,t0,t1,o={})=>sub(s,txt,V?(o.x??84):(o.x??126),o.y??(V?500:620),o.size??(V?42:34),t0,t1,o);
function device(p,img,o={}){const w=o.w||393,h=o.h||800,z=o.z||2;const d=el(p,'abs dev',null,{padding:(o.pad??11)*z+'px',borderRadius:(o.r??46)*z+'px'});const s=el(d,'',null,{position:'relative',overflow:'hidden',width:w*z+'px',height:h*z+'px',borderRadius:((o.r??46)-11)*z+'px',background:'#F4EEE2'});
 d.scr=s;d.z=z;d.imgs=[].concat(img).map(i=>{const m=document.createElement('img');m.src=`img/${i}.png`;Object.assign(m.style,{position:'absolute',left:0,top:0,width:w*z+'px',height:h*z+'px'});s.appendChild(m);return m});return d}
const PANEL='.panel{background:var(--chrome);border:1px solid var(--line);border-radius:6px;box-shadow:0 26px 60px rgba(60,35,20,.2)}.dh{padding:12px 18px!important}.db{padding:2px 20px 18px!important}#sumOut h4{margin:9px 0 1px!important}#sumOut li{margin:2px 0!important;line-height:1.62!important}#sumOut ul{margin:2px 0!important}';
const SRC='.srcpop{background:var(--chrome);border:1px solid var(--line);border-radius:8px;box-shadow:0 34px 80px rgba(60,35,20,.28)!important}.slg,.sacts{display:none!important}';
const POP='#pop{box-shadow:0 26px 60px rgba(60,35,20,.26)}';
const pos=(e,x,y)=>(e.style.left=x+'px',e.style.top=y+'px',e);
const box=(e)=>{const r=e.getBoundingClientRect(),s=document.getElementById('stage').getBoundingClientRect();return{x:r.x-s.x,y:r.y-s.y,w:r.width,h:r.height,cx:r.x-s.x+r.width/2,cy:r.y-s.y+r.height/2}};
const boxT=e=>{const g=document.createRange();g.selectNodeContents(e);return box(g)};
const LATE=[];const late=f=>LATE.push(f);
const bg=(s,c1,c2,c3)=>(s.style.background=`radial-gradient(${W*.75}px ${H*.8}px at 50% 42%,${c1},${c2} 55%,${c3})`,s);
const hue={mustard:['#FBDD5C','#F6D23E','#E3B921'],sky:['#93B4CF','#7DA0BE','#5F84A4'],leaf:['#7CC57D','#5DB35E','#448F47']};
function circle(s,at,t,o={}){const r=svg(s,130,110,doodle('M62 12 C24 8 8 38 16 66 C26 100 88 104 108 74 C126 44 104 12 54 14',o.c||'#9B2F35',o.w||5),{zIndex:o.z||6});late(()=>{seek(at.t);const b=at.text?boxT(at.e):box(at.e);const kx=(b.w+(o.pad??34))/96,ky=(b.h+(o.pady??22))/84;r.style.left=b.cx-62+'px';r.style.top=b.cy-55+'px';r.style.scale=`${kx} ${ky}`;r.style.transformOrigin='62px 55px';r.querySelector('path').setAttribute('stroke-width',(o.w||6)/Math.max(kx,ky)**.6);draw(r.querySelector('path'),t,.4)});S(t,'brush',.6);return r}
