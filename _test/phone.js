const L=require('./lib.js');const only=process.argv[2];
const dev=async(b,o={})=>{const nc=b.newContext.bind(b);const w={newContext:x=>nc({...x,viewport:{width:390,height:844},hasTouch:true,isMobile:true,...o})};return L.dev(w,L.P)};
const st=p=>p.evaluate(()=>{const v=document.querySelector('#viewer'),d=__pip.doc,b=document.querySelector('#colBar');const sp=[...document.querySelectorAll('.tl span')].filter(e=>{const r=e.getBoundingClientRect();return r.top>80&&r.bottom<700&&e.textContent.length>3});const vis=sp.filter(e=>{const r=e.getBoundingClientRect();return r.right>0&&r.left<innerWidth});
 return{top:Math.round(v.scrollTop),left:Math.round(v.scrollLeft),pw:Math.round(document.querySelector('.page').getBoundingClientRect().width),fs:vis.length?Math.round(parseFloat(vis[Math.floor(vis.length/2)].style.fontSize)*10)/10:0,cut:vis.filter(e=>{const r=e.getBoundingClientRect();return r.left<-1||r.right>innerWidth+1}).length,vis:vis.length,bar:!b.hidden&&b.innerText.replace(/\s+/g,' '),two:d.col&&d.col.two,head:d.head,z:document.querySelector('#zoomVal').textContent}});
const touch=async(p,seq)=>{const c=await p.context().newCDPSession(p);for(const [t,pts] of seq){await c.send('Input.dispatchTouchEvent',{type:t,touchPoints:pts.map(([x,y],id)=>({x,y,id}))});await p.waitForTimeout(16)}await p.waitForTimeout(600)};
const up=p=>touch(p,[['touchStart',[[200,500]]],...[460,420,380,340,300].map(y=>['touchMove',[[200,y]]]),['touchEnd',[]]]);
const shot=(p,n)=>p.screenshot({path:L.T+'/'+n+'.png'});
const T={
sample:async b=>{const p=await dev(b);await p.evaluate(()=>document.querySelector('button[data-sample]').click());await p.waitForFunction(()=>window.__pip&&__pip.doc&&__pip.doc.paras.length&&document.querySelector('.tl'));await p.waitForTimeout(600);
 let s=await st(p);console.log(s);await shot(p,'p1');L.ok('開啟先看整頁與提示',s.head&&s.pw<=360&&/往上滑/.test(s.bar));
 await up(p);s=await st(p);console.log(s);await shot(p,'p2');L.ok('往上滑放大到左欄',!s.head&&s.fs>=14&&s.cut===0,s.fs);
 const w=await p.evaluate(()=>{const e=[...document.querySelectorAll('.tl span')].find(e=>{const r=e.getBoundingClientRect();return r.top>200&&r.bottom<500&&r.left>5&&r.right<385&&/^[a-z]{6,}/i.test(e.textContent)});const r=e.getBoundingClientRect();return[r.left+12,r.top+r.height/2,e.textContent]});
 await p.touchscreen.tap(w[0],w[1]);await p.waitForTimeout(400);const pt=await p.evaluate(()=>{const q=document.querySelector('#pop');return q.hidden?'':q.innerText.slice(0,40)});L.ok('點單字對得上',pt.toLowerCase().includes(w[2].match(/[a-z]+/i)[0].toLowerCase().slice(0,5)),[w[2].slice(0,20),pt]);await shot(p,'p3');await p.keyboard.press('Escape');
 await p.click('#colNext');await p.waitForTimeout(500);s=await st(p);console.log(s);await shot(p,'p4');L.ok('下一欄到右欄',s.left>300&&s.cut===0);
 await p.click('#colFit');await p.waitForTimeout(500);s=await st(p);L.ok('看整頁',s.pw<=360&&/放大單欄/.test(s.bar),s);await p.click('#colFit');await p.waitForTimeout(500);s=await st(p);L.ok('再放大單欄',s.fs>=14&&s.cut===0);
 /* pinch */
 const at=()=>p.evaluate(()=>{const e=document.elementsFromPoint(200,350).find(e=>e.closest('.tl')&&e.tagName==='SPAN');return e&&e.textContent});const w0=await at();
 await touch(p,[['touchStart',[[180,350],[220,350]]],['touchMove',[[172,350],[228,350]]],['touchMove',[[165,350],[235,350]]],['touchEnd',[]]]);s=await st(p);console.log(w0,'→',await at(),s.z,s.fs);L.ok('雙指放大',s.fs>20);await shot(p,'p5');
 await p.evaluate(()=>document.querySelector('#layBtn').click());await p.waitForTimeout(100);await shot(p,'p6');
 const q=await p.evaluate(()=>document.querySelector('#fitCol').hidden);L.ok('版面選單有放大單欄',!q);
 L.ok('無程式錯誤',!p.errs.length,p.errs)},
long:async b=>{for(const f of ['two-col.pdf','long80.pdf','scan.pdf']){const p=await dev(b);await p.setInputFiles('#file',L.R+'/docs/'+f);await p.waitForFunction(()=>__pip.doc&&__pip.doc.pages&&document.querySelector('.page canvas'),null,{timeout:20000});await p.waitForTimeout(700);let s=await st(p);console.log(f,s);await shot(p,'q_'+f);
 if(f=='long80.pdf'){await p.evaluate(()=>{document.querySelector('#viewer').scrollTop=document.querySelectorAll('.page')[4].offsetTop+100});await p.waitForTimeout(2200);const n=await p.innerText('#docSub');await p.evaluate(()=>location.hash='#desk');await p.waitForTimeout(400);await p.evaluate(()=>location.hash='#read');await p.waitForTimeout(500);L.ok('離開再回來位置不變',(await p.innerText('#docSub'))===n,n);
  await p.setInputFiles('#file',L.R+'/docs/'+f);await p.waitForTimeout(3500);s=await st(p);L.ok('重新開啟回到第 5 頁',/第 5/.test(await p.innerText('#docSub')),[await p.innerText('#docSub'),s.fs])}
 if(f=='two-col.pdf'){if(s.head)await up(p);const seen=[];for(let i=0;i<4;i++){s=await st(p);seen.push([await p.innerText('#docSub'),s.left,s.cut]);if(await p.evaluate(()=>document.querySelector('#colNext').disabled))break;await p.click('#colNext');await p.waitForTimeout(400)}console.log(seen);
  await p.setViewportSize({width:844,height:390});await p.waitForTimeout(700);s=await st(p);L.ok('轉橫向正常',s.pw<=844&&!s.bar,s);await p.setViewportSize({width:390,height:844});await p.waitForTimeout(700);s=await st(p);L.ok('轉回直向恢復單欄',!!s.bar&&s.cut===0,s)}
 L.ok(f+' 無錯誤',!p.errs.length,p.errs)}},
desk:async b=>{const p=await L.dev(b,L.P);await p.setInputFiles('#file',L.R+'/docs/two-col.pdf');await p.waitForFunction(()=>__pip.doc&&document.querySelector('.tl'));await p.waitForTimeout(500);const s=await st(p);L.ok('桌機沒有手機列',!s.bar&&s.z==='100%',s);const w=s.pw;await p.evaluate(()=>document.querySelector('#zoomIn').click());await p.waitForTimeout(300);L.ok('桌機縮放正常',(await st(p)).pw>w);await shot(p,'pd');L.ok('桌機無錯誤',!p.errs.length,p.errs)}};
L.run(async b=>{await T[only](b)});
