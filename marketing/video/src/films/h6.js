document.write('<script src="films/kit6.js"><\/script><script>go()<\/script>');
function go(){
window.SCORE={song:'pop4',dur:80.4,bars:['arpk','half','groove','groove','groove','hook','break','half','groove','groove','groove','hook','hook','groove','groove','half','groove','groove','hook','hook','groove','groove','hook','hook','break','full','full','full','hook','full','break'],final:74.4,rise:[3.8,15.8,49.4,71],quiet:[]};
const SID=id=>document.getElementById(id);
const step=(s,n,ttl,t,t1)=>{const k=el(s,'abs en',String(n),{left:'110px',top:'130px',width:'84px',height:'84px',borderRadius:'50%',background:'#9B2F35',color:'#FFF6EC',fontSize:'54px',fontWeight:600,textAlign:'center',lineHeight:'82px'});A(k,t,.5,{s:1,r:0,o:1},'back',{s:.2,r:-120,o:0});S(t,'pop',.6);sub(s,ttl,220,143,36,t+.1,t1,{color:'var(--accent)',st:{fontWeight:700}})};
{const s=zTop(bg(scene('a',0,5.4),...hue.sky),20);head(s,'第一次用 Pip？',130,290,140,.25,null,{color:'#fff',st:.03});S(.25,'boom',.6);head(s,'四步就上手。',130,480,140,1.0,null,{color:'#FBF0D6',st:.03});
 ['打開 PDF','拿一把鑰匙','點字、點段','帶走重點'].forEach((x,i)=>{const c=el(s,'abs',`<b class="en" style="margin-right:16px">${i+1}</b>${x}`,{left:134+i*290+'px',top:'740px',fontSize:'34px',fontWeight:700,background:INK,color:'#FFF6EC',padding:'14px 26px',borderRadius:'10px',whiteSpace:'nowrap'});A(c,1.9+i*.3,.5,{y:0,o:1,r:0},'back',{y:80,o:0,r:-5});S(1.9+i*.3,'card',.7)});
 const pw=pos(el(s,'abs'),1330,330);pip(pw,430,{look:[[1,-6,2],[3,-4,5],[4,0,0]]});A(pw,.4,.7,{y:0},'back',{y:900});S(.5,'pop',.9);flip(s,4.6);}
{// 1 open
 const s=zTop(scene('b',4.5,17.4,'cream'),19);step(s,1,'打開第一份 PDF',5.3);const T=tablet(s,['set_home','read']);A(T.d,4.9,1,{x:0,ry:0},'out5',{x:700,ry:-24});
 say(s,'點「開啟檔案」，\n選你的論文。',5.8,10.6,'PDF、Word、文字檔都可以。');
 T.cam(7.0,1,377,560,1.7);ring(T.w,272,538,210,102,8.0,9.3);T.tap(377,590,8.9);T.cam(9.6,.8,590,410,1);T.show('read',9.7,.5,{y:300});S(9.7,'page',.9);
 say(s,'還沒有論文？\n先試讀範例。',11.1,null,'首頁就有「試讀範例論文」。');A(T.im.read,11.1,.4,{o:0},'out');T.cam(11.4,.9,300,300,1.7);ring(T.w,284,346,148,54,12.4,13.6);T.tap(358,373,13.4);A(T.im.read,13.8,.5,{o:1},'out');T.cam(13.8,.9,590,410,1);S(13.8,'page',.8);whip(s,zTop(scene('c',16.2,24.6,'dark'),18),16.2);}
{// 2a why
 const s=SID('c');head(s,'翻譯和摘要，要請 AI 幫忙。',0,120,76,16.7,20.2,{w:W,align:'center',color:'#FFF2DA'});head(s,'所以，先給 Pip 一把鑰匙。',0,120,76,20.5,null,{w:W,align:'center',color:'#F6D23E'});
 const pw=pos(el(s,'abs'),520,400);pip(pw,400,{look:[[17.4,6,-3],[20.5,8,2],[22.4,0,0]]});A(pw,16.8,.7,{y:0},'back',{y:800});
 const key=svg(s,420,200,`<g filter="url(#boil)" stroke="${INK}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"><path fill-rule="evenodd" d="M90 20 C140 20 168 52 172 82 L392 82 L392 150 L352 150 L352 118 L318 118 L318 140 L282 140 L282 118 L172 118 C166 150 136 180 92 180 C44 180 12 146 12 100 C12 54 44 20 90 20 Z M88 68 C106 68 120 82 120 100 C120 118 106 132 88 132 C70 132 56 118 56 100 C56 82 70 68 88 68 Z" fill="#F6D23E"/></g>`,{left:'1010px',top:'520px'});A(key,20.6,.7,{x:0,r:0,o:1},'back',{x:700,r:50,o:0});S(20.7,'chime',1);A(key,22.0,.6,{r:-8,y:-20},'io');A(key,22.6,.6,{r:4,y:0},'io');
 const lk=svg(s,220,260,doodle('M50 120 V76 C50 6 170 6 170 76 V120','#FFF2DA',14)+`<rect x="22" y="116" width="176" height="130" rx="16" fill="#9B2F35" stroke="#FFF2DA" stroke-width="9" filter="url(#boil)"/>`,{left:'1090px',top:'470px'});A(lk,17.3,.6,{s:1,o:1},'back',{s:.3,o:0});S(17.3,'land',.6);A(lk,20.45,.3,{o:0,s:.6},'in');flip(s,23.8);}
{// 2b where
 const s=zTop(scene('d',23.7,31,'cream'),17);step(s,2,'拿一把 AI 鑰匙',24.4);const T=tablet(s,['set_home','set_key']);A(T.d,23.8,.01,{},'lin');
 say(s,'點下方的「我的」，\n再點「翻譯 AI」。',24.7,null,'金鑰就貼在這裡。');T.cam(24.9,.8,760,640,1.7);ring(T.w,800,744,70,58,25.6,26.6);T.tap(835,772,26.3);T.show('set_key',26.6,.3);S(26.6,'page',.6);T.cam(26.6,.8,650,360,1.45);ring(T.w,666,303,148,40,27.5,28.7);T.tap(740,323,28.2);T.cam(28.7,.8,560,520,1.6);ring(T.w,229,484,722,36,29.5);whip(s,zTop(scene('e',30.2,40.4,'cream'),16),30.2);}
{// 2c AI Studio (sketch)
 const s=SID('e');step(s,2,'拿一把 AI 鑰匙',30.6);say(s,'到 Google AI Studio。',30.8,33.2,'網址：aistudio.google.com');say(s,'點左下角的\n鑰匙圖示。',33.5,35.8,'用你的 Google 帳號登入。');say(s,'建立金鑰，\n然後複製。',36.1,null,'免費方案不需要綁信用卡。');
 const b=el(s,'abs sh',null,{left:'760px',top:'170px',width:'1060px',height:'720px',background:'#fff',border:'3px solid '+INK,borderRadius:'18px',overflow:'hidden'});A(b,30.5,.8,{y:0,o:1},'out5',{y:500,o:0});
 b.innerHTML=`<div style="height:84px;background:#F1E6DA;border-bottom:3px solid ${INK};display:flex;align-items:center;gap:14px;padding:0 28px">${['#9B2F35','#F6D23E','#5DB35E'].map(c=>`<i style="width:20px;height:20px;border-radius:50%;background:${c}"></i>`).join('')}<div class="en url" style="margin-left:18px;flex:1;height:50px;border-radius:25px;background:#fff;border:2px solid ${INK};font-size:28px;line-height:46px;padding:0 24px">aistudio.google.com</div></div>`;
 type(chars(b.querySelector('.url')),31.2,1.1,{step:1,g:1});
 el(b,'abs',null,{left:'0',top:'84px',width:'230px',height:'640px',background:'#FBF7EF',borderRight:'2px solid #d9cfc0'});for(let i=0;i<4;i++)el(b,'abs',null,{left:'34px',top:130+i*62+'px',width:150-i%2*40+'px',height:'20px',borderRadius:'10px',background:'#e4dac9'});
 const ic=el(b,'abs',`<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="4.2"/><path d="M10.6 12.4 20 3M16 7l3 3M13.6 9.4l2.2 2.2"/></svg>`,{left:'34px',top:'618px',width:'60px',height:'60px'});const rg=ring(b,22,606,84,84,33.8,35.8);tap(s,825,820,35.1);A(ic,33.8,.3,{s:1.15},'back');
 const btn=el(b,'abs','建立 API 金鑰',{left:'500px',top:'250px',fontSize:'36px',fontWeight:700,background:'#9B2F35',color:'#fff',padding:'18px 40px',borderRadius:'12px'});A(btn,35.5,.5,{o:1,y:0},'back',{o:0,y:40});tap(s,1395,466,36.7);
 const kb=el(b,'abs en',`<span class="kk">AIza••••••••••••</span>`,{left:'330px',top:'410px',width:'600px',fontSize:'42px',padding:'26px 32px',border:'3px dashed '+INK,borderRadius:'12px',background:'#FFF8DC'});A(kb,37.1,.5,{o:1,s:1},'back',{o:0,s:.7});S(37.1,'chime',.9);
 const cp=el(b,'abs','複製',{left:'790px',top:'424px',fontSize:'30px',fontWeight:700,background:INK,color:'#fff',padding:'12px 28px',borderRadius:'10px'});A(cp,37.3,.4,{o:1,s:1},'back',{o:0,s:.5});tap(s,1610,622,38.2);const ok=el(b,'abs','✓ 複製好了',{left:'540px',top:'580px',fontSize:'36px',fontWeight:700,color:'#3C6E4F'});A(ok,38.4,.4,{o:1,y:0},'back',{o:0,y:20});
 sub(s,'瀏覽器畫面為示意，實際版面以 Google 網站為準。',760,915,24,31,null,{color:'#85776a'});whip(s,zTop(scene('f',39.4,50.4,'cream'),15),39.4);}
{// 2d paste
 const s=SID('f');step(s,2,'拿一把 AI 鑰匙',39.8);const T=tablet(s,['set_key','set_ok']);T.cam(39.4,.01,560,540,1.6);
 say(s,'貼回來，\n按「儲存並測試」。',40.0,43.3,'只要做這一次。');say(s,'看到「連線成功」，\n就完成了。',43.5,46.5);say(s,'未發表的研究，\n先想一下再送出。',46.8,null,'免費方案傳送的內容，<br>Google 會用來改進產品。');
 const f=el(T.w,'abs',null,{left:'231px',top:'486px',width:'700px',height:'31px',background:'#F1E9DB',paddingLeft:'11px',fontSize:'17px',lineHeight:'31px',color:'#2B2622'});f.className='abs en';f.textContent='AIza••••••••••••••••••••••••';f.style.opacity=0;A(f,40.9,.01,{o:1},'lin',{o:0});type(chars(f),40.9,.7,{step:3,g:1});
 ring(T.w,227,526,104,34,41.9,42.9);T.tap(278,543,42.6);T.show('set_ok',43.2,.25);S(43.25,'chime',1);A(f,43.2,.05,{o:0},'lin');T.cam(43.2,.8,520,540,1.75);ring(T.w,330,586,190,30,44.1,46.4);
 const pw=pos(el(s,'abs'),120,745);pip(pw,230,{look:[[44,7,-3],[47,3,-5]]});A(pw,43.9,.6,{y:0},'back',{y:600});S(43.9,'pop',.7);A(pw,44.6,.16,{y:-46},'out');A(pw,44.76,.5,{y:0},'spring');flip(s,49.6);}
{// 3 read
 const s=zTop(scene('g',49.5,60.8,'cream'),14);step(s,3,'點字、點段',50.2);const T=tablet(s,['read','A_word','A_para']);say(s,'點一個字，\n看中文意思。',50.6,54.6,'查過的字，自動收進生字本。');say(s,'點段落空白處，\n翻譯整段。',54.9,null,'原文留在左邊，隨時對照。');
 T.cam(50.4,1,330,400,1.6);T.tap(111,384,51.9);T.show('A_word',52.1,.2);S(52.15,'pop',.8);T.cam(52.4,1,900,280,1.6);T.cam(55.0,.8,330,400,1.6);T.tap(240,440,56.1);T.show('A_para',56.3,.25);S(56.3,'marker',.7);T.cam(56.6,1,900,330,1.6);T.cam(58.6,1.2,590,410,1);whip(s,zTop(scene('h',60,71.4,'cream'),13),60);}
{// 4 export
 const s=SID('h');step(s,4,'帶走重點',60.4);const T=tablet(s,['set_mark','mark','exp_cite']);A(T.im.mark,0,.01,{o:0},'lin',{o:0});say(s,'喜歡的段落，\n畫成重點。',60.7,64.6);say(s,'點「工具」→ 匯出，\n出處一起帶走。',64.9,null,'APA、Chicago 都可以。<br>送出前，請再核對書目資訊。');
 T.cam(60.6,.9,900,230,1.7);T.show('mark',62.3,.25);S(62.3,'marker',.8);T.cam(62.8,1.1,330,400,1.4);T.cam(64.9,.8,900,200,1.6);ring(T.w,1072,6,54,52,65.6,66.8);T.tap(1098,32,66.4);T.show('exp_cite',67.0,.4,{y:120});S(67,'swish',.8);T.cam(67.2,.9,590,330,1.45);ring(T.w,287,197,606,48,68.2);ring(T.w,366,470,240,32,69.2);flip(s,70.6);}
{// recap
 const s=zTop(bg(scene('i',70.5,75),...hue.mustard),12);[['打開 PDF','#7DA0BE'],['拿一把鑰匙','#9B2F35'],['點字、點段','#5DB35E'],['帶走重點','#FBF0D6']].forEach(([x,c],i)=>{const d=el(s,'abs',`<div class="en" style="font-size:150px;line-height:1;font-weight:600">${i+1}</div><div style="font-size:46px;font-weight:700;margin-top:26px;white-space:nowrap">${x}</div>`,{left:150+i*415+'px',top:'350px',width:'375px',height:'380px',background:c,color:i===1?'#FFF6EC':INK,border:'6px solid '+INK,borderRadius:'22px',padding:'50px 40px'});A(d,71.0+i*.3,.55,{y:0,r:[-2,1.5,-1,2][i],o:1},'back',{y:700,r:14,o:0});S(71+i*.3,'land',.6)});flip(s,73.9,.8);}
endcard(73.8,80.4,'開始讀第一篇吧。',{z:9});
}
