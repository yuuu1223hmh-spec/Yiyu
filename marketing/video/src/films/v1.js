// 01 報告前一晚 11:47  28.8s
window.SCORE={song:'lofi',dur:30,bars:['sil','night','night','break','groove','groove','hook','hook','full','night'],final:26.4,rise:[7.2,24],quiet:[]};
const clockAt=t=>{const K=[[0,0],[4.8,0],[4.9,1],[9.6,1],[21.6,46]];let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;const a=K[i],b=K[Math.min(i+1,K.length-1)];const m=a===b?a[1]:Math.floor(lerp(a[1],b[1],(t-a[0])/(b[0]-a[0])));const v=23*60+47+m;return String(((v/60)|0)%24).padStart(2,'0')+':'+String(v%60).padStart(2,'0')};
{const s=zTop(scene('a',0,10.4,'dark'),10);
 // lamp + desk
 const glow=el(s,'abs',null,{left:'140px',top:'760px',width:'800px',height:'900px',background:'radial-gradient(closest-side,rgba(246,210,62,.20),rgba(246,210,62,0))'});F(0,10,(p,t)=>glow.style.opacity=t<.5?0:(t<.62?.8:t<.7?.2:1));S(.5,'tick',.8);S(.52,'tap',.6);
 const clk=el(s,'abs en',null,{left:'0',top:'250px',width:W+'px',textAlign:'center',fontSize:'300px',fontWeight:600,color:'#FFF2DA',letterSpacing:'-.02em',fontVariantNumeric:'tabular-nums'});F(0,11,(p,t)=>{clk.innerHTML=clockAt(t).replace(':',`<span style="opacity:${t%1<.55?1:.25}">:</span>`)});A(clk,.55,.4,{o:1},'out',{o:0});for(let i=1;i<8;i++)S(i*.6+.0,'tick',.35);S(4.9,'land',.4);
 svg(s,W,500,doodle('M60 40 C360 32 720 46 1020 38','#FFF2DA',8),{top:'1560px'});
 const lamp=svg(s,300,520,doodle('M60 500 L240 500 M150 498 L120 270 L210 130','#FFF2DA',9)+doodle('M150 100 L268 40 L300 180 L176 196 Z','#FFF2DA',9,'#9B2F35'),{left:'40px',top:'1096px'});A(lamp,0,.01,{},'lin');
 const paper=(i)=>{const d=svg(s,460,130,`<g filter="url(#boil)"><path d="M14 60 L70 12 L446 20 L400 74 Z" fill="${CREAM}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M14 60 L400 74 L398 118 L18 104 Z" fill="#EADFCB" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M22 82 L396 96" stroke="${INK}" stroke-width="3" opacity=".5"/></g>`,{left:420+[0,26,-14][i]+'px',top:1470-i*78+'px'});const t=2.75+i*.45;A(d,t,.3,{y:0,r:0},'in',{y:-1500,r:[8,-10,6][i]});S(t+.3,'land',.9);return d};
 const ps=[0,1,2].map(paper);
 cap(s,'明天，要交報告。',.95,2.6,{y:690,align:'center',w:W,x:0,color:'#FFF2DA',size:92});
 cap(s,'三篇英文，\n一篇都還沒讀。',4.2,7.1,{y:690,align:'center',w:W,x:0,color:'#FFF2DA',size:92});
 // Pip pops out of the pile
 const hold=el(s,'abs',null,{left:'460px',top:'760px',width:'380px',height:'630px',overflow:'hidden'});const pw=pos(el(hold,'abs'),30,182);pip(pw,320,{look:[[7.8,-5,4],[8.4,5,0],[8.9,0,-3]]});A(pw,7.2,.7,{y:0},'back',{y:570});S(7.2,'pop',1);A(ps[2],7.15,.14,{y:-34},'out');A(ps[2],7.29,.4,{y:0},'spring');
 const say=el(s,'abs','我陪你。',{left:'0',top:'680px',width:W+'px',textAlign:'center',fontFamily:'var(--f-pip)',fontSize:'104px',color:'#F6D23E'});A(say,8.0,.5,{o:1,s:1},'back',{o:0,s:.7});S(8.0,'chime',.8);
 window._star=[620,985];}
{const s=zTop(scene('b',9.4,22.6,'cream'),11);iris(s,9.4,625,1010,.9);
 const cl=el(s,'abs en',null,{left:'84px',top:'150px',fontSize:'52px',fontWeight:600,color:'var(--accent)',fontVariantNumeric:'tabular-nums'});F(9,23,(p,t)=>cl.textContent=clockAt(t));
 cap(s,'點一段，\n中文就在旁邊。',10.0,13.3);cap(s,'抓重點，\n十秒看懂骨架。'.replace('十秒','一眼'),13.6,16.9);cap(s,'畫個重點，\n引用一起匯出。',17.2,21.3);
 const d=pos(device(s,['p_read','p_para','p_sum'],{z:1.95,pad:10}),137,560);A(d,9.8,.9,{y:0,r:0},'out5',{y:1200,r:7});
 const[i1,i2,i3]=d.imgs;const Z=1.95;
 // paragraph: page highlight then sheet
 i2.style.clipPath=`inset(${Math.round(398*Z)}px 0 0 0)`;const hlm=document.createElement('img');hlm.src='img/p_para.png';Object.assign(hlm.style,{position:'absolute',left:0,top:0,width:393*Z+'px',height:800*Z+'px',clipPath:`inset(${200*Z}px ${190*Z}px ${520*Z}px ${40*Z}px)`});d.scr.insertBefore(hlm,i2);A(hlm,11.0,.3,{o:1},'out',{o:0});tap(s,137+20+130*Z,560+20+250*Z,10.95);A(i2,11.2,.55,{y:0},'out5',{y:800});S(11.2,'swish',.9);
 A(i3,13.5,.6,{y:0},'out5',{y:1650});S(13.5,'whoosh',.6);
 A(d,16.9,.6,{x:-1200,r:-6},'in');S(17,'whoosh',.7);
 const m=comp(s,DOM.markpop,400,2.3,POP);pos(m,80,600);A(m,17.2,.7,{x:0,o:1},'out5',{x:1100,o:0});const bt=[...m.$$('.act')].find(b=>/重要/.test(b.textContent));A(bt,18.3,.12,{s:.86},'out');A(bt,18.42,.4,{s:1.08},'back');late(()=>{seek(18.2);const b=box(bt);tap(s,b.cx,b.cy,18.3)});S(18.45,'marker',.8);
 A(m,19.3,.6,{y:-120,s:.84,o:.25},'io');
 const c=el(s,'abs',null,{left:'70px',top:'820px',width:'940px',background:'var(--chrome)',border:'2px solid var(--line)',borderRadius:'12px',padding:'40px 44px',boxShadow:'0 34px 80px rgba(60,35,20,.3)'});c.innerHTML='<div style="display:inline-flex;border:2px solid #1E1A17;border-radius:8px;overflow:hidden;font-size:32px;font-weight:700"><span style="padding:10px 26px;background:#F6D23E">APA 第 7 版</span><span style="padding:10px 26px;border-left:2px solid #1E1A17">Chicago</span></div><div class="en t" style="font-size:46px;line-height:1.5;margin-top:30px;height:420px">“Early integration scholarship assumed a permissive consensus…” (Lin, 2025, p. 41).<br><br>Lin, Y. (2025). Trust, Distance, and Delegation. <i>Sample Journal of Politics, 12</i>(3), 41–68.</div>';A(c,19.4,.6,{y:0,o:1},'back',{y:500,o:0});type(chars(c.querySelector('.t')),19.75,1.4,{step:4,g:.55});
 whip(s,zTop(scene('c',21.6,24.9,'dark'),12),21.6);}
{const s=document.getElementById('c');cap(s,'還來得及，\n睡一覺。',22.0,null,{y:420,x:0,w:W,align:'center',color:'#FFF2DA',size:120});
 const moon=svg(s,220,220,`<g filter="url(#boil)"><path d="M140 22 C60 28 26 104 60 160 C92 212 172 208 198 154 C142 172 96 106 140 22 Z" fill="#F6D23E" stroke="#FFF2DA" stroke-width="7" stroke-linejoin="round"/></g>`,{left:'740px',top:'170px'});A(moon,22.1,.8,{s:1,r:0,o:1},'back',{s:.2,r:-60,o:0});
 const pw=pos(el(s,'abs'),340,960);const p=pip(pw,400,{nobook:1});A(pw,21.9,.01,{r:-8},'lin');p.querySelector('.eyes').outerHTML='<path d="M70 116 Q80 124 90 116 M111 118 Q121 126 131 118" fill="none" stroke-width="4.5"/>';
 ['Z','z','z'].forEach((c,i)=>{const z=el(s,'abs en',c,{left:720+i*70+'px',top:1060-i*110+'px',fontSize:110-i*18+'px',fontStyle:'italic',color:'#CDBEAC'});A(z,22.6+i*.35,.8,{o:1,y:0},'out',{o:0,y:60})});flip(s,23.9,.8);}
endcard(23.8,30,'把讀不完的英文，\n讀完。',{z:9});
