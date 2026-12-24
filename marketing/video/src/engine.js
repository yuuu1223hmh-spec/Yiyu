// Tiny deterministic timeline: everything is a pure function of t.
const T=[],FN=[],SC=[];window.SFX=[];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,p)=>a+(b-a)*p;
const E={lin:x=>x,out:x=>1-Math.pow(1-x,3),out5:x=>1-Math.pow(1-x,5),in:x=>x*x*x,io:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,
 io5:x=>x<.5?16*x**5:1-Math.pow(-2*x+2,5)/2,back:x=>1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2),
 spring:x=>x>=1?1:1-Math.exp(-6.5*x)*Math.cos(10*x),sine:x=>.5-.5*Math.cos(Math.PI*x)};
const DEF={x:0,y:0,z:0,s:1,sx:1,sy:1,rx:0,ry:0,r:0,o:1,b:0};
const EL=new Map();
function A(el,t0,d,to,ease='out',from){ if(Array.isArray(el)){el.forEach(e=>A(e,t0,d,to,ease,from));return} if(!EL.has(el))EL.set(el,{});const m=EL.get(el);
 for(const k in to){(m[k]=m[k]||[]).push({t0,d,to:to[k],from:from&&k in from?from[k]:null,e:E[ease]||ease})}}
const from=(el,t0,d,f,ease='out5')=>{const to={};for(const k in f)to[k]=DEF[k];A(el,t0,d,to,ease,f)};
function F(t0,t1,fn){FN.push({t0,t1,fn})}
function scene(id,t0,t1,cls=''){const d=document.createElement('div');d.className='scene '+cls;d.id=id;document.getElementById('stage').appendChild(d);SC.push({d,t0,t1});return d}
function S(t,n,g=1,p=0){SFX.push([+t.toFixed(4),n,g,p])}
function ready(){for(const m of EL.values())for(const k in m)m[k].sort((a,b)=>a.t0-b.t0)}
function val(tr,k,t){let v=tr[0].from!=null?tr[0].from:DEF[k];for(const q of tr){if(t<q.t0)break;const f=q.from!=null?q.from:v;const p=q.d?clamp((t-q.t0)/q.d):1;v=lerp(f,q.to,q.e(p))}return v}
window.seek=t=>{for(const s of SC){const on=t>=s.t0-1e-6&&t<s.t1;s.on=on;s.d.style.display=on?'':'none'}
 for(const [el,m] of EL){ if(el._s&&!el._s.on)continue;const v={};for(const k in DEF)v[k]=m[k]?val(m[k],k,t):(el._b&&k in el._b?el._b[k]:DEF[k]);
  const pre=el._pre||'';el.style.transform=`${pre}translate3d(${v.x}px,${v.y}px,${v.z}px)`+(v.rx?` rotateX(${v.rx}deg)`:'')+(v.ry?` rotateY(${v.ry}deg)`:'')+(v.r?` rotate(${v.r}deg)`:'')+(v.s*v.sx!==1||v.s*v.sy!==1?` scale(${v.s*v.sx},${v.s*v.sy})`:'');
  if(m.o)el.style.opacity=clamp(v.o);if(m.b)el.style.filter=v.b>.05?`blur(${v.b}px)`:'';}
 for(const f of FN){const p=clamp((t-f.t0)/(f.t1-f.t0));if(f.last===p&&p!==p)continue;if((p===0&&f.last===0)||(p===1&&f.last===1))continue;f.last=p;f.fn(p,t)}
};
// DOM helpers
function el(p,cls,html,st){const d=document.createElement('div');d.className=cls||'';if(html!=null)d.innerHTML=html;if(st)Object.assign(d.style,st);p.appendChild(d);let q=p;while(q&&!q.classList?.contains('scene'))q=q.parentNode;return d}
function link(){for(const [e] of EL){let q=e;while(q){if(q.classList&&q.classList.contains('scene')){e._s=SC.find(s=>s.d===q);break}q=q.parentNode||q.host}if(e._s&&e._s.d===e)e._s=null}}
const appSheet=()=>APPCSS.replace(/@media \(prefers-color-scheme: dark\)[\s\S]*?color-scheme:dark\}\}/,'').replace(/position:fixed/g,'position:absolute');
// one of the app's real components, rendered with the app's own stylesheet
function comp(p,html,w,zoom,extra=''){const h=document.createElement('div');h.className='abs';p.appendChild(h);const r=h.attachShadow({mode:'open'});
 r.innerHTML=`<style>${appSheet()}</style><style>*{animation:none!important;transition:none!important;box-sizing:border-box}.c{position:relative;width:${w}px;zoom:${zoom};font-family:var(--f-ui);font-size:15px;color:var(--ink)}#pop{position:relative!important;top:0!important;right:0!important;bottom:auto!important;width:100%!important;max-height:none!important;overflow:visible}#srcPop,.dlgc{position:relative!important;left:0!important;top:0!important;transform:none!important;margin:0!important;max-height:none!important;width:100%!important;max-width:none!important}${extra}</style><svg width=0 height=0 style="position:absolute">${PIPSYM}</svg><div class="c">${html}</div>`;
 h.$=s=>r.querySelector(s);h.$$=s=>[...r.querySelectorAll(s)];return h}
