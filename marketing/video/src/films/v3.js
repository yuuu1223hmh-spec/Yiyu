// 03 一個單字的旅程 31.2s
window.SCORE={song:'folk',dur:32.4,bars:['box','box','arp','arp','arpk','night','groove','groove','hook','hook','full','break'],final:28.8,rise:[14.4,19.2],quiet:[[0,2.6,.7]]};
{const s=zTop(scene('a',0,8.6,'cream'),10);
 const cam=el(s,'abs',null,{width:W+'px',height:H+'px',transformOrigin:'410px 860px'});
 const tx=el(cam,'abs en',null,{left:'80px',top:'600px',width:'920px',fontSize:'76px',lineHeight:1.5});tx.innerHTML='Early integration scholarship assumed a permissive <span class="w">consensus</span> in which citizens deferred to elite bargaining over the direction of the European project.';
 const w=tx.querySelector('.w');w.style.cssText='position:relative;font-weight:600;color:var(--accent)';const cs=chars(tx);type(cs,.1,1.9,{step:2,g:.5});
 cap(s,'一個單字的旅程。',2.2,4.6);cap(s,'論文裡，\n第一次見面。',4.8,null);
 circle(cam,{t:2.6,e:w,text:1},2.7,{w:8,pad:46,pady:30});
 late(()=>{seek(4.9);const b=boxT(w);tap(s,b.cx,b.cy,5.35)});
 cs.filter(c=>!w.contains(c)).forEach((c,i)=>A(c,5.5+(i%17)*.01,.5,{o:.14},'out'));
 const c=comp(s,DOM.pword,400,2.35,POP+'#pop{width:100%!important;border-radius:14px!important}#pop::before{display:none!important}');pos(c,70,1080);A(c,5.75,.65,{y:0,o:1,s:1},'back',{y:-200,o:0,s:.4});S(5.75,'pop',.9);
 c.$$('.senses li').forEach((l,i)=>{A(l,6.1+i*.15,.4,{o:1,x:0},'out5',{o:0,x:30});S(6.1+i*.15,'tick',.5)});whip(s,zTop(scene('b',7.9,13.4,'cream'),11),7.9);}
{const s=document.getElementById('b');cap(s,'自動住進\n生字本。',8.4,null);
 const Wd=[['permissive','pɚˈmɪsɪv','寬容的；放任的'],['legitimacy','lɪˈdʒɪtəməsi','正當性；合法性'],['consensus','kənˈsɛnsəs','共識；一致意見'],['opaque','oʊˈpeɪk','不透明的；難懂的'],['salient','ˈseɪliənt','顯著的；突出的']];
 const c=comp(s,`<div class="words" style="background:none!important;border:0">${Wd.map((w,i)=>`<article class="wrow st-${['learn','known','new','new','learn'][i]}"><span class="wbar"></span><div class="wmain"><div class="wtop"><b>${w[0]}</b><span class="wm">${w[1]}</span></div><div class="ms">${w[2]}</div></div></article>`).join('')}</div>`,400,2.3,'.wrow{background:var(--chrome);border:1px solid var(--line)!important;margin-bottom:9px;box-shadow:0 10px 24px rgba(60,35,20,.10)}');pos(c,80,560);
 const r=c.$$('.wrow');[0,1,3,4].forEach((k,i)=>{A(r[k],8.2+i*.08,.5,{o:1,y:0},'out5',{o:0,y:80});S(8.2+i*.08,'card',.4)});
 A(r[2],8.95,.75,{x:0,y:0,r:0,s:1,o:1},'back',{x:300,y:-560,r:18,s:1.25,o:0});S(9,'cardflip',.8);S(9.45,'land',.4);A(r[2],9.9,.2,{s:1.05},'out');A(r[2],10.1,.5,{s:1},'spring');S(9.9,'chime',.7);
 [0,1,3,4].forEach(k=>A(r[k],10.3,.6,{o:.3},'out'));A(c,10.4,2.6,{s:1.04},'sine');iris(zTop(scene('c',12,20,'dark'),12),12,540,1050,.8);}
{const s=document.getElementById('c');// sky: night to morning
 const day=el(s,'abs',null,{width:W+'px',height:H+'px',background:'radial-gradient(90% 60% at 50% 45%,#FBF7EF,#F4EEE2 60%,#EADFCB)'});A(day,14.4,1.4,{o:1},'io',{o:0});
 const stars=svg(s,W,900,Array.from({length:16},(_,i)=>`<circle cx="${(i*379)%1000+40}" cy="${(i*223)%700+150}" r="${3+i%3*2}" fill="#FFF2DA"/>`).join(''));A(stars,14.2,.7,{o:0},'out');
 const arc=(g,t0,t1,snd)=>{const d=svg(s,260,260,g);F(t0,t1,p=>{const a=Math.PI*(1-p);d.style.transform=`translate(${410+Math.cos(a)*620}px,${1050-Math.sin(a)*760}px)`;d.style.visibility=p>0&&p<1?'visible':'hidden'})};
 arc(`<g filter="url(#boil)"><path d="M160 30 C70 36 34 120 72 182 C108 238 196 232 224 172 C162 192 112 120 160 30 Z" fill="#F6D23E" stroke="#FFF2DA" stroke-width="7"/></g>`,12.2,14.9);
 let ry='';for(let i=0;i<10;i++){const a=i*.628;ry+=doodle(`M${130+Math.cos(a)*88} ${130+Math.sin(a)*88} L${130+Math.cos(a)*116} ${130+Math.sin(a)*118}`,INK,8)}const sun=svg(s,260,260,`<circle cx="130" cy="130" r="66" fill="#F6D23E" stroke="${INK}" stroke-width="8" filter="url(#boil)"/>`+ry,{left:'780px',top:'190px'});A(sun,14.5,1.3,{y:0,r:0},'out5',{y:760,r:-90});A(sun,15.8,3.4,{r:14},'sine');S(14.5,'whooshup',.5);
 cap(s,'睡一覺。',12.6,14.3,{color:'#FFF2DA',y:760,x:0,w:W,align:'center',size:120});cap(s,'第二天，\n再考你一次。',14.9,17.1,{});cap(s,'記得！',17.5,null,{size:130,y:260});
 const f=pos(el(s,'abs',null,{width:'920px',height:'900px'}),80,640);f._pre='perspective(2400px) ';const x='.dlgc{padding:16px!important;box-shadow:0 34px 80px rgba(60,35,20,.28)!important;background:var(--chrome)}.lk{display:none}';
 const a=comp(f,DOM.rv0,430,2.14,x),b=comp(f,DOM.rv1,430,2.14,x);A(f,15.0,.7,{y:0,o:1,r:0},'back',{y:900,o:0,r:6});S(15,'swish',.8);
 F(16.4,16.95,p=>{const g=E.io(p)<.5;a.style.visibility=g?'visible':'hidden';b.style.visibility=g?'hidden':'visible'});A(f,16.4,.275,{ry:88},'in');A(f,16.675,.001,{ry:-88},'lin');A(f,16.676,.4,{ry:0},'out');S(16.4,'cardflip',.9);
 late(()=>{seek(17.2);const g=box(b.$('[data-g="2"]'));tap(s,g.cx,g.cy,17.35)});const g2=b.$('[data-g="2"]');A(g2,17.35,.08,{s:.9},'out');A(g2,17.43,.35,{s:1},'back');S(17.45,'chime',1);
 // confetti
 for(let i=0;i<26;i++){const d=el(s,'abs',null,{left:'540px',top:'900px',width:'22px',height:'34px',background:['#9B2F35','#F6D23E','#5DB35E','#7DA0BE'][i%4],borderRadius:'4px'});const a=i*2.4,v=500+i*37%400;F(17.4,19.4,(p,t)=>{const u=t-17.4;d.style.visibility=u>0&&u<2?'visible':'hidden';d.style.transform=`translate(${Math.cos(a)*v*u}px,${-900*u+(i%5)*-160*u+1400*u*u}px) rotate(${u*400+i*40}deg)`})}
 whip(s,zTop(scene('d',19.0,27.4,'cream'),13),19.0);}
{const s=document.getElementById('d');cap(s,'過幾天，\n換了一篇論文。',19.5,22.4);cap(s,'這次，\n你認得它了。',22.7,null);
 const tx=el(s,'abs en',null,{left:'80px',top:'640px',width:'920px',fontSize:'70px',lineHeight:1.55,color:'#4a423a'});tx.innerHTML='Without a shared vocabulary, the committee struggled to reach a <span class="w">consensus</span> on what counted as evidence, and the debate continued for months.';
 const w=tx.querySelector('.w');w.style.cssText='font-weight:600;color:var(--ink)';const cs=chars(tx);cs.forEach((c,i)=>A(c,19.6+i*.006,.35,{o:1},'out',{o:0}));
 cs.filter(c=>!w.contains(c)).forEach(c=>A(c,22.5,.6,{o:.2},'out'));
 const h=el(s,'abs',null,{background:'rgba(246,210,62,.6)',borderRadius:'6px',transformOrigin:'0 50%',mixBlendMode:'multiply'});const zh=el(s,'abs','共識',{fontSize:'76px',fontWeight:700,color:'var(--accent)',background:'#FBF7EF',border:'2px solid var(--line)',borderRadius:'10px',padding:'0 26px',lineHeight:1.35});
 late(()=>{seek(23);const b=boxT(w);Object.assign(h.style,{left:b.x-8+'px',top:b.y+12+'px',width:b.w+16+'px',height:b.h-20+'px'});pos(zh,b.cx-104,b.y+b.h+10)});A(h,22.6,.4,{sx:1},'io',{sx:0});S(22.6,'marker',.8);A(zh,23.1,.5,{o:1,y:0},'back',{o:0,y:-30});S(23.1,'chime',1);
 const pw=pos(el(s,'abs'),390,1330);pip(pw,300,{look:[[23.2,0,-6],[25,0,0]]});A(pw,23.3,.7,{y:0},'back',{y:800});S(23.35,'pop',.8);A(pw,24.2,.18,{y:-50},'out');A(pw,24.38,.5,{y:0},'spring');flip(s,26.3,.8);}
endcard(26.2,32.4,'查過一次，\n就是你的字。',{z:9});
