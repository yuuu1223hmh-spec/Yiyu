// 內容不能不見：改名、同步時打字、兩個分頁、同步沒完成
const M=require('./m.js'),L=M.L,m=process.argv[2];const W=(p,t)=>p.waitForTimeout(t),H={'access-control-allow-origin':'*'};
const note=p=>p.evaluate(()=>__pip.doc.note.html),hl=async p=>(await L.meta(p)).hl;
const db=p=>p.evaluate(()=>new Promise(r=>{const q=indexedDB.open('yidu',2);q.onsuccess=()=>{const g=q.result.transaction('notes').objectStore('notes').getAll();g.onsuccess=()=>{r(g.result.map(x=>({key:x.key,html:x.html,t:x.t})));q.result.close()}}}));
const cloud=w=>Object.values(w.acc.A.files).filter(f=>/^note-/.test(f.name)).map(f=>JSON.parse(f.body).html).join('\n');
const dirty=p=>p.evaluate(()=>!!localStorage['yidu:dirty']);
const dev=async(b,w,a)=>{const c=await M.ctx(b,w),p=await M.page(c);if(a){await M.signin(p,a,true);await p.reload();await W(p,300)}return p};
const files=async p=>{await p.evaluate(()=>location.hash='#files');await W(p,400)};
const openRow=async p=>{await files(p);await p.click('#libList .rrow');await p.waitForFunction(()=>__pip.view!=='lib'&&__pip.doc&&__pip.doc.note);await W(p,400)};
const ren=async(p,n)=>{await files(p);await p.click('#libList [data-menu]');await W(p,150);await p.click('#rowMenu [data-m=ren]');await p.fill('#askVal',n);await p.click('#askOk');await W(p,400)};
const has=(s,...x)=>x.every(k=>String(s).includes(k)),count=(s,k)=>String(s).split(k).length-1;
const out=async p=>{await p.evaluate(()=>document.querySelector('#gOut').click());await W(p,400);return p.evaluate(()=>{const o=document.querySelector('#outWarn');return o.hidden?'':o.textContent})};
const pair=async(b,w)=>{const A=await dev(b,w,'A'),B=await dev(b,w,'A');for(const p of [A,B])await L.open(p,'long.txt');await L.type(A,'<div>base</div>');await L.sync(A);await L.sync(B);return[A,B]};
const T={
rename:async b=>{for(const f of ['long.txt','two-col.pdf']){const p=await dev(b,M.world());await L.open(p,f);await p.evaluate(()=>{const k='yidu:meta:'+__pip.doc.key;localStorage[k]=JSON.stringify({hl:{1:'y'},notes:{2:'PARA'},bm:[1],mt:{'h:1':1,'n:2':1,'b:1':1},t:1})});await p.reload();await W(p,300);await L.open(p,f);await L.type(p,'<div>BOOK</div>');
 await ren(p,'我的新名字');await openRow(p);const x=await L.meta(p);L.ok(f+' 改名後重點、段落筆記、書籤、筆記本都在',x.hl.includes(1)&&x.notes[2]=='PARA'&&x.bm.includes(1)&&has(await note(p),'BOOK'),[x,await note(p)]);
 L.ok(f+' 顯示新名字',/我的新名字/.test(await p.innerText('#docTitle')));await L.type(p,'<div>BOOK</div><div>MORE</div>');await ren(p,'再改一次');await openRow(p);L.ok(f+' 再改名、再打開還在',has(await note(p),'BOOK','MORE'));
 await L.open(p,f);L.ok(f+' 用原檔重新開也在',has(await note(p),'MORE'));L.ok(f+' 無程式錯誤',!p.errs.length,p.errs);await p.context().close()}},
// 以前改過名的人：新名字底下已經有另一批重點和筆記，要接回同一份
renold:async b=>{const p=await dev(b,M.world());await L.open(p,'long.txt');await L.mark(p,1);await L.type(p,'<div>BEFORE_RENAME</div>');await ren(p,'NEW');
 await p.evaluate(async()=>{const o=Object.keys(localStorage).find(k=>/^yidu:doc:long/.test(k)),n=o.replace('long.txt','NEW');localStorage[n]=JSON.stringify(['','','','譯文']);localStorage['yidu:meta:'+n]=JSON.stringify({hl:{3:'y'},notes:{4:'AFTER'},bm:[],mt:{'h:3':Date.now(),'n:4':Date.now()},t:Date.now()});
  await new Promise(r=>{const q=indexedDB.open('yidu',2);q.onsuccess=()=>{const t=q.result.transaction(['docs','notes'],'readwrite'),d=t.objectStore('docs');t.objectStore('notes').put({key:n,html:'<div>AFTER_RENAME</div>',t:Date.now(),ink:[],ann:{}});const g=d.getAll();g.onsuccess=()=>{const r=g.result[0];r.key=n;d.put(r)};t.oncomplete=()=>{q.result.close();r()}}})});
 await p.reload();await W(p,400);await openRow(p);let x=await L.meta(p),h=await note(p);L.ok('改名前後的重點都在',x.hl.includes(1)&&x.hl.includes(3)&&x.notes[4]=='AFTER',x);L.ok('改名前後的筆記都在',has(h,'BEFORE_RENAME','AFTER_RENAME'),h);L.ok('改名後的譯文也在',await p.evaluate(()=>__pip.doc.paras[3].zh==='譯文'));
 await L.unmark(p,3);await L.type(p,'<div>BEFORE_RENAME</div>');await openRow(p);await openRow(p);x=await L.meta(p);h=await note(p);L.ok('之後刪掉的不會跑回來，內容不重複',!x.hl.includes(3)&&x.hl.includes(1)&&!has(h,'AFTER_RENAME')&&count(h,'BEFORE_RENAME')==1,[x.hl,h]);L.ok('無程式錯誤',!p.errs.length,p.errs)},
// 改名前後的筆記接好後刪掉一行，另一台第一次打開不能又接回來
renTwo:async b=>{const w=M.world(),A=await dev(b,w,'A'),B=await dev(b,w,'A');await L.open(A,'long.txt');await L.type(A,'<div>KEEP</div>');await ren(A,'NEW');
 await A.evaluate(async()=>{const n=__pip.doc.key.replace('long.txt','NEW'),t=Date.now()+5;localStorage[n]='[]';localStorage['yidu:meta:'+n]=JSON.stringify({hl:{3:'y'},notes:{},bm:[],mt:{'h:3':t},t});await new Promise(r=>{const q=indexedDB.open('yidu',2);q.onsuccess=()=>{const x=q.result.transaction('notes','readwrite');x.objectStore('notes').put({key:n,html:'<div>DELETE_ME</div>',t,ink:[],ann:{}});x.oncomplete=()=>{q.result.close();r()}}})});
 await L.sync(A);await L.sync(B);await openRow(A);L.ok('只靠改名時間也接得回來',has(await note(A),'KEEP','DELETE_ME')&&(await hl(A)).includes(3),await note(A));await L.type(A,'<div>KEEP</div>');await L.sync(A);await L.sync(B);
 const f=t=>B.setInputFiles('#file',L.R+'/docs/long.txt').then(()=>B.waitForFunction(()=>__pip.doc&&__pip.doc.note)).then(()=>W(B,500));await f();const h=await note(B);L.ok('刪掉的內容不會在另一台跑回來',has(h,'KEEP')&&!has(h,'DELETE_ME'),h);await L.sync(B);await L.sync(A);L.ok('也不會同步回來',!has(await note(A),'DELETE_ME'))},
// 兩個分頁：切換文件語言、等 Pip 回答、手寫復原
tabs2:async b=>{const c=await M.ctx(b,M.world()),p=await M.page(c),q=await M.page(c);await p.evaluate(()=>{localStorage['yidu:gkey']='AIzaTEST'});for(const t of [p,q]){await t.reload();await W(t,300)}await L.open(p,'long.txt');
 await p.evaluate(()=>{const k=__pip.doc.key;localStorage[k]=JSON.stringify(['','舊譯文'])});await L.open(p,'long.txt');await L.open(q,'long.txt');await p.evaluate(()=>document.querySelector('[data-tool=lang]').click());await W(q,500);await L.mark(q,2).catch(()=>{});
 L.ok('切換語言後，另一個分頁不留舊譯文',await q.evaluate(()=>__pip.doc.zh===true&&!__pip.doc.paras.some(p=>p.zh)));L.ok('存著的也沒有舊譯文',await q.evaluate(()=>!/舊譯文/.test(localStorage[__pip.doc.key])));
 let go;const gate=new Promise(r=>go=r);let hit=0;await q.route(/generativelanguage/,async r=>{hit++;await gate;return r.abort()});await q.evaluate(()=>{document.querySelector('#askIn').value='Q_TAB2';document.querySelector('#askGo').click()});await W(q,400);
 await p.evaluate(()=>{const n=__pip.doc.note;n.chat=[{r:'u',t:'Q_TAB1'},{r:'a',t:'A_TAB1'}];document.querySelector('#nText').dispatchEvent(new Event('input'))});await W(p,1000);await L.type(q,'<div>TYPED_WAITING</div>');go();await W(q,3500);
 const chat=await q.evaluate(()=>new Promise(r=>{const o=indexedDB.open('yidu',2);o.onsuccess=()=>{const g=o.result.transaction('notes').objectStore('notes').getAll();g.onsuccess=()=>r(JSON.stringify(g.result[0]))}}));L.ok('兩個分頁的問答都留',hit>0&&has(chat,'Q_TAB1','A_TAB1','Q_TAB2','TYPED_WAITING'),[hit,chat.slice(0,300)]);L.ok('無程式錯誤',!p.errs.length&&!q.errs.length,[p.errs,q.errs])},
// 雲端的筆記檔壞了：這台有的另存一份新的，不會一直失敗
broken:async b=>{const w=M.world(),[A,B]=await pair(b,w);const k=Object.keys(w.acc.A.files).find(i=>/^note-/.test(w.acc.A.files[i].name));await L.type(A,'<div>base</div><div>A2</div>');await L.sync(A);w.acc.A.files[k].body='{"key":"yidu';await L.type(B,'<div>base</div><div>B2</div>');await L.sync(B);await W(B,200);L.ok('不會一直顯示未同步',!(await dirty(B)));
 L.ok('這台的筆記有存到雲端',Object.values(w.acc.A.files).some(f=>/^note-/.test(f.name)&&has(f.body,'B2')));await L.sync(A);await L.sync(B);L.ok('兩台最後都有兩份內容',has(await note(A),'A2','B2')&&has(await note(B),'A2','B2'),[await note(A),await note(B)])},
// 同名的兩份 PDF 分開之後，換一台裝置、從清單移除再打開，都要找到自己的筆記
twins2:async b=>{const w=M.world(),A=await dev(b,w,'A'),B=await dev(b,w,'A');const pdf=async(p,x)=>{await p.setInputFiles('#file',{name:'scan.pdf',mimeType:'application/pdf',buffer:Buffer.concat([require('fs').readFileSync(L.R+'/docs/scan.pdf'),Buffer.from(x)])});await W(p,1500)};
 await pdf(A,'');await L.type(A,'<div>WEEK1</div>');await ren(A,'第一週');await pdf(A,'\n%2\n');await L.type(A,'<div>WEEK2</div>');await L.sync(A);await L.sync(B);await pdf(B,'\n%2\n');let h=await note(B);L.ok('另一台打開第二份，是自己的筆記',has(h,'WEEK2')&&!has(h,'WEEK1'),h);await pdf(B,'');h=await note(B);L.ok('另一台打開第一份也是',has(h,'WEEK1')&&!has(h,'WEEK2'),h);
 await files(A);await A.locator('#libList .rrow',{hasText:'第一週'}).locator('[data-menu]').click();await A.click('#rowMenu [data-m=del]');await A.click('#rowMenu [data-m=del]');await W(A,400);await pdf(A,'');h=await note(A);L.ok('移除後再打開，筆記還在',has(h,'WEEK1')&&!has(h,'WEEK2'),h)},
// 剛收到別的分頁的通知就開始打字，然後馬上切走：兩邊都要在
quick:async b=>{const c=await M.ctx(b,M.world()),p=await M.page(c),q=await M.page(c);await L.open(p,'long.txt');await L.type(p,'<div>base</div>');await L.open(q,'long.txt');await W(q,300);
 await q.evaluate(()=>{const g=IDBObjectStore.prototype.get;let once=1;IDBObjectStore.prototype.get=function(k){const r=g.call(this,k);if(once&&this.name==='notes'&&this.transaction.mode==='readonly'){once=0;const n=document.querySelector('#nText');n.innerHTML='<div>base</div><div>TAB2</div>';n.dispatchEvent(new Event('input'));window.__typed=1}return r}});
 await L.type(p,'<div>base</div><div>TAB1</div>');await q.waitForFunction(()=>window.__typed);await q.evaluate(()=>dispatchEvent(new Event('pagehide')));await W(q,900);await p.reload();await L.open(p,'long.txt');const h=await note(p);L.ok('兩個分頁的內容都在',has(h,'TAB1','TAB2'),h)},
// 合併時的標題：標對來源；和標題打在同一行的字不能丟
titles:async b=>{const c=await M.ctx(b,M.world()),p=await M.page(c);await L.open(p,'long.txt');await L.type(p,'<div>MINE</div>');const [d]=await Promise.all([p.waitForEvent('download'),p.evaluate(()=>document.querySelector('#bkExp').click())]);const j=JSON.parse(require('fs').readFileSync(await d.path()));
 const imp=async(q,html,t)=>{const x=JSON.parse(JSON.stringify(j));x.notesData[0].html=html;x.notesData[0].t=t;await q.setInputFiles('#bkFile',{name:'b.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(x))});await W(q,1000);return note(q)};
 const mk=async(html,t)=>{const q=await M.page(await M.ctx(b,M.world()));await L.open(q,'long.txt');await W(q,300);await imp(q,html,t);return q};const now=Date.now();
 let q=await mk('<div>MINE</div>',now-9e5),r=await imp(q,'<div>BAK</div>',now-5e5);L.ok('備份比較新：原本的標成匯入前',/BAK.*匯入前的筆記.*MINE/.test(r)&&!/備份裡/.test(r),r);
 q=await mk('<div>MINE</div>',now-5e5);r=await imp(q,'<div>BAK</div>',now-9e5);L.ok('備份比較舊：標成備份裡的',/MINE.*備份裡的筆記.*BAK/.test(r),r);
 q=await mk('<div><b>備份裡的筆記（12/25 上午10:00）</b>COMMENT</div><div><b>改名後的筆記（12/25 上午10:00）</b></div>',now-9e5);r=await imp(q,'<div>BAK</div>',now-5e5);L.ok('標題同一行的字還在，空標題不重複',has(r,'COMMENT')&&!has(r,'改名後的筆記'),r)},
// 兩份不同的文件：一份改成另一份的名字，內容不能混
renmix:async b=>{const p=await dev(b,M.world());const f=(n,t)=>p.setInputFiles('#file',{name:n,mimeType:'text/plain',buffer:Buffer.from(t)}).then(()=>p.waitForFunction(n=>__pip.doc&&__pip.doc.name===n&&__pip.doc.note,n)).then(()=>W(p,400));
 await f('one.txt','Apples grow on trees.\n\nRivers run to the sea.');await L.type(p,'<div>NOTE_ONE</div>');await f('two.txt','Totally different text.\n\nNothing alike here.');await L.type(p,'<div>NOTE_TWO</div>');await ren(p,'one.txt');await openRow(p);const h=await note(p);L.ok('改成同名也不會混到別份的筆記',has(h,'NOTE_TWO')&&!has(h,'NOTE_ONE'),h);
 // 那一份已經從清單移除（筆記會保留），也不能混進來
 const q=await dev(b,M.world()),g=(n,t)=>q.setInputFiles('#file',{name:n,mimeType:'text/plain',buffer:Buffer.from(t)}).then(()=>q.waitForFunction(n=>__pip.doc&&__pip.doc.name===n&&__pip.doc.note,n)).then(()=>W(q,400));
 await g('one.txt','Apples grow on trees.\n\nRivers run to the sea.');await L.type(q,'<div>NOTE_ONE</div>');await files(q);await q.click('#libList [data-menu]');await q.click('#rowMenu [data-m=del]');await q.click('#rowMenu [data-m=del]');await W(q,300);await g('two.txt','Totally different text.\n\nNothing alike here.');await L.type(q,'<div>NOTE_TWO</div>');await ren(q,'one.txt');await openRow(q);const z=await note(q);L.ok('改成已移除文件的名字也不會混',has(z,'NOTE_TWO')&&!has(z,'NOTE_ONE'),z)},
// 同步正在下載筆記時打的字
typing:async b=>{for(const wait of [900,0]){const w=M.world(),[A,B]=await pair(b,w);await L.type(A,'<div>base</div><div>FROM_PC</div>');await L.sync(A);
 let hit=0,go;const gate=new Promise(r=>go=r),seen=new Promise(r=>{B.context().route(/drive\/v3\/files\/[^?]+\?alt=media/,async q=>{const id=new URL(q.request().url()).pathname.split('/files/')[1];if(!hit&&/^note-/.test(w.acc.A.files[id].name)){hit=1;r();await gate}return q.fallback()})});
 const s=L.sync(B);await seen;await B.evaluate(()=>{const n=document.querySelector('#nText');n.innerHTML='<div>base</div><div>TYPED</div>';n.dispatchEvent(new Event('input'))});await W(B,wait);go();await s;await W(B,1200);const n=wait?'已存好':'還沒存好';
 L.ok('同步途中打的字還在（'+n+'）',has((await db(B)).map(x=>x.html).join(),'TYPED')&&has(await note(B),'TYPED'),await note(B));await L.sync(B);await L.sync(A);await L.sync(B);const x=await note(A),y=await note(B);L.ok('兩台和雲端都有兩份內容（'+n+'）',[x,y,cloud(w)].every(z=>has(z,'FROM_PC','TYPED')),{x,y});await A.context().close();await B.context().close()}},
// 同一份文件開兩個分頁
tabs:async b=>{const c=await M.ctx(b,M.world()),p=await M.page(c),q=await M.page(c);await L.open(p,'long.txt');await L.open(q,'long.txt');
 await L.mark(p,1);await L.type(p,'<div>TAB1</div>');await W(q,300);L.ok('另一個分頁馬上看到',(await hl(q)).includes(1)&&has(await note(q),'TAB1'),await note(q));await L.mark(q,3);await L.unmark(q,1);await L.type(q,(await note(q))+'<div>TAB2</div>');await W(p,300);
 let x=await hl(p),h=await note(p);L.ok('兩個分頁輪流改，都是最新的',x.includes(3)&&!x.includes(1)&&has(h,'TAB1','TAB2'),[x,h]);
 // 兩邊同時打字：都還沒存就各自改
 await Promise.all([p,q].map((t,i)=>t.evaluate(i=>{const n=document.querySelector('#nText');n.innerHTML+='<div>SAME_TIME_'+i+'</div>';n.dispatchEvent(new Event('input'))},i)));await W(p,1600);h=(await db(p)).map(x=>x.html).join();L.ok('同時打字兩份都留',has(h,'SAME_TIME_0','SAME_TIME_1','TAB1','TAB2'),h);L.ok('共同內容不重複',count(h,'TAB1')==1,h);
 await p.reload();await L.open(p,'long.txt');L.ok('重開後都在',has(await note(p),'SAME_TIME_0','SAME_TIME_1')&&(await hl(p)).includes(3));
 const add=(t,k)=>t.evaluate(k=>{const d=JSON.parse(localStorage['yidu:dict']||'{}');d[k]={lemma:k,senses:['字'],t:Date.now()};localStorage['yidu:dict']=JSON.stringify(d)},k);
 await add(p,'alpha');await add(p,'beta');await q.evaluate(()=>location.hash='#words');await W(q,400);L.ok('另一個分頁的生字本有新字',has(await q.innerText('#words'),'alpha','beta'));L.ok('無程式錯誤',!p.errs.length&&!q.errs.length,[p.errs,q.errs])},
// 電腦開兩個分頁，另一個分頁把手機的筆記同步進來
tabsync:async b=>{const w=M.world(),c=await M.ctx(b,w),p=await c.newPage();p.setDefaultTimeout(7000);
 // 這個分頁收不到通知（例如被瀏覽器暫停），一直停在舊畫面
 await p.addInitScript(()=>{delete window.BroadcastChannel;window.BroadcastChannel=undefined});await p.goto('http://localhost:'+M.P+'/#desk');await M.signin(p,'A',true);await p.reload();const ph=await dev(b,w,'A');await L.open(p,'long.txt');await L.type(p,'<div>base</div>');await L.sync(p);await L.open(ph,'long.txt');await L.sync(ph);
 const q=await M.page(c);await L.open(q,'paper.txt');await L.type(ph,'<div>base</div><div>FROM_PHONE</div>');await L.sync(ph);await L.sync(q);L.ok('舊分頁還停在舊畫面',!has(await note(p),'FROM_PHONE'));
 await L.type(p,'<div>base</div><div>PC_MORE</div>');await L.sync(p);await L.sync(ph);await L.sync(p);const x=[await note(p),await note(ph),cloud(w)];L.ok('手機的筆記沒被舊分頁蓋掉',x.every(z=>has(z,'FROM_PHONE','PC_MORE')),x)},
// 同步途中又改了東西
late:async b=>{const w=M.world(),p=await dev(b,w,'A');await L.open(p,'long.txt');await L.mark(p,1);await L.sync(p);await W(p,300);let go,hit=0;const gate=new Promise(r=>go=r),seen=new Promise(r=>{p.context().route(/upload\/drive/,async q=>{if(!hit){hit=1;r();await gate}return q.fallback()})});
 const t0=await p.evaluate(()=>{const t=localStorage['yidu:lastsync'];document.querySelector('#gSync').click();return t});await seen;await L.mark(p,3);go();/* 只等被擋住的這一次同步結束，不管它是按的還是自動開始的 */await p.waitForFunction(t=>localStorage['yidu:lastsync']!==t,t0);await W(p,200);L.ok('同步途中的修改仍標示未同步',await dirty(p));L.ok('登出會警告',/還有變更沒同步/.test(await out(p)));await p.click('#dlgOut [data-close]');await W(p,8500);
 L.ok('會自己再同步一次',!(await dirty(p))&&Object.values(M.sj(w,'A').docs).some(d=>d.meta.hl[3]));L.ok('都同步好就不警告',!/還有變更沒同步/.test(await out(p)));w.log.length=0;await W(p,7000);L.ok('沒有修改就不會一直同步',!w.log.length,w.log)},
// 筆記下載失敗
fail:async b=>{const w=M.world(),[A,B]=await pair(b,w);await L.type(A,'<div>base</div><div>ON_A</div>');await L.sync(A);await L.type(B,'<div>base</div><div>ONLY_B</div>');let on=true;
 await B.context().route(/drive\/v3\/files\/[^?]+\?alt=media/,async r=>{const id=new URL(r.request().url()).pathname.split('/files/')[1];if(on&&/^note-/.test(w.acc.A.files[id].name))return r.fulfill({status:500,headers:H,body:'{}'});return r.fallback()});
 await B.evaluate(()=>document.querySelector('#gSync').click());await W(B,1500);const t=await L.toast(B);L.ok('沒同步到就不說已同步',!/^已同步/.test(t||''),t);L.ok('畫面寫還沒同步',await dirty(B)&&/還沒同步|沒同步/.test(await B.textContent('#meSync')),await B.textContent('#meSync'));L.ok('登出會警告',/還有變更沒同步/.test(await out(B)));await B.click('#dlgOut [data-close]');
 on=false;await L.sync(B);await L.sync(A);L.ok('恢復後補上，兩份都在',[cloud(w),await note(A),await note(B)].every(z=>has(z,'ON_A','ONLY_B')),cloud(w))}
};
L.run(async b=>{await T[m](b)});