function chars(node){const out=[];const w=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);const L=[];while(w.nextNode())L.push(w.currentNode);
 for(const n of L){if(!n.data.trim())continue;const f=document.createDocumentFragment();for(const c of n.data){const s=document.createElement('span');s.textContent=c;f.appendChild(s);out.push(s)}n.replaceWith(f)}return out}
function type(cs,t0,dur,o={}){const n=cs.length;F(t0,t0+dur,p=>{const k=p>=1?n:Math.floor(p*n);cs.forEach((c,i)=>c.style.visibility=i<k?'visible':'hidden')});cs.forEach(c=>c.style.visibility='hidden');
 const step=o.step||Math.max(1,Math.round(.055/(dur/n)));if(o.sfx!==false)for(let i=0;i<n;i+=step)S(t0+(i+1)/n*dur,(cs[i].textContent===' ')?'space':'key',(o.g||.5)*(.8+.4*((i*7919%13)/13)),((i*31%9)/9-.5)*.5)}
// headline: each glyph rises out of a mask
function head(p,txt,x,y,size,t0,t1,o={}){const d=el(p,'abs head',null,{left:x+'px',top:y+'px',fontSize:size+'px',color:o.color||'var(--ink)',textAlign:o.align||'left',fontFamily:o.font||'',width:o.w?o.w+'px':'auto'});
 let i=0;for(const ln of txt.split('\n')){const l=el(d,'hl');for(const c of ln){const m=document.createElement('span');m.className='m';const s=document.createElement('span');s.className='g';s.textContent=c===' '?'\u00a0':c;m.appendChild(s);l.appendChild(m);
  const k=t0+i*(o.st||.035);A(s,k,.7,{y:0,o:1,r:0},'out5',{y:size*.95,o:0,r:6});if(t1)A(s,t1-.35+i*.008,.3,{y:-size*.6,o:0},'in');i++}}
 return d}
function sub(p,txt,x,y,size,t0,t1,o={}){const d=el(p,'abs sub',txt,{left:x+'px',top:y+'px',fontSize:size+'px',color:o.color||'var(--muted)',textAlign:o.align||'left',width:o.w?o.w+'px':'auto',...(o.st||{})});
 A(d,t0,.7,{y:0,o:1,b:0},'out5',{y:22,o:0,b:8});if(t1)A(d,t1-.3,.28,{o:0,y:-14},'in');return d}
