// 段落筆記兩台都改、換帳號合併、打開途中返回
const M=require('./m.js'),L=M.L,m=process.argv[2],W=(p,t)=>p.waitForTimeout(t);
const n2=p=>p.evaluate(()=>__pip.doc.meta.notes[2]||''),cnt=(s,x)=>s.split(x).length-1;
const edit=async(p,t)=>{await L.pop(p,2);await p.locator('#pop [data-a=note]').click();await p.fill('#noteIn',t);await p.locator('#pop [data-a=notesave]').click();await W(p,150);await p.keyboard.press('Escape');await W(p,60)};
const del=async p=>{await L.pop(p,2);await p.locator('#pop [data-a=note]').click();await p.locator('#pop [data-a=notedel]').click();await W(p,150);await p.keyboard.press('Escape');await W(p,60)};
const T={
both:async b=>{const c=L.drive(),A=await L.dev(b,L.P,c),B=await L.dev(b,L.P,c);for(const p of [A,B])await L.open(p,'long.txt');const S=async(...x)=>{for(const p of x)await L.sync(p)};
await edit(A,'base');await S(A,B);L.ok('先同步到另一台',await n2(B)==='base',await n2(B));
await edit(A,'from phone');await edit(B,'from laptop');await S(A,B,A);let x=await n2(A),y=await n2(B);L.ok('兩台各改同一段：兩份都留',x===y&&cnt(x,'from phone')===1&&cnt(x,'from laptop')===1,[x,y]);await S(B,A,B);L.ok('再同步幾次不會重複',await n2(A)===x&&await n2(B)===x,await n2(A));
await edit(A,'cleaned up');await S(A,B,A);x=await n2(A);y=await n2(B);L.ok('整理成一份後，舊的不會跑回來',x==='cleaned up'&&y===x,[x,y]);
for(const [p,t] of [[B,'v2'],[A,'v3'],[A,'v4'],[B,'v5']]){await S(p);await edit(p,t);await S(p)}await S(A,B);L.ok('輪流改：只留最新',await n2(A)==='v5'&&await n2(B)==='v5',[await n2(A),await n2(B)]);
await del(A);await S(A,B);L.ok('刪掉會同步，不會復活',!await n2(A)&&!await n2(B),[await n2(A),await n2(B)]);
await edit(A,'again');await S(A,B);await edit(B,'again plus more');await del(A);await S(B,A,B);L.ok('一台改、一台刪：留下改過的',await n2(A)==='again plus more'&&await n2(B)==='again plus more',[await n2(A),await n2(B)]);
await A.reload();await W(A,500);await A.evaluate(()=>{location.hash='#desk'});await L.open(A,'long.txt');L.ok('重新打開還在',await n2(A)==='again plus more');L.ok('無程式錯誤',!A.errs.length&&!B.errs.length,[A.errs,B.errs])},
old:async b=>{ // 舊版留下的資料沒有「從哪個版本改來」：照舊比時間；三台同時改也都留
const c=L.drive(),P=[];for(let i=0;i<3;i++){const p=await L.dev(b,L.P,c);await L.open(p,'long.txt');P.push(p)}const [A,B,C]=P;const plant=(p,t,v)=>p.evaluate(([t,v])=>{const k='yidu:meta:'+__pip.doc.key;const o={bm:[],hl:{},notes:{2:v},mt:{'n:2':t},t};localStorage[k]=JSON.stringify(o);localStorage[__pip.doc.key]=localStorage[__pip.doc.key]||'[]'},[t,v]);
const back=async p=>{await p.reload();await W(p,400);await p.evaluate(()=>{location.hash='#desk'});await L.open(p,'long.txt')};await plant(A,1000,'old A');await plant(B,2000,'old B');await back(A);await back(B);await L.sync(A);await L.sync(B);await L.sync(A);L.ok('舊資料：照舊留較晚的',await n2(A)==='old B'&&await n2(B)==='old B',[await n2(A),await n2(B)]);
await L.sync(C);await edit(A,'one');await edit(B,'two');await edit(C,'three');for(const p of [A,B,C,A,B,C])await L.sync(p);const r=await Promise.all(P.map(n2));L.ok('三台同時改：三份都留、每台一樣',r[0]===r[1]&&r[1]===r[2]&&['one','two','three'].every(x=>cnt(r[0],x)===1),r)},
acct:async b=>{const w=M.world();const mk=async()=>{const c=await M.ctx(b,w);return M.page(c)};const now=Date.now();
// B 帳號：在另一台裝置先放好內容，也刪過東西
const q=await mk();await M.signin(q,'B',true);await q.evaluate(t=>{localStorage['yidu:dict']=JSON.stringify({bword:{lemma:'bword',senses:['乙'],t:t-9e6}});localStorage['yidu:wdel']=JSON.stringify({aword:t-1000})},now);await q.reload();await W(q,400);await L.open(q,'long.txt');await edit(q,'note of B');await L.mark(q,4);await L.mark(q,5);await L.unmark(q,5);await L.sync(q);
// A 帳號：刪過 bword 和同一份文件的重點 4，留著 aword、重點 5、同一段的筆記
const p=await mk();await M.signin(p,'A',true);await p.evaluate(t=>{localStorage['yidu:dict']=JSON.stringify({aword:{lemma:'aword',senses:['甲'],t:t-9e6}});localStorage['yidu:wdel']=JSON.stringify({bword:t})},now);await p.reload();await W(p,400);await L.open(p,'long.txt');await edit(p,'note of A');await L.mark(p,5);await L.mark(p,4);await L.unmark(p,4);
await p.evaluate(()=>{const k='yidu:meta:'+__pip.doc.key,o=JSON.parse(localStorage[k]);o.mt['h:5']=1000;localStorage[k]=JSON.stringify(o);const r=JSON.parse(localStorage['yidu:rdel']||'{}');r['text:long.txt']=Date.now()+5000;localStorage['yidu:rdel']=JSON.stringify(r)});await p.reload();await W(p,400);await p.evaluate(()=>{const r=JSON.parse(localStorage['yidu:rdel']||'{}');delete r['text:long.txt'];r['text:bdoc.txt']=Date.now();localStorage['yidu:rdel']=JSON.stringify(r)});
{const f=Object.values(w.acc.B.files).find(f=>f.name==='pip-sync.json'),j=JSON.parse(f.body);j.recent.push({id:'text:bdoc.txt',kind:'text',name:'bdoc.txt',src:'',time:now-5e6,cloudId:'',folder:'',ft:0,nt:0,added:now-5e6});j.folders={list:[{id:'fb',name:'B folder',t:now-9e6}],del:{fa:now}};f.body=JSON.stringify(j)}
await p.evaluate(t=>{localStorage['yidu:folders']=JSON.stringify({list:[{id:'fa',name:'A folder',t:t-9e6}],del:{fb:t}})},now);
await M.login(p,'B',true);await p.waitForSelector('#dlgAcct:not([hidden])');await p.click('#acctMerge');await W(p,2500);const s=M.sj(w,'B'),d=Object.values(s.docs)[0].meta;
L.ok('舊帳號刪過的字，沒有刪掉新帳號的',!!s.words.bword,Object.keys(s.words));L.ok('新帳號刪過的字，沒有刪掉這台的',!!s.words.aword,Object.keys(s.words));L.ok('文件清單都在',['text:bdoc.txt','text:long.txt'].every(i=>s.recent.some(r=>r.id===i)),s.recent.map(r=>r.id));L.ok('資料夾都在',s.folders.list.length===2,s.folders);
L.ok('重點都在',d.hl[4]!=null&&d.hl[5]!=null,d.hl);L.ok('同一段的筆記兩份都在',cnt(d.notes[2]||'','note of A')===1&&cnt(d.notes[2]||'','note of B')===1,d.notes);
// B 的另一台再同步，也不能刪掉
await L.sync(q);await L.sync(q);const s2=M.sj(w,'B'),d2=Object.values(s2.docs)[0].meta;L.ok('新帳號的另一台同步後，還是都在',!!s2.words.aword&&!!s2.words.bword&&d2.hl[4]!=null&&d2.hl[5]!=null&&cnt(d2.notes[2],'note of A')===1&&cnt(d2.notes[2],'note of B')===1&&s2.folders.list.length===2,[Object.keys(s2.words),d2.hl,d2.notes]);
// 合併完成後，刪除要恢復正常
await p.evaluate(()=>{location.hash='#desk'});await L.open(p,'long.txt');await L.unmark(p,5);await L.sync(p);await L.sync(q);L.ok('合併之後再刪，照常同步',M.sj(w,'B')&&Object.values(M.sj(w,'B').docs)[0].meta.hl[5]==null);L.ok('A 雲端沒被動到',!M.sj(w,'A')||!M.sj(w,'A').words.bword);L.ok('無程式錯誤',!p.errs.length&&!q.errs.length,[p.errs,q.errs])},
back:async b=>{for(const vp of [{width:390,height:844},{width:1280,height:800}]){const nc=b.newContext.bind(b),p=await L.dev({newContext:x=>nc({...x,viewport:vp})},L.P),at=()=>p.evaluate(()=>[document.body.dataset.view,document.querySelector('#loading').hidden,document.querySelector('#docTitle').textContent]);for(const f of ['long80.pdf','paper.docx','two-col.pdf']){await L.open(p,f);await p.evaluate(()=>{location.hash='#files'});await W(p,300)}
for(const ms of [0,30,90,160]){await p.evaluate(()=>[...document.querySelectorAll('.rrow')].find(e=>e.offsetWidth&&/long80/.test(e.textContent)).click());if(ms)await W(p,ms);await p.evaluate(()=>{location.hash='#desk'});await W(p,1300);const a=await at();L.ok(vp.width+' 點開後 '+ms+' 毫秒就返回，論文不會自己打開',a[0]==='home'&&a[1]&&!a[2],a);await p.evaluate(()=>{location.hash='#files'});await W(p,250)}
await p.evaluate(()=>[...document.querySelectorAll('.rrow')].find(e=>e.offsetWidth&&/long80/.test(e.textContent)).click());await p.waitForFunction(()=>__pip.doc&&__pip.doc.name==='long80.pdf'&&__pip.doc.note);L.ok(vp.width+' 之後照常打得開',(await at())[0]==='pdf');L.ok('無程式錯誤',!p.errs.length,p.errs);await p.context().close()}}};
L.run(b=>T[m](b));
