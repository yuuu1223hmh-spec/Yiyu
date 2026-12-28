// 換帳號選「合併」：兩個帳號的內容都要留下，任何一邊的刪除紀錄都不能刪掉另一邊的東西
const M=require('./m.js'),L=M.L,m=process.argv[2];const W=(p,t)=>p.waitForTimeout(t);
const word=(p,ws)=>p.evaluate(ws=>{const d=JSON.parse(localStorage['yidu:dict']||'{}');for(const w of ws)d[w]={lemma:w,senses:['字'],t:Date.now()};localStorage['yidu:dict']=JSON.stringify(d)},ws).then(()=>p.reload()).then(()=>W(p,500));
const delWord=async(p,w)=>{await p.evaluate(()=>location.hash='#words');await W(p,400);await p.locator('#words .wrow',{hasText:w}).locator('[data-keys]').first().click();await W(p,200)};
const delDoc=async(p,n)=>{await p.evaluate(()=>location.hash='#files');await W(p,400);await p.locator('#libList .rrow',{hasText:n}).locator('[data-menu]').click();await W(p,150);await p.click('#rowMenu [data-m=del]');await p.click('#rowMenu [data-m=del]');await W(p,400)};
const dev=async(b,w,a)=>{const p=await M.page(await M.ctx(b,w));await M.signin(p,a,true);await p.reload();await W(p,500);return p};
const ids=j=>j.recent.map(r=>r.id),meta=(j,n)=>Object.entries(j.docs).find(([k])=>k.includes(n))[1].meta;
const join=async p=>{await M.login(p,'B',true);await p.waitForSelector('#dlgAcct:not([hidden])');await p.click('#acctMerge');await p.waitForFunction(()=>document.querySelector('#dlgAcct').hidden);await W(p,2500);await L.sync(p)};
const T={
// 舊帳號（A）刪過的，不能刪掉新帳號（B）的
old:async b=>{const w=M.world(),B=await dev(b,w,'B'),A=await dev(b,w,'A');await word(B,['shared','onlyb']);await L.open(B,'paper.txt');await L.open(B,'long.txt');await L.mark(B,2);await L.note(B,3,'NOTE_B');await L.sync(B);
 await word(A,['shared','onlya']);await L.open(A,'paper.txt');await L.open(A,'long.txt');await L.mark(A,1);await L.mark(A,2);await L.unmark(A,2);await L.note(A,3,'NOTE_A');await L.note(A,3,'');await delWord(A,'shared');await delDoc(A,'paper.txt');await L.sync(A);
 const a0=JSON.stringify(M.sj(w,'A'));await join(A);let j=M.sj(w,'B');L.ok('新帳號的生字還在',!!j.words.shared&&!!j.words.onlyb&&!!j.words.onlya,Object.keys(j.words));L.ok('新帳號的文件還在清單',ids(j).includes('text:paper.txt'),ids(j));let x=meta(j,'long.txt');L.ok('新帳號的重點和段落筆記還在',!!x.hl[2]&&x.notes[3]==='NOTE_B'&&!!x.hl[1],x);
 await L.sync(B);await W(B,300);L.ok('新帳號的另一台也沒少',await B.evaluate(()=>__pip.doc.meta.hl[2]&&__pip.doc.meta.notes[3]==='NOTE_B'&&!!JSON.parse(localStorage['yidu:dict']).shared));L.ok('舊帳號的雲端沒被動到',JSON.stringify(M.sj(w,'A'))===a0);
 // 合併之後才刪的，要照常生效
 await delWord(A,'shared');await L.sync(A);await L.sync(B);L.ok('合併後再刪除仍有效',!M.sj(w,'B').words.shared&&await B.evaluate(()=>!JSON.parse(localStorage['yidu:dict']).shared));L.ok('無程式錯誤',!A.errs.length&&!B.errs.length,[A.errs,B.errs])},
// 反過來：新帳號（B）刪過的，不能刪掉這台（A）的；同一段都有筆記就兩份都留
new:async b=>{const w=M.world(),A=await dev(b,w,'A'),B=await dev(b,w,'B');await word(A,['shared']);await L.open(A,'paper.txt');await L.type(A,'<div>PAPER_A</div>');await L.open(A,'long.txt');await L.mark(A,2);await L.note(A,3,'NOTE_A');await L.note(A,4,'SAME');await L.sync(A);
 await word(B,['shared']);await L.open(B,'paper.txt');await L.open(B,'long.txt');await L.mark(B,2);await L.unmark(B,2);await L.note(B,3,'NOTE_B');await L.note(B,4,'SAME');await delWord(B,'shared');await delDoc(B,'paper.txt');await L.sync(B);
 await join(A);let j=M.sj(w,'B'),x=meta(j,'long.txt');L.ok('這台的生字還在',!!j.words.shared);L.ok('這台的文件還在，雲端清單也有',ids(j).includes('text:paper.txt')&&await A.evaluate(()=>new Promise(r=>{const q=indexedDB.open('yidu',2);q.onsuccess=()=>{const g=q.result.transaction('docs').objectStore('docs').get('text:paper.txt');g.onsuccess=()=>r(!!g.result)}})),ids(j));L.ok('這台的重點還在',!!x.hl[2],x);L.ok('同一段的筆記兩份都留',/NOTE_A/.test(x.notes[3])&&/NOTE_B/.test(x.notes[3]),x.notes);L.ok('一樣的筆記不重複',x.notes[4]==='SAME',x.notes);
 const n=x.notes[3];await L.sync(B);await L.sync(A);await L.sync(B);j=M.sj(w,'B');x=meta(j,'long.txt');L.ok('來回同步後都還在，也沒有越接越長',!!j.words.shared&&!!x.hl[2]&&x.notes[3]===n&&ids(j).includes('text:paper.txt'),[x.notes,ids(j)]);L.ok('無程式錯誤',!A.errs.length&&!B.errs.length,[A.errs,B.errs])},
// 合併的第一次同步失敗，重試時也不能少；另一個開著的分頁也不能把舊的刪除紀錄帶回來
retry:async b=>{const w=M.world(),B=await dev(b,w,'B'),A=await dev(b,w,'A');await L.open(B,'long.txt');await L.mark(B,2);await L.note(B,3,'NOTE_B');await word(B,['shared']);await L.sync(B);
 await word(A,['shared']);await L.open(A,'long.txt');await L.mark(A,2);await L.unmark(A,2);await L.note(A,3,'NOTE_A');await delWord(A,'shared');await L.sync(A);const q=await M.page(A.context());await L.open(q,'long.txt');
 let bad=1;await A.context().route(/upload\/drive/,r=>bad?r.fulfill({status:500,headers:{'access-control-allow-origin':'*'},body:'{}'}):r.fallback());await M.login(A,'B',true);await A.waitForSelector('#dlgAcct:not([hidden])');await A.click('#acctMerge');await W(A,2500);bad=0;await L.sync(A);await L.mark(q,5);await L.sync(q);await W(q,300);
 const j=M.sj(w,'B'),x=meta(j,'long.txt');L.ok('重試後都還在',!!j.words.shared&&!!x.hl[2]&&!!x.hl[5],x);L.ok('段落筆記兩份都留，沒有重複',x.notes[3].split('NOTE_A').length===2&&x.notes[3].split('NOTE_B').length===2,x.notes);L.ok('無程式錯誤',!A.errs.length&&!q.errs.length,[A.errs,q.errs])},
// 其實是同一個帳號（舊版登出過，沒記下是誰）：在別台刪掉的不能跑回來，改過的筆記不能變兩份
self:async b=>{const w=M.world(),P=await dev(b,w,'B'),Q=await dev(b,w,'B');await word(P,['gone','keep']);await L.open(P,'paper.txt');await L.open(P,'long.txt');await L.type(P,'<div>BOOK</div>');await L.mark(P,2);await L.note(P,3,'OLD_TEXT');await L.sync(P);await L.sync(Q);await L.open(Q,'paper.txt');await L.open(Q,'long.txt');await L.sync(Q);await L.sync(P);
 await Q.evaluate(()=>{for(const k of ['glast','gprof','gsigned','gtok','grt'])delete localStorage['yidu:'+k]});await Q.reload();await W(Q,400);
 await delWord(P,'gone');await delDoc(P,'paper.txt');await L.open(P,'long.txt');await L.unmark(P,2);await L.note(P,3,'NEW_TEXT');await L.sync(P);await join(Q);
 const j=M.sj(w,'B'),x=meta(j,'long.txt');L.ok('別台刪掉的生字和文件沒有跑回來',!j.words.gone&&!!j.words.keep&&!ids(j).includes('text:paper.txt'),[Object.keys(j.words),ids(j)]);L.ok('別台取消的重點沒有跑回來',!x.hl[2],x);L.ok('改過的筆記只留新的',x.notes[3]==='NEW_TEXT',x.notes);L.ok('無程式錯誤',!P.errs.length&&!Q.errs.length,[P.errs,Q.errs])},
};
L.run(T[m]);
