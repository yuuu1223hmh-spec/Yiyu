const BAR=2.4,B=.6,DUR=79.2,INK='#1E1A17';
const zTop=(s,z)=>s.style.zIndex=z;
function flip(s,t,d=.95){const sh=el(s,'shade');A(s,t,d,{ry:-94},'io',{ry:0});A(sh,t,d*.8,{o:1},'io',{o:0});S(t+.02,'page',1)}
function whip(a,b,t,d=.62,dir=1){A(a,t,d,{x:-1920*dir},'io5',{x:0});A(b,t,d,{x:0},'io5',{x:1920*dir});for(const s of[a,b]){A(s,t,d/2,{b:16},'in',{b:0});A(s,t+d/2,d/2,{b:0},'out')}S(t,'whoosh',.8,.3*dir)}
function iris(s,t,x,y,d=.8){F(t,t+d,p=>{s.style.clipPath=p>=1?'':`circle(${E.io(p)*2300}px at ${x}px ${y}px)`});S(t,'whooshup',.75)}
const doodle=(d,c=INK,w=7,f='none')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" filter="url(#boil)"/>`;
const PARAS=["Early integration scholarship assumed a permissive consensus in which citizens deferred to elite bargaining over the direction of the European project. More recent work instead describes a constraining dissensus that limits what national governments can agree to in Brussels, as referendums and populist parties have made European questions electorally salient.","Yet the literature has paid less attention to why citizens trust some institutions of multilevel governance more than others. Economic explanations predict that trust should rise and fall with growth and unemployment. Institutional explanations, by contrast, emphasize how visible and comprehensible an institution appears to ordinary voters.","This article argues that perceived distance is a central and underestimated source of distrust. When decision-making procedures appear remote and opaque, citizens are less willing to grant authority to the bodies that use them, regardless of the policies those bodies produce.","We draw on pooled Eurobarometer waves covering all twenty-seven member states between 2010 and 2024. Our dependent variable measures whether respondents tend to trust the European Commission.","Respondents who report greater familiarity with EU decision-making procedures are significantly more likely to express trust in the Commission, even after controlling for economic evaluations.","These results have implications for debates about the democratic deficit. If distance, rather than policy outcomes, drives distrust, then reforms that increase transparency and visibility may do more to restore legitimacy than changes to the substance of EU policy."];

/* ── 1 Hook: typing, then the wall ─────────────────────────────── 0–7.2 */
{const s=scene('s1',0,8.3,'cream');zTop(s,30);
 const w=el(s,'abs',null,{left:'0',top:'0',width:'1920px',height:'1080px',transformStyle:'preserve-3d'});
 A(w,0,3.3,{x:-90},'sine',{x:40});
 const ln=el(w,'abs en',null,{left:'190px',top:'388px',width:'1700px',fontSize:'104px',lineHeight:'1.36',letterSpacing:'-.01em'});
 ln.innerHTML='<span class="a">Early integration scholarship assumed a </span><span class="k" style="position:relative">permissive consensus</span>';
 const cs=chars(ln);const caret=el(w,'abs',null,{width:'5px',height:'104px',background:'var(--accent)',left:'0',top:'0'});
 type(cs,.35,2.75,{step:1,g:.62});
 F(0,3.4,(p,t)=>{if(!cs[0].offsetParent)return;let i=clamp(Math.floor((t-.35)/2.75*cs.length),0,cs.length)-1;const c=cs[Math.max(0,i)];caret.style.left=190+c.offsetLeft+(i>=0?c.offsetWidth:0)+4+'px';caret.style.top=388+(c.offsetParent===ln?c.offsetTop:c.offsetTop+c.offsetParent.offsetTop)+14+'px';if(c.offsetParent!==ln)caret.style.left=190+c.offsetParent.offsetLeft+c.offsetLeft+(i>=0?c.offsetWidth:0)+4+'px';caret.style.opacity=(i<0||i>=cs.length-1)?(Math.floor(t*3.4)%2?0:1):1});
 A(w,3.42,.62,{s:.16,o:0,b:5},'io5');
 // wall of text
 const wall=el(s,'abs en',null,{left:'-420px',top:'-560px',width:'2760px',height:'2200px',columnCount:6,columnGap:'46px',fontSize:'23px',lineHeight:'1.5',textAlign:'justify',color:'#4a423a'});
 let h='';for(let i=0;i<54;i++)h+=`<p style="margin:0 0 .7em;text-indent:1.4em">${PARAS[(i*5+((i/6)|0))%6]}</p>`;wall.innerHTML=h;
 A(wall,3.42,.75,{s:1,o:.9},'out5',{s:4.6,o:0});A(wall,3.6,4.6,{r:-7,y:-90},'sine',{r:-3.5,y:20});S(3.42,'whooshdown',.9);S(3.95,'boom',.7);
 const veil=el(s,'abs',null,{width:'1920px',height:'1080px',background:'radial-gradient(1000px 420px at 50% 50%,rgba(251,247,239,.98) 35%,rgba(251,247,239,.55) 75%,rgba(244,238,226,.15))'});
 A(veil,4.1,.5,{o:1},'out',{o:0});A(wall,4.1,.6,{b:3},'out');
 head(s,'三十頁英文論文。',0,430,118,4.2,5.72,{w:1920,align:'center'});
 head(s,'讀到第二行，就停住了。',0,430,118,5.75,null,{w:1920,align:'center',st:.03});
 A(wall,5.7,.4,{b:7,o:.6},'out');
 flip(s,7.0,.95);
}
/* ── 2 Reveal ─────────────────────────────────────────────────── 7.2–12 */
const Pp='M0 150 L0 0 C34 -10 92 -4 90 44 C88 92 34 92 4 84';
function lockup(s,t,cx,cy,k){const g=el(s,'abs',null,{left:cx+'px',top:cy+'px',width:'0',height:'0'});const inn=el(g,'abs',null,{width:'0',height:'0',transform:`scale(${k})`});
 const l=svg(inn,120,170,`<path d="${Pp}" fill="none" stroke="#FBF0D6" stroke-width="29" stroke-linecap="round" stroke-linejoin="round" filter="url(#boil)"/>`,{left:'-292px',top:'-110px',rotate:'-17deg'});
 const r=svg(inn,120,170,`<path d="${Pp}" fill="none" stroke="#FBF0D6" stroke-width="29" stroke-linecap="round" stroke-linejoin="round" filter="url(#boil)"/>`,{left:'176px',top:'-122px',rotate:'16deg'});
 const pw=el(inn,'abs',null,{left:'-125px',top:'-190px'});const p=pip(pw,250,{look:[[t+.9,5,0],[t+1.5,-5,0],[t+2.1,0,0]]});pw._pw=p;
 return{g,inn,l,r,pw,p}}
// Pip's floating leaf (scene 2 has its own falling one)
function addLeaf(d,size,dy=-76){const k=size/250,lf=svg(d,80,50,`<g filter="url(#boil)"><path d="M6 30 C14 6 50 2 74 14 C62 40 26 48 6 30 Z" fill="#5DB35E" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g>`,{transformOrigin:'0 0'});F(0,1e6,(_,t)=>{lf.style.transform=`translate(${(89+Math.sin(t*1.7)*7)*k}px,${(dy+Math.sin(t*2.3)*7)*k}px) rotate(${-6+Math.sin(t*1.9)*7}deg) scale(${k})`});return d}
{const s=scene('s2',6.95,12.9,'wine');zTop(s,20);
 const L=lockup(s,7.2,960,470,1.45);
 A(L.pw,7.45,.34,{y:0},'in',{y:-900});A(L.pw,7.79,.09,{sy:.78,sx:1.18},'out');A(L.pw,7.88,.75,{sy:1,sx:1},'spring');L.pw.style.transformOrigin='125px 270px';
 S(7.79,'land',1);S(7.86,'pop',.6);
 L.l.querySelector('path')&&draw(L.l.querySelector('path'),8.35,.42);draw(L.r.querySelector('path'),8.65,.42);S(8.35,'brush',.7,-.4);S(8.65,'brush',.7,.4);
 // falling leaf
 const lf=svg(s,80,50,`<g filter="url(#boil)"><path d="M6 30 C14 6 50 2 74 14 C62 40 26 48 6 30 Z" fill="#5DB35E" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`);
 F(7.2,12.9,(p,t)=>{const u=clamp((t-8.6)/2.0);const x=930+Math.sin(u*9)*120*(1-u),y=lerp(-90,116,E.out(u));lf.style.transform=`translate(${x}px,${y+Math.sin(t*2)*4*u}px) rotate(${Math.sin(u*9+1)*30*(1-u)-6}deg)`});
 // radiating doodle strokes at landing
 let ray='';for(let i=0;i<12;i++){const a=i/12*6.283;ray+=doodle(`M${500+Math.cos(a)*285} ${500+Math.sin(a)*285} L${500+Math.cos(a)*345} ${500+Math.sin(a)*345}`,'#F6D23E',9)}
 const ry=svg(s,1000,1000,ray,{left:'460px',top:'5px'});A(ry,7.79,.7,{s:1.25},'out',{s:.55,o:0});A(ry,7.79,.01,{o:1},'lin');A(ry,8.1,.45,{o:0},'out');
 head(s,'陪你讀完英文文獻。',0,800,84,9.35,null,{w:1920,align:'center',color:'#FFF6EC',st:.045});
 A(L.g,11.3,1.2,{y:-40},'in');
 A(s,12,.01,{},'lin');
}
/* the browser window Pip runs in */
const WW=1240,WH=760,WB=56;
function web(p,img,dark,st){const w=el(p,'abs web'+(dark?' dk':''),`<div class="wbar"><i></i><i></i><i></i><span>readwithpip.pages.dev</span></div>`,st);const c=el(w,'wscr',`<img src="img/${img}">`);return[w,c]}
/* ── 3+4 browser → word → paragraph ─────────────────────────────── 12–26.4 */
{const s=scene('s3',11.85,27.1,'cream');zTop(s,25);iris(s,11.85,960,560,.85);
 const K=3.095,fx=242.2,fy=441.6; // focus point in app css px
 const cam=el(s,'abs',null,{left:'960px',top:'540px',width:'0',height:'0',transformStyle:'preserve-3d'});cam._pre='perspective(2600px) ';
 const [pad,scr]=web(cam,'web_read.png',0,{left:-WW/2+'px',top:-WH/2-WB+'px'});
 const px=(x,y)=>[x-WW/2,y-WH/2]; // css px rel. to screen centre
 const [cx,cy]=px(fx,fy);
 A(cam,11.95,1.5,{y:98,rx:0,ry:0,s:.96},'out5',{y:760,rx:34,ry:-16,s:.86});
 A(cam,13.5,.9,{ry:4,s:.975},'sine');
 const tx=600-960-cx*K,ty=395-540-cy*K;
 A(cam,14.4,1.25,{s:K,x:tx,y:ty,ry:0},'io5');S(14.55,'whoosh',.9);
 A(cam,15.8,3.4,{x:tx-16,s:K*1.015},'sine');
 A(cam,19.2,1.1,{x:tx-10,y:ty+40,s:K},'io');A(cam,20.4,6,{y:ty+22,s:K*1.02},'sine');
 head(s,'打開 PDF，直接讀。',0,52,68,12.75,14.35,{w:1920,align:'center'});
 // highlights inside the page
 const wm=el(scr,'abs',null,{left:'92.5px',top:'400.2px',width:'53.5px',height:'17.4px',background:'rgba(246,210,62,.42)',boxShadow:'inset 0 -2.5px 0 var(--accent)',transformOrigin:'0 50%',mixBlendMode:'multiply'});
 A(wm,16.0,.28,{sx:1},'out',{sx:0});A(wm,19.3,.25,{o:0},'out');
 [[108.7,384.3,282],[93.3,401,297.4],[93.3,417.8,297.4],[93.3,434.5,297.4],[93.3,451.2,297.4],[93.3,468,297.4],[93.3,484.7,198.8]].map(q=>[...q,12.9]).forEach((r,i)=>{const h=el(scr,'abs',null,{left:r[0]-1+'px',top:r[1]-1.6+'px',width:r[2]+2+'px',height:r[3]+3.6+'px',background:'rgba(246,210,62,.40)',transformOrigin:'0 50%',mixBlendMode:'multiply'});A(h,19.85+i*.075,.32,{sx:1},'io',{sx:0})});
 S(19.85,'marker',.8,-.3);
 const fog=el(s,'abs',null,{top:'0',left:'0',width:'1920px',height:'1080px',background:'linear-gradient(180deg,rgba(251,247,239,0) 56%,rgba(251,247,239,.97) 74%,#FBF7EF)'});A(fog,14.7,.8,{o:1},'out',{o:0});
 const fogr=el(s,'abs',null,{left:'0',top:'0',width:'1920px',height:'1080px',background:'linear-gradient(90deg,rgba(251,247,239,0) 55%,rgba(251,247,239,.9) 72%)'});A(fogr,14.9,.7,{o:1},'out',{o:0});
 // word card
 tap(s,226,304,15.95);
 const wc=comp(s,DOM.wordhere,400,1.72,'#pop{box-shadow:0 26px 60px rgba(60,35,20,.26)}');wc.style.left='1130px';wc.style.top='150px';wc.style.transformOrigin='-120% 30%';
 A(wc,16.1,.62,{s:1,o:1,r:0},'back',{s:.35,o:0,r:-4});S(16.12,'pop',.9,.3);
 const here=wc.$('.here');here.style.overflow='hidden';A(here,17.55,.5,{o:1,x:0},'out5',{o:0,x:-26});S(17.55,'chime',.55,.3);
 wc.$$('.senses li').forEach((l,i)=>{A(l,16.45+i*.13,.45,{o:1,y:0},'out5',{o:0,y:14})});
 A(wc,19.2,.35,{o:0,y:-60,s:.96},'in');
 head(s,'點一個字，就查好。',120,800,92,16.5,19.15);
 sub(s,'內建三萬字離線字典，還會告訴你它在這句裡的意思。',126,942,34,16.95,19.15);
 // paragraph card
 const pc=comp(s,DOM.para,400,1.72,'#pop{box-shadow:0 26px 60px rgba(60,35,20,.26)}');pc.style.left='1130px';pc.style.top='104px';
 tap(s,880,598,19.75);
 A(pc,20.2,.6,{o:1,x:0,r:0},'out5',{o:0,x:190,r:2});S(20.2,'swish',.7,.4);
 const zc=chars(pc.$('.zh'));type(zc,20.65,2.7,{step:4,g:.42});
 pc.$$('.act').forEach((b,i)=>{A(b,23.45+i*.06,.4,{o:1,y:0},'back',{o:0,y:16})});S(23.45,'tick',.5,.3);
 head(s,'點一段，整段翻好。',120,800,92,20.7,26.2);
 sub(s,'譯文放在旁邊，原本的版面完全不動。',126,942,34,21.2,26.2);
}
/* ── 5 Full bilingual ───────────────────────────────────────── 26.4–31.2 */
{const s=scene('s5',26.4,32.0,'cream');zTop(s,24);whip(document.getElementById('s3'),s,26.42,.66);
 const TR=["早期的整合研究假定存在一種寬容共識（permissive consensus），即公民對歐洲計畫的走向，順從菁英之間的協商。較近期的研究則以約束性異議（constraining dissensus）來描述，各國政府在布魯塞爾所能達成的協議因此受限。","然而，既有文獻較少關注：為何公民對多層次治理中某些機構的信任高於其他機構。經濟解釋預測，信任應隨成長與失業而起落；制度解釋則強調，機構在一般選民眼中有多可見、多容易理解。","本文主張，感知距離是不信任的核心來源，卻長期受到低估。當決策程序顯得遙遠而不透明，公民便較不願意將權力授予採用這些程序的機構，無論這些機構產出什麼政策。","我們使用 2010 至 2024 年間涵蓋全部二十七個會員國的歐洲民意調查合併資料。依變項衡量受訪者是否傾向信任歐盟執委會。","自述較熟悉歐盟決策程序的受訪者，明顯更可能表達對執委會的信任，即使控制了經濟評價亦然。","這些結果對民主赤字的辯論具有意涵。如果不信任來自距離，而不是政策成果，那麼提高透明度與能見度，或許比改變政策內容更能恢復正當性。"];
 const wrap=el(s,'abs',null,{left:'655px',top:'0px',width:'1160px',height:'1400px'});wrap._pre='perspective(2200px) ';
 A(wrap,26.5,1.3,{rx:14,ry:-15,r:2.5,x:0,z:0},'out5',{rx:30,ry:-34,r:7,x:300,z:-300});A(wrap,27.8,3.6,{ry:-10,rx:10,z:60},'sine');
 const rows=PARAS.map((p,i)=>`<div class="drow"><div class="ap">${p}</div><div class="dz zh">${TR[i]}</div></div>`).join('');
 const c=comp(wrap,`<div id="article" class="dual">${rows}</div>`,1180,.98,'#article{max-width:none;margin:0;padding:44px 52px;box-shadow:0 50px 110px rgba(60,35,20,.28)}');
 A(c,27.0,4.2,{y:-330},'sine',{y:150});
 c.$$('.dz').forEach((d,i)=>{A(d,27.15+i*.4,.55,{o:1,x:0,b:0},'out5',{o:0,x:-44,b:8});S(27.15+i*.4,'swish',.32,.2)});
 const fade=el(s,'abs',null,{width:'1920px',height:'1080px',background:'linear-gradient(90deg,#F6F0E4 32%,rgba(246,240,228,0) 48%)'});
 head(s,'整篇翻完，\n左右對照。',120,330,96,27.0,null);
 const bar=el(s,'abs',null,{left:'124px',top:'640px',width:'470px',height:'14px',borderRadius:'7px',border:'1.5px solid var(--line)',background:'var(--soft)',overflow:'hidden'});const fi=el(bar,'',null,{height:'100%',background:'var(--accent)',width:'0'});
 const n=el(s,'abs',null,{left:'124px',top:'672px',fontSize:'30px',color:'var(--muted)',fontVariantNumeric:'tabular-nums'});
 F(27.3,29.8,p=>{const q=E.sine(p);fi.style.width=q*100+'%';n.textContent=p>=1?'全部翻完了':`已翻 ${Math.round(q*16)} / 16 段`});A(bar,27.1,.5,{o:1},'out',{o:0});A(n,27.1,.5,{o:1},'out',{o:0});S(29.8,'chime',.6,-.3);
}
/* ── 6 Chapter: 深度解析 ──────────────────────────────────────── 31.2–33.6 */
{const s=scene('s6',30.95,34.2,'wine');zTop(s,26);iris(s,30.95,1300,560,.75);
 head(s,'深度解析',0,440,190,31.35,null,{w:1920,align:'center',color:'#FFF6EC',st:.09});S(31.2,'boom',.9);
 const k=sub(s,'摘要　．　提問　．　心智圖',0,716,40,31.95,null,{w:1920,align:'center',color:'#F1D9B8',st:{letterSpacing:'.18em'}});
 const pw=el(s,'abs',null,{left:'870px',top:'196px'});addLeaf(pip(pw,180,{look:[[32.2,-5,3],[32.7,5,3],[33.2,0,0]]}),180);A(pw,31.5,.7,{y:0,s:1,o:1},'back',{y:80,s:.6,o:0});S(31.55,'pop',.6);
 flip(s,33.28,.85);
}
/* ── 7 Summary with sources ───────────────────────────────────── 33.6–43.2 */
{const s=scene('s7',33.2,44.0,'cream');zTop(s,22);
 const cam=el(s,'abs',null,{width:'1920px',height:'1080px'});A(cam,33.6,4.6,{s:1.02},'sine',{s:1});
 const sum=DOM.sum.replace(/<button class="srcfn warn"(.*?)>⚠11</,'<button class="srcfn"$1>11<');
 const p=comp(cam,`<div class="panel"><div class="dh"><b>全文摘要</b><button class="x">✕</button></div><div class="db"><div id="paneSum"><div id="sumOut">${sum}</div></div></div></div>`,440,1.62,'.panel{background:var(--chrome);border:1px solid var(--line);border-radius:6px;box-shadow:0 26px 60px rgba(60,35,20,.2)}.dh{padding:12px 18px!important}.db{padding:2px 20px 18px!important}#sumOut h4{margin:9px 0 1px!important}#sumOut li{margin:2px 0!important;line-height:1.62!important}#sumOut ul{margin:2px 0!important}');
 p.style.left='980px';p.style.top='46px';A(p,33.75,.8,{y:0,o:1},'out5',{y:140,o:0});
 let k=0;p.$$('#sumOut h4,#sumOut li').forEach(e=>{A(e,34.15+k*.17,.5,{o:1,x:0},'out5',{o:0,x:34});if(e.tagName==='LI')S(34.15+k*.17,'tick',.4,.35);k++});
 head(s,'先看懂骨架。',120,330,100,34.2,38.1);sub(s,'研究問題、方法、發現、限制，\n一次整理好。'.replace('\n','<br>'),126,490,38,34.7,38.1);
 // jump into the footnote
 A(p,38.3,.95,{x:-868,y:0,s:.97},'io5');S(38.35,'whoosh',.6,-.3);
 const fn=p.$('.srcfn');A(fn,39.0,.35,{s:1.5},'back');
 const ring=svg(s,130,110,doodle('M62 12 C24 8 8 38 16 66 C26 100 88 104 108 74 C126 44 104 12 54 14','#9B2F35',5),{zIndex:5});window._ring=ring;
 const src=comp(s,DOM.src,560,1.5,'.srcpop{background:var(--chrome);border:1px solid var(--line);border-radius:8px;box-shadow:0 34px 80px rgba(60,35,20,.28)!important}.slg,.sacts{display:none!important}.sctx:nth-of-type(n+5){display:none}');
 src.style.left='960px';src.style.top='262px';A(src,39.75,.7,{o:1,x:0,s:1},'back',{o:0,x:180,s:.92});S(39.6,'tap',.8);S(39.78,'swish',.8,.4);
 const thread=svg(s,1920,1080,`<path d="" fill="none" stroke="#9B2F35" stroke-width="5" stroke-linecap="round" filter="url(#boil)"/>`,{zIndex:4});
 window._late7=()=>{ // place ring + thread from real layout
  seek(39.6);const rg=document.createRange();rg.selectNodeContents(fn);const r=rg.getBoundingClientRect(),st=document.getElementById('stage').getBoundingClientRect();const x=r.x-st.x+r.width/2,y=r.y-st.y+r.height/2;ring.style.scale='.74';ring.style.left=x-62+'px';ring.style.top=y-55+'px';draw(ring.querySelector('path'),39.1,.45);S(39.1,'brush',.55,-.3);
  seek(41);const c=src.$('.scur').getBoundingClientRect();const ex=c.x-st.x-6,ey=c.y-st.y+c.height/2;const pa=thread.querySelector('path');pa.setAttribute('d',`M${x+50} ${y-4} C${ex-40} ${y-6} ${ex-150} ${ey} ${ex} ${ey}`);draw(pa,39.85,.6)};
 const cur=src.$('.scur');A(cur,40.35,.5,{o:1,x:0},'out5',{o:.15,x:20});
 src.$$('.qr').forEach((q,i)=>{A(q,41.1+i*.42,.45,{o:1,x:0},'back',{o:0,x:-24});S(41.1+i*.42,'chime',.5+i*.1,.4)});
 head(s,'每個重點，都有出處。',960,88,78,39.9,null);
 sub(s,'數字和條件，還會自動和原文核對。',964,200,34,41.0,null);
}
/* ── 8 Ask Pip ──────────────────────────────────────────────── 43.2–50.4 */
{const s=scene('s8',43.0,51.2,'chrome');zTop(s,23);whip(document.getElementById('s7'),s,43.02,.64);
 s.style.background='radial-gradient(1500px 1000px at 40% 40%,#FBF7EF,#F1E8D8)';
 const pw=el(s,'abs',null,{left:'190px',top:'250px'});const pp=addLeaf(pip(pw,310,{look:[[43.9,7,5],[46.1,7,-4],[48.6,0,0]]}),310);A(pw,43.4,.8,{x:0,r:0},'spring',{x:-420,r:-14});A(pw,46.15,.16,{y:-36,sy:1.05},'out');A(pw,46.31,.5,{y:0,sy:1},'spring');
 head(s,'讀不懂，就問 Pip。',120,730,84,43.75,null);sub(s,'只根據你手上這份文件回答，附上原文段落。',126,864,33,44.3,null);
 const box=el(s,'abs',null,{left:'880px',top:'420px',width:'910px',height:'132px',border:'2px solid var(--line)',borderRadius:'22px',background:'#fff',boxShadow:'0 30px 70px rgba(60,35,20,.18)',padding:'0 34px',display:'flex',alignItems:'center',fontSize:'38px'});
 const q=el(box,'','為什麼制度品質低的國家，關聯最強？');const go=el(box,'','送出',{marginLeft:'auto',background:'var(--accent)',color:'var(--accent-ink)',fontWeight:700,fontSize:'29px',padding:'13px 26px',borderRadius:'5px'});
 A(box,43.6,.7,{y:0,o:1},'out5',{y:90,o:0});const qc=chars(q);type(qc,44.15,1.55,{step:1,g:.7});
 tap(s,1712,492,46.0);A(go,45.98,.08,{s:.9},'out');A(go,46.08,.25,{s:1},'back');
 A(box,46.15,.24,{y:-110,o:0},'io');
 const ask=comp(s,DOM.ask,480,2.0,'.c{display:flex;flex-direction:column;gap:14px}.msg{max-width:100%!important;box-shadow:0 18px 44px rgba(60,35,20,.12)}.msg.u{align-self:flex-end}');ask.style.left='850px';ask.style.top='215px';
 const u=ask.$('.msg.u'),a=ask.$('.msg.a');A(u,46.2,.6,{o:1,y:0,s:1},'back',{o:0,y:200,s:.9});S(46.2,'send',.8,.3);
 A(a,46.75,.5,{o:1,y:0},'out5',{o:0,y:40});const fns=[...a.querySelectorAll('.srcfn')];const ac=chars(a).filter(c=>!c.parentNode.classList.contains('srcfn'));type(ac,47.05,1.9,{step:5,g:.32});
 fns.forEach((f,i)=>{A(f,48.95+i*.22,.45,{s:1,o:1},'back',{s:3,o:0});S(48.95+i*.22,'chime',.5+.1*i,.4)});
}
/* ── 9 Mind map ─────────────────────────────────────────────── 50.4–60 */
{const s=scene('s9',50.1,60.9,'chrome');zTop(s,27);iris(s,50.1,1200,520,.8);
 const cam=el(s,'abs',null,{left:'960px',top:'540px',width:'0',height:'0'});
 const h=comp(cam,`<div class="mmbody" style="padding:0;overflow:visible">${DOM.mapgrow}</div>`,873,1,'#mmBody svg,.mmbody svg{overflow:visible;background:none!important}.mmn>rect:first-child{transition:none}');
 h.style.left='0';h.style.top='0';
 const doc0=new DOMParser().parseFromString(DOM.map,'text/html');
 const y0={},x0={},w0={};doc0.querySelectorAll('.mmn').forEach(g=>{const r=g.querySelector('rect');y0[g.dataset.id]=+r.getAttribute('y');x0[g.dataset.id]=+r.getAttribute('x')});
 const nodes=h.$$('.mmn'),tog=h.$$('.mmt');const y1={},x1={};nodes.forEach(g=>{const r=g.querySelector('rect');y1[g.dataset.id]=+r.getAttribute('y');x1[g.dataset.id]=+r.getAttribute('x')});
 const kids=id=>nodes.filter(n=>n.dataset.id.startsWith(id+'.')&&n.dataset.id.split('.').length===id.split('.').length+1).map(n=>n.dataset.id);
 const order=[];(function w(id){kids(id).forEach(c=>order.push([id,c]));kids(id).forEach(w)})('r');
 // original emission: node by node, children together — depth first
 const paths=h.$$('.mmbody svg>path');const Y=(id,g)=>(id in y0?lerp(y0[id],y1[id],g):y1[id]);
 const t1=50.9,bt=i=>t1+.35+i*.3, NEW=/^r\.1\.0\.\d$/;
 const tn={r:50.5};kids('r').forEach((c,i)=>{tn[c]=bt(i);kids(c).forEach((d,j)=>tn[d]=bt(i)+.75+j*.15)});kids('r.1.0').forEach((c,i)=>tn[c]=57.45+i*.3);
 const G=57.2;const num=paths.map(p=>p.getAttribute('d').match(/M([\d.]+),([\d.]+) H([\d.]+) V([\d.]+) H([\d.]+)/).slice(1).map(Number));
 paths.forEach((p,i)=>{p.setAttribute('pathLength','1');p.setAttribute('stroke-dasharray','1');p.setAttribute('stroke-width','2')});
 F(50,61,(_,t)=>{const g=E.io(clamp((t-G)/.7));paths.forEach((p,i)=>{const [a,b]=order[i],n=num[i],da=Y(a,g)-y1[a],db=Y(b,g)-y1[b];p.setAttribute('d',`M${n[0]},${n[1]+da} H${n[2]} V${n[3]+db} H${n[4]}`);p.setAttribute('stroke-dashoffset',1-E.io(clamp((t-tn[b]+.3)/.5)));p.style.visibility=t>tn[b]-.26?'visible':'hidden'});
  nodes.forEach(n=>{const id=n.dataset.id,q=clamp((t-tn[id])/.5),e=E.back(q);n.setAttribute('transform',`translate(${(1-e)*-22},${Y(id,g)-y1[id]})`);n.style.opacity=clamp(q*2.5)});
  tog.forEach(n=>{const id=n.dataset.id;const tt=id==='r.1.0'?57.35:tn[id]+.25;n.setAttribute('transform',`translate(0,${Y(id,g)-y1[id]})`);n.style.opacity=clamp((t-tt)/.2)});
  const sel=h.$('.mmn[data-id="r.1.0"]');sel.classList.toggle('sel',t>55.6)});
 Object.entries(tn).forEach(([id,t],i)=>S(t,NEW.test(id)?'pluckhi':'pluck',.55,((i*5)%7)/7-.4));
 // camera: [css x,y of focus, scale, screen x,y]
 const at=(x,y,k,sx,sy)=>({x:sx-960-x*k,y:sy-540-y*k,s:k});h.style.transformOrigin='0 0';
 const c0=at(110,332-46,3.0,960,520),c1=at(330,287,1.62,1190,560);
 A(h,50.1,.01,c0,'lin',c0);A(h,51.0,2.3,c1,'io');
 A(h,53.3,1.5,at(330,287,1.66,1190,560),'sine');
 const f0=y0['r.1.0']+20;A(h,54.75,.85,at(470,f0+20,2.6,1260,480),'io5');S(54.8,'whoosh',.7,.2);
 A(h,57.15,.95,at(590,y1['r.1.0']+22,2.3,1230,540),'io');A(h,58.1,2.6,at(590,y1['r.1.0']+22,2.36,1225,540),'sine');
 tap(s,1262,436,55.6);
 const act=el(s,'abs',null,{left:'1120px',top:'850px',background:'var(--chrome)',border:'1.5px solid var(--line)',borderRadius:'8px',padding:'16px 18px 16px 26px',display:'flex',gap:'16px',alignItems:'center',fontSize:'28px',fontWeight:700,boxShadow:'0 26px 60px rgba(60,35,20,.22)'});
 act.innerHTML='<span>感知距離</span><span style="border:1.5px solid var(--line);border-radius:5px;padding:8px 20px">看原文</span><span class="go" style="background:var(--accent);color:#fff;border-radius:5px;padding:9px 22px">AI 延伸</span>';
 A(act,55.8,.5,{o:1,y:0},'back',{o:0,y:60});S(55.82,'swish',.5);tap(s,1540,896,56.85);A(act,57.2,.35,{o:0,y:30},'in');
 const fog=el(s,'abs',null,{width:'1920px',height:'1080px',background:'linear-gradient(90deg,#FBF7EF 26%,rgba(251,247,239,0) 40%)'});A(fog,51.3,.9,{o:1},'out',{o:0});
 const fog2=el(s,'abs',null,{width:'1920px',height:'1080px',background:'linear-gradient(90deg,#FBF7EF 38%,rgba(251,247,239,0) 45%)'});A(fog2,54.9,.6,{o:1},'out',{o:0});
 head(s,'一整篇，\n攤開來看。',120,350,96,52.3,55.1);
 head(s,'點一下，\n再往下長。',120,350,96,55.4,null);
 sub(s,'Pip 會讀那個節點的原文，<br>拆出更細的論點。',126,640,35,56.2,null);
}
/* ── 10 Words ───────────────────────────────────────────────── 60–64.8 */
{const s=scene('s10',59.95,65.6,'cream');zTop(s,24);whip(document.getElementById('s9'),s,59.97,.64);
 const W=[['consensus','kənˈsɛnsəs','共識；一致意見'],['permissive','pɚˈmɪsɪv','寬容的；放任的'],['dissensus','dɪˈsɛnsəs','意見分歧；異議'],['legitimacy','lɪˈdʒɪtəməsi','正當性；合法性'],['supranational','ˌsuːprəˈnæʃənəl','超國家的'],['opaque','oʊˈpeɪk','不透明的；難懂的']];
 const li=W.map((w,i)=>`<article class="wrow st-${['new','learn','new','known','learn','new'][i]}"><span class="wbar"></span><div class="wmain"><div class="wtop"><b>${w[0]}</b><span class="wm">${w[1]}</span></div><div class="ms">${w[2]}</div></div></article>`).join('');
 const c=comp(s,`<div class="words" style="background:none!important;border:0">${li}</div>`,470,1.62,'.wrow{background:var(--chrome);border:1px solid var(--line)!important;margin-bottom:8px;box-shadow:0 10px 24px rgba(60,35,20,.10)}');c.style.left='1010px';c.style.top='80px';
 c.$$('.wrow').forEach((r,i)=>{A(r,60.35+i*.12,.65,{x:0,y:0,r:0,o:1},'back',{x:-560+i*40,y:220-i*90,r:-16+i*6,o:0});S(60.4+i*.12,'card',.55,.3)});
 A(c,62.2,.5,{o:.16,b:6,s:.96},'io');
 head(s,'查過的字，\n自動收好。',120,350,96,60.5,62.3);
 head(s,'快忘記時，\n再考你一次。',120,350,96,62.45,null);
 const f=el(s,'abs',null,{left:'1035px',top:'200px',width:'700px',height:'660px',transformStyle:'preserve-3d'});f._pre='perspective(2400px) ';
 const x='.dlgc{padding:16px!important;box-shadow:0 34px 80px rgba(60,35,20,.28)!important;background:var(--chrome)}.lk{display:none}';
 const a=comp(f,DOM.rv0,430,1.62,x),b=comp(f,DOM.rv1,430,1.62,x);
 A(f,62.35,.65,{y:0,o:1,r:0},'back',{y:420,o:0,r:5});S(62.4,'swish',.7,.3);
 F(63.0,63.55,p=>{const g=E.io(p);f.style.setProperty('--r',g);a.style.visibility=g<.5?'visible':'hidden';b.style.visibility=g<.5?'hidden':'visible'});
 A(f,63.0,.275,{ry:88},'in');A(f,63.275,.001,{ry:-88},'lin');A(f,63.276,.4,{ry:0},'out');S(63.0,'cardflip',.9,.3);
 const g2=b.$('[data-g="2"]');A(g2,64.05,.08,{s:.92},'out');A(g2,64.13,.3,{s:1},'back');tap(s,1590,722,64.05);S(64.2,'chime',.8,.3);
}
/* ── 11 Montage ─────────────────────────────────────────────── 64.8–69.6 */
{const cut=(i,cls,bg)=>{const t=64.8+i*1.2;const s=scene('m'+i,t,i==3?70.4:t+1.2,cls);if(bg)s.style.background=bg;zTop(s,30+i);return[s,t]};
 {const[s,t]=cut(0,'cream');S(t,'hit',.8);const g=el(s,'abs',null,{left:'0',top:'0',width:'1920px',height:'1080px'});A(g,t,1.25,{s:1.06},'out',{s:1.0});
  const sheet=el(g,'abs sh',null,{left:'800px',top:'-190px',width:'1500px',height:'1500px',background:`url(img/ann.png) ${-16*3.6-40}px ${-330*3.6}px / ${1180*3.6}px auto`});sheet.style.rotate='-4deg';
  const st=svg(sheet,1500,1500,doodle('M250 366 C470 354 700 372 1010 358','rgba(246,210,62,.55)',46)+doodle('M212 604 C190 560 540 540 660 566 C740 590 700 660 480 664 C300 668 210 650 214 590','#9B2F35',8)+doodle('M720 610 C820 590 850 560 900 500','#27496D',8)+doodle('M872 506 L902 498 L906 530','#27496D',8));
  [...st.querySelectorAll('path')].forEach((p,i)=>draw(p,t+.1+[0,.22,.55,.78][i],[.3,.4,.24,.12][i]));S(t+.1,'marker',.7);S(t+.32,'pencil',.9);
  const nt=el(sheet,'abs','重要！',{left:'905px',top:'452px',fontFamily:'var(--f-pip)',fontSize:'66px',color:'#27496D',background:'none'});A(nt,t+.72,.3,{s:1,o:1},'back',{s:.5,o:0});
  el(s,'abs',null,{width:'1920px',height:'1080px',background:'linear-gradient(90deg,#F8F2E7 34%,rgba(248,242,231,0) 48%)'});
  head(s,'直接寫在\n論文上。',120,370,112,t+.02,null,{st:.02});}
 {const[s,t]=cut(1,'',"radial-gradient(1400px 950px at 50% 42%,#FBDD5C,#F6D23E 55%,#E3B921)");S(t,'hit',.8);
  head(s,'引用格式，\n自動排好。',120,370,112,t+.02,null,{st:.02});
  const c=el(s,'abs',null,{left:'930px',top:'290px',width:'860px',background:'var(--chrome)',border:'2px solid var(--line)',borderRadius:'10px',padding:'34px 40px 44px',boxShadow:'0 34px 80px rgba(90,60,0,.3)'});
  c.innerHTML='<div style="display:inline-flex;border:2px solid #1E1A17;border-radius:8px;overflow:hidden;font-size:26px;font-weight:700"><span class="s1" style="padding:9px 24px;background:#F6D23E">APA 第 7 版</span><span class="s2" style="padding:9px 24px;border-left:2px solid #1E1A17">Chicago</span></div><div class="en t" style="font-size:38px;line-height:1.55;margin-top:26px;height:240px">Lin, Y. (2025). Trust, distance, and delegation. <i>Sample Journal of Politics, 12</i>(3), 41–68.</div>';
  A(c,t,.5,{y:0,r:-1.5},'back',{y:260,r:5});type(chars(c.querySelector('.t')),t+.18,.72,{step:4,g:.55});}
 {const[s,t]=cut(2,'',"radial-gradient(1400px 950px at 50% 42%,#93B4CF,#7DA0BE 55%,#5F84A4)");S(t,'hit',.8);
  head(s,'整理完，\n直接帶走。',120,370,112,t+.02,null,{st:.02,color:'#fff'});
  [['Word','#27496D'],['PPT','#B8642A'],['PDF','#9B2F35'],['TXT','#3C6E4F']].forEach(([n,cl],i)=>{const d=svg(s,260,320,`<g filter="url(#boil)"><path d="M18 16 L176 14 L244 84 L242 304 L16 306 Z" fill="#FBF7EF" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M176 14 L178 84 L244 84" fill="#EADFCB" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M50 122 H150 M50 156 H206" stroke="${INK}" stroke-width="7" stroke-linecap="round" opacity=".35"/></g><text x="130" y="254" font-family="Newsreader" font-size="68" font-weight="600" text-anchor="middle" fill="${cl}">${n}</text>`,{left:1080+(i%2)*330+'px',top:170+((i/2)|0)*380+'px'});A(d,t+.08+i*.15,.45,{s:1,r:[-5,4,3,-4][i],o:1},'back',{s:.3,r:-30,o:0});S(t+.08+i*.15,'pop',.7,i%2?.5:.1)});}
 {const[s,t]=cut(3,'dark');S(t,'hit',.8);
  head(s,'深夜，\n也不刺眼。',120,370,112,t+.02,null,{st:.02,color:'#FFF2DA'});
  const w=el(s,'abs',null,{left:'800px',top:'118px'});w._pre='perspective(2400px) ';web(w,'web_dark.png',1,{position:'relative'});A(w,t,1.5,{ry:-14,rx:5,x:0,s:1},'out5',{ry:-40,rx:12,x:420,s:.92});
  const moon=svg(s,150,150,`<g filter="url(#boil)"><path d="M96 16 C40 20 18 70 40 108 C62 142 116 140 134 104 C96 116 66 72 96 16 Z" fill="#F6D23E" stroke="#FFF2DA" stroke-width="6" stroke-linejoin="round"/></g>`,{left:'120px',top:'170px'});A(moon,t+.15,.6,{s:1,r:0,o:1},'back',{s:.2,r:-60,o:0});
  flip(s,69.35,.9);}
}
/* ── 12 Finale ──────────────────────────────────────────────── 69.6–79.2 */
{const s=scene('s12',69.3,DUR+1,'wine');zTop(s,21);
 const t=69.9;const g=el(s,'abs',null,{left:'0',top:'0',width:'1920px',height:'1080px'});g.style.transformOrigin='960px 470px';
 const bk=svg(g,1920,1080,`<g filter="url(#boil)" fill="#FBF0D6" stroke="${INK}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"><path d="M330 640 C520 570 780 580 960 662 C1140 580 1400 570 1590 640 L1576 1130 L344 1130 Z"/><path d="M960 662 L958 1130" fill="none"/><path d="M450 742 C590 700 740 712 850 748 M452 832 C590 790 740 802 850 838 M1070 748 C1180 712 1330 700 1470 742 M1070 838 C1180 802 1330 790 1468 832 M452 922 C590 880 740 892 850 928 M1070 928 C1180 892 1330 880 1468 922" fill="none"/></g>`,{zIndex:3});
 const L=lockup(g,t,960,470,1.75);addLeaf(L.p,250,-62);A(bk,t-.3,.8,{y:0},'back',{y:560});
 A(L.pw,t+.45,.8,{y:0},'back',{y:330});L.pw.style.transformOrigin='125px 270px';S(t+.45,'pop',.8);S(t-.25,'land',.6);
 draw(L.l.querySelector('path'),t+.85,.4);draw(L.r.querySelector('path'),t+1.1,.4);S(t+.85,'brush',.6,-.4);S(t+1.1,'brush',.6,.4);
 // the whole scene shrinks into a browser window; the address follows
 const T0=72.45,wx=560,wy=146,ww=800,wh=450;const card=el(s,'abs',null,{left:'0',top:'0',width:'1920px',height:'1080px',background:'radial-gradient(1400px 950px at 50% 42%,#FBF7EF,#F4EEE2 55%,#EADFCB)',zIndex:5});F(T0,T0+.75,p=>{const q=E.io5(p),w=lerp(1920,ww,q),h=lerp(1080,wh,q),x=lerp(0,wx,q),y=lerp(0,wy,q),r=lerp(0,16,q);
   card.style.visibility=p>0?'visible':'hidden';card.style.clipPath=`path(evenodd,"M0 0H1920V1080H0Z M${x} ${y}H${x+w}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}Z")`});
 A(g,T0,.75,{s:ww/1920,y:wy+470*ww/1920-470},'io5');S(T0,'whooshdown',.8);
 const fr=el(s,'abs web',`<div class="wbar"><i></i><i></i><i></i><span>readwithpip.pages.dev</span></div>`,{left:wx+'px',top:wy-WB+'px',width:ww+'px',height:wh+WB+'px',background:'none',zIndex:6});A(fr,T0+.6,.35,{o:1},'out',{o:0});S(T0+.75,'pop',1);S(T0+.75,'final',1);
 const tx=el(s,'abs',null,{left:'0',top:'0',width:'1920px',height:'1080px',zIndex:7});
 head(tx,'把讀不完的英文，讀完。',0,642,66,T0+1.0,null,{w:1920,align:'center',st:.045});
 head(tx,'readwithpip.pages.dev',0,752,108,T0+1.55,null,{w:1920,align:'center',font:'Newsreader',color:'#9B2F35',st:.025});
 sub(tx,'打開瀏覽器就能用，不用安裝。',0,902,38,T0+2.15,null,{w:1920,align:'center',color:'#5c5047'});
 sub(tx,'畫面為功能示意，論文與譯文為虛構示範內容；AI 回答請對照原文確認。',0,1000,24,T0+2.5,null,{w:1920,align:'center',color:'#85776a'});
 const blk=el(s,'abs',null,{width:'1920px',height:'1080px',background:'#F4EEE2',zIndex:50});A(blk,DUR-.7,.65,{o:1},'io',{o:0});
}
/* boil */
F(0,1e6,(_,t)=>document.getElementById('turb').setAttribute('seed',1+Math.floor(t*7)%5));
link();ready();window.DUR=DUR;
window.BOOT=Promise.all([['400','讀'],['600','讀'],['700','讀']].map(([w,c])=>document.fonts.load(w+' 40px "Chiron Sung HK"',c)).concat(['400 40px Newsreader','600 40px Newsreader','italic 40px Newsreader','40px Iansui'].map(f=>document.fonts.load(f,'重a'))).concat([...document.images].map(i=>i.decode()))).then(()=>{seek(0);window._late7();ready();seek(0)});
if(location.hash==='#play')BOOT.then(()=>{const t0=performance.now();(function f(){seek(((performance.now()-t0)/1000)%DUR);requestAnimationFrame(f)})()});