let pipN=0;
function pip(p,size,o={}){const d=el(p,'abs',null,{width:size+'px',height:size*1.2+'px'});const K='#1E1A17';
 d.innerHTML=`<svg viewBox="0 0 200 240" width="100%" height="100%" style="overflow:visible"><g stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" filter="url(#boil)">
 <g class="feet"><ellipse cx="82" cy="214" rx="13" ry="7" fill="#FBF0D6"/><ellipse cx="118" cy="214" rx="13" ry="7" fill="#FBF0D6"/></g>
 <g class="body"><path d="M100 32 C120 54 158 94 160 138 C162 184 134 206 98 207 C62 208 38 182 40 138 C42 96 78 56 100 32 Z" fill="#FBF0D6"/><path class="mouth" d="M94 131 L106 131" fill="none" stroke-width="4"/>
 <g class="eyes"><circle cx="80" cy="114" r="4.5" fill="${K}" stroke="none"/><circle cx="121" cy="116" r="4.5" fill="${K}" stroke="none"/></g>
 <g class="star" style="transform-origin:102px 24px"><path transform="translate(102 24) rotate(12) scale(1.5)" d="M0 -14 L4 -4.5 L14 -4 L6.5 2.5 L9 12.5 L0 7 L-9 12.5 L-6.5 2.5 L-14 -4 L-4 -4.5 Z" fill="#F6D23E" stroke-width="3.3"/></g></g>
 ${o.nobook?'<path d="M48 152 Q40 166 46 178 M152 152 Q160 166 154 178" fill="none"/>':`<g class="book"><path d="M48 152 Q55 164 68 165 M152 152 Q146 164 132 165" fill="none"/><path d="M58 162 Q80 155 100 167 Q121 155 143 163 L142 195 Q121 188 100 199 Q79 188 58 195 Z" fill="${o.book||'#7DA0BE'}"/><path d="M100 167 L100 199" fill="none" stroke-width="3.5"/><path d="M68 173 Q80 169 90 175 M68 183 Q80 179 90 185 M110 175 Q122 169 132 173 M110 185 Q122 179 132 183" fill="none" stroke-width="3"/></g>`}</g></svg>`;
 const eyes=d.querySelector('.eyes');eyes.style.transformOrigin='100px 115px';const ph=(pipN++)*1.3;const look=o.look||[];
 F(0,1e6,(_,t)=>{const u=(t+ph)%2.9;const bl=u<.14?Math.abs(u-.07)/.07:1;let lx=0,ly=0;for(const [tt,x,y] of look)if(t>=tt){const q=E.out(clamp((t-tt)/.25));lx=lerp(lx,x,q);ly=lerp(ly,y,q)}eyes.setAttribute('style',`transform-origin:100px 115px;transform:translate(${lx}px,${ly}px) scaleY(${Math.max(.1,bl)})`);d.querySelector('.star').style.transform=`rotate(${Math.sin(t*2.6+ph)*7}deg)`;
  const br=1+.012*Math.sin(t*3+ph);d.firstChild.style.transformOrigin='50% 90%';d.firstChild.style.transform=`scale(${2-br},${br})`});return d}
function tap(p,x,y,t){const r=el(p,'abs tapr',null,{left:x-60+'px',top:y-60+'px'}),d=el(p,'abs tapd',null,{left:x-34+'px',top:y-34+'px'});
 A(d,t-.55,.45,{o:.9,s:1,y:0,x:0},'out',{o:0,s:1.5,x:60,y:70});A(d,t-.06,.08,{s:.78},'out');A(d,t+.04,.3,{s:1},'back');A(d,t+.35,.3,{o:0},'out');
 A(r,t,.6,{s:1.5,o:0},'out',{s:.35,o:0});A(r,t,.02,{o:.9},'lin');A(r,t+.03,.57,{o:0},'out');S(t,'tap',.8)}
function draw(path,t0,d,ease='io'){const L=path.getTotalLength()+2;path.style.strokeDasharray=L;path.style.strokeDashoffset=L;F(t0,t0+d,p=>{path.style.strokeDashoffset=L*(1-E[ease](p));path.style.visibility=p>0?'visible':'hidden'});path.style.visibility='hidden'}
function svg(p,w,h,html,st={}){const d=el(p,'abs',`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible">${html}</svg>`,st);return d}
