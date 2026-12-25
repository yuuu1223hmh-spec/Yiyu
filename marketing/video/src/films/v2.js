// 02 AI 說的，你敢直接抄嗎？ 26.4s
window.SCORE={song:'noir',dur:27.6,bars:['sparse','sparse','night','half','groove','groove','hook','hook','full','break'],final:24,rise:[9.6,21.6],quiet:[[0,2.2,.6]]};
{const s=zTop(scene('a',0,2.75,'dark'),10);
 const h=el(s,'abs',null,{left:'80px',top:'640px',fontSize:'128px',fontWeight:700,lineHeight:1.35,color:'#FFF2DA'},);h.innerHTML='AI 說的，<br>你敢直接<br><span style="color:#F6D23E">抄嗎？</span>';type(chars(h),.15,1.35,{step:1,g:.7});A(h,0,2.6,{s:1.05},'sine',{s:1});S(1.5,'boom',.7);}
{const s=zTop(scene('b',2.3,10.4,'cream'),11);whip(document.getElementById('a'),s,2.3);
 cap(s,'這句摘要，\n有一個地方錯了。',2.75,4.9);cap(s,'點一下小數字，\n回到原文。',5.0,7.1);cap(s,'原文寫的，\n是 27 國。',7.2,null);
 const c=comp(s,`<div class="panel"><div class="dh"><b>全文摘要</b></div><div class="db"><div id="sumOut"><h4>方法與資料</h4><ul><li>合併 2010 至 2024 年、<span class="bad">28 個會員國</span>的歐洲民意調查<button class="srcfn warn">⚠11</button></li></ul></div></div></div>`,360,2.55,PANEL+'.panel{border-radius:8px}.srcfn{font-size:17px!important}');pos(c,80,640);
 A(c,2.9,.7,{y:0,o:1},'back',{y:240,o:0});A(c,5.55,.6,{y:-60,s:.86},'io');A(c,5.55,.6,{o:.35},'out');
 const w=c.$('.srcfn');A(w,3.9,.4,{s:1.5},'back');S(3.9,'chime',.4);A(w,4.3,.3,{s:1.2},'out');
 late(()=>{seek(4.8);const b=boxT(w);tap(s,b.cx,b.cy,5.35);});
 const r=comp(s,DOM.srcwarn,430,2.14,SRC+'.sctx{display:none}.scur .snum{background:var(--hl)}');pos(r,80,790);A(r,5.7,.7,{y:0,o:1},'out5',{y:900,o:0});S(5.7,'swish',.9);
 const q=r.$('.qr.w');A(q,6.2,.4,{s:1,o:1},'back',{s:.8,o:0});S(6.2,'chime',.4);A(q,6.75,.15,{s:1.05},'out');A(q,6.9,.3,{s:1},'back');q.style.transformOrigin='0 50%';
 const cur=r.$('.scur');for(const n of [...cur.childNodes])if(n.nodeType===3&&n.data.includes('twenty-seven')){const [x,y]=n.data.split('twenty-seven');const e=document.createElement('b');e.className='tw';e.textContent='twenty-seven';n.replaceWith(x,e,y)}
 circle(s,{t:7,e:cur.querySelector('.tw')},7.25,{w:7,pad:26,pady:26});S(7.25,'pencil',.6);
 capS(s,'數字對不上，Pip 會標黃提醒你。',7.7,null,{y:1660});
}
{const s=zTop(scene('c',9.6,17.3,'cream'),12);whip(document.getElementById('b'),s,9.6);
 cap(s,'每一句重點，\n都點得回去。',10.0,13.2);cap(s,'對得上的，\n才打勾。',13.4,null);
 const sum=DOM.sum.replace(/<button class="srcfn warn"(.*?)>⚠11</,'<button class="srcfn"$1>11<');
 const p=comp(s,`<div class="panel"><div class="dh"><b>全文摘要</b></div><div class="db"><div id="sumOut">${sum}</div></div></div>`,420,2.18,PANEL);pos(p,80,540);A(p,9.9,.8,{y:0},'out5',{y:300});
 let k=0;p.$$('#sumOut h4,#sumOut li').forEach(e=>{A(e,10.2+k*.12,.45,{o:1,x:0},'out5',{o:0,x:40});if(e.tagName==='LI')S(10.2+k*.12,'tick',.4);k++});
 const f=p.$('.srcfn');A(circle(s,{t:12,e:f,text:1},12.0,{w:6,pad:30,pady:30}),12.9,.2,{o:0});late(()=>{seek(12.2);const b=boxT(f);tap(s,b.cx+6,b.cy+6,12.75)});
 const v=el(s,'abs',null,{width:W+'px',height:H+'px',background:'rgba(244,238,226,.86)'});A(v,13.0,.4,{o:1},'out',{o:0});
 const v2=el(s,'abs',null,{width:'0',height:'0'});cap(v2,'',0,1);
 const r=comp(s,DOM.src,430,2.14,SRC+'.sctx:nth-of-type(n+5){display:none}');pos(r,80,640);A(r,13.05,.7,{y:0,o:1},'back',{y:700,o:0});S(13.05,'swish',.9);
 r.$$('.qr').forEach((q,i)=>{A(q,14.0+i*.45,.45,{o:1,x:0},'back',{o:0,x:-30});S(14+i*.45,'chime',.6)});const u=r.$('.scur');A(u,13.6,.5,{o:1,x:0},'out5',{o:.1,x:24});
 s.querySelectorAll('.head').forEach(h=>h.style.zIndex=5);
}
{const s=zTop(scene('d',16.8,24.9,'dark'),13);iris(s,16.8,W/2,1100,.7);
 cap(s,'AI 幫你讀，',17.15,20.9,{y:300,color:'#FFF2DA',size:112});cap(s,'你自己確認。',18.0,20.9,{y:450,color:'#F6D23E',size:112});
 const pw=pos(el(s,'abs'),330,820);pip(pw,420,{look:[[17.8,-6,4],[18.8,6,4],[19.6,0,-3]]});A(pw,17.1,.8,{y:0},'back',{y:1300});S(17.15,'pop',.8);
 const mk=(x,t,c,g)=>{const d=svg(s,220,220,`<circle cx="110" cy="110" r="92" fill="${c}" stroke="${INK}" stroke-width="9" filter="url(#boil)"/>`+doodle(g,INK,16),{left:x+'px',top:'1420px'});A(d,t,.5,{s:1,o:1,r:0},'back',{s:.2,o:0,r:-40});S(t,'pop',.8)};
 mk(150,19.2,'#7CC57D','M64 114 L98 148 L160 76');mk(710,19.8,'#F6D23E','M108 58 C113 80 106 100 111 122 M107 156 L114 160');
 A(s,20.95,.01,{},'lin');flip(s,21.3,.8);}
endcard(21.2,27.6,'先查證，\n再相信。',{z:12});
