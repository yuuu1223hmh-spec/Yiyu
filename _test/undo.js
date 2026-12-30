// 段落筆記草稿、刪除後復原、手機按鈕大小
const L=require('./lib.js');const mode=process.argv[2],port=L.P;
const draft=async(p,i,t)=>{await L.pop(p,i);await p.locator('#pop [data-a=note]').click();await p.fill('#noteIn',t)};
const val=p=>p.evaluate(()=>{const t=document.querySelector('#pop:not([hidden]) #noteIn');return t?t.value:null});
const undo=p=>p.locator('#undo button').click({timeout:1500}).then(()=>true,()=>false);
const bar=p=>p.evaluate(()=>{const u=document.querySelector('#undo');return u&&!u.hidden?u.innerText.replace(/\s+/g,' '):null});
const seed=async p=>{await p.evaluate(()=>{const t=Date.now()-864e5,w=(l,k)=>({lemma:l,ipa:'',pos:'名詞',senses:['意思'+l],note:'',src:'od',t:t+k});localStorage.setItem('yidu:dict',JSON.stringify({apple:w('apple',3),banana:w('banana',2),cherry:w('cherry',1)}));localStorage.setItem('yidu:srs',JSON.stringify({banana:{iv:7,due:Date.now()+6e8,r:t,n:3}}))});await p.reload();await p.evaluate(()=>location.hash='#words');await p.waitForSelector('.wrow')};
const del=(p,w)=>p.locator('.wrow',{hasText:w}).locator('[data-keys]').click();
const words=p=>p.evaluate(()=>[...document.querySelectorAll('.wrow .wtop b')].map(b=>b.textContent));
const stored=p=>p.evaluate(()=>({d:Object.keys(JSON.parse(localStorage['yidu:dict'])).sort(),w:JSON.parse(localStorage['yidu:wdel']||'{}'),s:JSON.parse(localStorage['yidu:srs']||'{}')}));
const T={
draft:async b=>{const p=await L.dev(b,port);await L.open(p,'long.txt');
 await draft(p,1,'寫到一半');await p.locator('#pop [data-a=close]').click();L.ok('離開時說一聲',/草稿/.test(await L.toast(p)||''));await L.pop(p,1);L.ok('按叉叉，草稿還在',await val(p)==='寫到一半',await val(p));
 await p.keyboard.press('Escape');await L.pop(p,1);L.ok('按 Esc，草稿還在',await val(p)==='寫到一半',await val(p));
 if(await val(p)==null){await p.keyboard.press('Escape');await draft(p,1,'寫到一半')}
 await L.pop(p,3);L.ok('草稿不會跑到別段',await val(p)===null,await val(p));await p.keyboard.press('Escape');
 await L.pop(p,1);L.ok('點別段再回來，草稿還在',await val(p)==='寫到一半',await val(p));
 L.ok('還沒按儲存，不算正式筆記',!(await L.meta(p)).notes[1]);
 await p.reload();await p.evaluate(()=>location.hash='#desk');await p.waitForTimeout(300);await L.open(p,'long.txt');await L.pop(p,1);L.ok('重新整理後草稿還在',await val(p)==='寫到一半',await val(p));
 if(await val(p)==null){await p.locator('#pop [data-a=note]').click();await p.fill('#noteIn','寫到一半')}
 await p.locator('#pop [data-a=notecancel]').click();L.ok('取消後編輯框關掉',await val(p)===null);await L.pop(p,1).catch(()=>{});await p.keyboard.press('Escape');await L.pop(p,1);L.ok('取消後草稿不再出現',await val(p)===null,await val(p));
 await p.keyboard.press('Escape');await draft(p,1,'第二次');await p.locator('#pop [data-a=notecancel]').click();L.ok('取消後可以復原',await undo(p));await p.waitForTimeout(150);L.ok('復原後草稿回來',await val(p)==='第二次',await val(p));
 if(await val(p)!=null)await p.locator('#pop [data-a=notesave]').click();L.ok('儲存後變成正式筆記',(await L.meta(p)).notes[1]==='第二次',(await L.meta(p)).notes);
 await p.keyboard.press('Escape');await L.pop(p,1);L.ok('儲存後沒有留下草稿',await val(p)===null&&!(await p.evaluate(()=>Object.keys(localStorage).some(k=>k.startsWith('yidu:nd:')))));
 L.ok('無程式錯誤',!p.errs.length,p.errs)},
both:async b=>{const c=L.drive(),A=await L.dev(b,port,c),B=await L.dev(b,port,c);await L.open(A,'long.txt');await L.open(B,'long.txt');
 await L.note(A,2,'原本');await L.sync(A);await L.sync(B);await L.pop(A,2);await A.locator('#pop [data-a=note]').click();await A.fill('#noteIn','原本，A 的草稿');await A.keyboard.press('Escape');
 await L.note(B,2,'B 後來改的');await L.sync(B);await L.sync(A);await L.pop(A,2);L.ok('同步後 A 的草稿還在',await val(A)==='原本，A 的草稿',await val(A));
 if(await val(A)==null){await A.locator('#pop [data-a=note]').click();await A.fill('#noteIn','原本，A 的草稿')}
 await A.locator('#pop [data-a=notesave]').click();const n=(await L.meta(A)).notes[2];L.ok('儲存舊草稿不會蓋掉另一台的筆記',/B 後來改的/.test(n)&&/A 的草稿/.test(n),n);
 await L.sync(A);await L.sync(B);L.ok('另一台也是兩份都在',(await L.meta(B)).notes[2]===n,(await L.meta(B)).notes)},
note:async b=>{const c=L.drive(),A=await L.dev(b,port,c),B=await L.dev(b,port,c);await L.open(A,'long.txt');await L.open(B,'long.txt');await L.note(A,2,'留著我');await L.sync(A);await L.sync(B);
 await L.pop(A,2);await A.locator('#pop [data-a=note]').click();await A.locator('#pop [data-a=notedel]').click();L.ok('刪除後有提示',/已刪除/.test(await bar(A)||''),await bar(A));L.ok('真的刪了',!(await L.meta(A)).notes[2]);
 await L.sync(A);await L.sync(B);L.ok('刪除有同步',!(await L.meta(B)).notes[2]);L.ok('同步的提示不會蓋掉復原',await undo(A));L.ok('復原後筆記回來',(await L.meta(A)).notes[2]==='留著我');
 await L.sync(A);await L.sync(B);await L.sync(A);L.ok('復原後同步，兩台都有',(await L.meta(A)).notes[2]==='留著我'&&(await L.meta(B)).notes[2]==='留著我',[(await L.meta(A)).notes,(await L.meta(B)).notes]);
 // 清空後儲存也是刪除；換到別份文件才按復原
 await L.pop(A,2).catch(()=>{});if(await A.locator('#pop [data-a=note]').count()===0)await L.pop(A,2);await A.locator('#pop [data-a=note]').click();await A.fill('#noteIn','');await A.locator('#pop [data-a=notesave]').click();const k=await A.evaluate(()=>__pip.doc.key);
 await A.evaluate(()=>location.hash='#desk');await L.open(A,'paper.txt');L.ok('換文件後還能復原',await undo(A));const s=await A.evaluate(k=>[JSON.parse(localStorage['yidu:meta:'+k]).notes,__pip.doc.meta.notes],k);L.ok('回到原本那份，別份不受影響',s[0][2]==='留著我'&&!Object.keys(s[1]).length,s);
 L.ok('無程式錯誤',!A.errs.length&&!B.errs.length,[A.errs,B.errs])},
word:async b=>{const p=await L.dev(b,port);await seed(p);const w0=await words(p);await del(p,'banana');L.ok('刪除後有提示',/已刪除/.test(await bar(p)||''),await bar(p));L.ok('真的刪了',!(await stored(p)).d.includes('banana'));
 L.ok('按得到復原',await undo(p));let s=await stored(p);L.ok('字和順序都回來',JSON.stringify(await words(p))===JSON.stringify(w0),await words(p));L.ok('刪除紀錄拿掉，複習進度還在',!s.w.banana&&s.s.banana&&s.s.banana.iv===7,s);
 await del(p,'banana');await del(p,'cherry');L.ok('連刪兩個，提示寫 2 個',/2/.test(await bar(p)||''),await bar(p));await undo(p);s=await stored(p);L.ok('一次全部復原',s.d.length===3,s.d);
 await del(p,'apple');await p.waitForTimeout(6500);L.ok('6.5 秒還在',!!(await bar(p)));await p.waitForTimeout(2600);L.ok('9 秒後收起來',await bar(p)===null);L.ok('沒按復原就是刪掉',!(await stored(p)).d.includes('apple'));L.ok('無程式錯誤',!p.errs.length,p.errs)},
wsync:async b=>{const c=L.drive(),A=await L.dev(b,port,c);await seed(A);const B=await L.dev(b,port,c);await L.sync(A);await L.sync(B);await A.evaluate(()=>location.hash='#words');await A.waitForSelector('.wrow');await del(A,'banana');await L.sync(A);await L.sync(B);L.ok('刪除有同步到另一台',!(await stored(B)).d.includes('banana'));
 await undo(A);await L.sync(A);await L.sync(B);await L.sync(A);const a=await stored(A),d=await stored(B);L.ok('同步後才復原，兩台都有',a.d.includes('banana')&&d.d.includes('banana'),[a.d,d.d]);L.ok('複習進度還在',a.s.banana.iv===7&&d.s.banana.iv===7)},
move:async b=>{const p=await L.dev(b,port);await L.open(p,'long.txt');await draft(p,1,'我的草稿');await p.keyboard.press('Escape');
 const files=async()=>{await p.evaluate(()=>location.hash='#files');await p.waitForTimeout(400)},row=async n=>{await files();await p.locator('#libList .rrow',{hasText:n}).click();await p.waitForFunction(()=>__pip.doc&&__pip.doc.note);await p.waitForTimeout(500)};
 await files();await p.locator('#libList .rrow',{hasText:'long.txt'}).locator('[data-menu]').click();await p.click('#rowMenu [data-m=ren]');await p.fill('#askVal','新名字');await p.click('#askOk');await p.waitForTimeout(400);await row('新名字');await L.pop(p,1);L.ok('改名後草稿還在',await val(p)==='我的草稿',await val(p));await p.keyboard.press('Escape');
 // 段落切法變了：把存好的東西改成舊的切法（前面多一段），再打開
 await p.evaluate(()=>new Promise(done=>{const d=__pip.doc,k=d.key,o=k.replace(/\d+$/,'25'),t=['An older first paragraph'].concat(d.paras.map(x=>x.t));for(const x of Object.keys(localStorage))if(x==='yidu:nd:'+k||x===k||x.startsWith('yidu:mig:'))localStorage.removeItem(x);localStorage.setItem('yidu:nd:'+o,JSON.stringify({2:{t:'我的草稿',b:''}}));localStorage.setItem(o,'[]');
  const q=indexedDB.open('yidu',2);q.onsuccess=()=>{const s=q.result.transaction('docs','readwrite').objectStore('docs'),g=s.get(d.rid);g.onsuccess=()=>{s.put({...g.result,id:'old-copy',name:'舊的切法',key:o,texts:t}).onsuccess=()=>{q.result.close();setTimeout(done,200)}}}}));
 await p.reload();await row('新名字');await L.pop(p,1);L.ok('重新分段後，草稿跟著同一段',await val(p)==='我的草稿',[await val(p),await p.evaluate(()=>[__pip.doc.key,Object.entries(localStorage).filter(x=>x[0].startsWith('yidu:nd:'))])]);L.ok('無程式錯誤',!p.errs.length,p.errs)},
more:async b=>{const c=L.drive(),p=await L.dev(b,port,c);await L.open(p,'long.txt');await L.sync(p);
 await draft(p,1,'甲甲');await p.locator('#pop [data-a=notecancel]').click();await p.locator('#pop [data-a=note]').click();await p.fill('#noteIn','乙乙');await undo(p);await p.waitForTimeout(150);const v=await val(p);L.ok('復原時，新打的和舊的草稿都在',/甲甲/.test(v)&&/乙乙/.test(v),v);await p.locator('#noteIn').press('End');await p.keyboard.type('丙');const d=await p.evaluate(()=>Object.entries(localStorage).filter(x=>x[0].startsWith('yidu:nd:')).map(x=>x[1]).join());L.ok('接著打字也不會蓋掉',/甲甲/.test(d)&&/乙乙/.test(d)&&/丙/.test(d),d);await p.keyboard.press('Escape');
 await L.sync(p);await p.evaluate(()=>{localStorage.removeItem('yidu:dirty');document.querySelector('#gOut').onclick()});await p.waitForTimeout(300);L.ok('登出前提醒有草稿',/草稿/.test(await p.innerText('#outWarn').catch(()=>'')),await p.innerText('#outWarn').catch(()=>''));await p.keyboard.press('Escape');
 await p.evaluate(()=>document.querySelector('#wipe').onclick());await p.waitForTimeout(300);L.ok('清除前提醒有草稿',/草稿/.test(await p.innerText('#dlgWipe')));await p.keyboard.press('Escape');
 // 另一個分頁正在同步：它已讀到「刪除」，還沒寫下完成時間
 await seed(p);await p.evaluate(()=>{location.hash='#words'});await p.waitForSelector('.wrow');await del(p,'banana');const w=(await stored(p)).w.banana;const f=Object.values(c.files).find(x=>x.name==='pip-sync.json'),j=JSON.parse(f.body);j.wdel={...j.wdel,banana:w};delete j.words.banana;f.body=JSON.stringify(j);
 await undo(p);await L.sync(p);L.ok('另一個分頁已把刪除送出，復原的字還在',(await stored(p)).d.includes('banana'),await stored(p));L.ok('無程式錯誤',!p.errs.length,p.errs)},
touch:async b=>{const nc=b.newContext.bind(b);for(const [n,v] of [['手機',{width:390,height:844}],['小手機',{width:320,height:568}],['平板',{width:820,height:1180}],['平板橫',{width:1180,height:820}]]){const p=await L.dev({newContext:x=>nc({...x,viewport:v,hasTouch:true,isMobile:true})},port);await L.open(p,'long.txt');await L.pop(p,1);await p.locator('#pop [data-a=note]').click();await p.locator('#pop [data-a=mk]').click();
  const r=await p.evaluate(()=>[...document.querySelectorAll('#pop button')].filter(e=>e.offsetWidth).map(e=>{const q=e.getBoundingClientRect();return[e.textContent,Math.round(q.width),Math.round(q.height),q.left<0||q.right>innerWidth]}));const bad=r.filter(x=>x[1]<44||x[2]<44||x[3]);L.ok(n+' 按鈕至少 44px，沒有超出畫面',r.length>8&&!bad.length,bad);
  const g=await p.evaluate(()=>{const q=[...document.querySelectorAll('#pop .actrow .act')].map(e=>e.getBoundingClientRect());let m=99;for(let i=1;i<q.length;i++){if(q[i].top===q[i-1].top)m=Math.min(m,q[i].left-q[i-1].right);else m=Math.min(m,q[i].top-q[i-1].bottom)}return m});L.ok(n+' 按鈕間隔至少 8px',g>=8,g);await p.screenshot({path:L.T+'/touch-'+v.width+'.png'});
  await p.fill('#noteIn','試試');await p.locator('#pop [data-a=notecancel]').click();const o=await p.evaluate(()=>{const u=document.querySelector('#undo'),q=u&&u.getBoundingClientRect(),z=document.querySelector('#pop').getBoundingClientRect();const e=u&&u.querySelector('button').getBoundingClientRect();return u&&{b:[e.width,e.height],hit:innerWidth<700&&q.bottom>z.top&&q.top<z.bottom,out:q.left<0||q.right>innerWidth||q.top<0}});L.ok(n+' 復原按得到，沒蓋住面板',!!o&&o.b[0]>=44&&o.b[1]>=44&&!o.hit&&!o.out,o);await p.screenshot({path:L.T+'/undo-'+v.width+'.png'});await p.context().close()}
 const p=await L.dev(b,port);await L.open(p,'long.txt');await L.pop(p,1);const h=await p.evaluate(()=>[document.querySelector('#pop .act').offsetHeight,document.querySelector('#pop .x').offsetHeight]);L.ok('電腦維持原樣',h[0]<34&&h[1]===32,h)}};
L.run(b=>T[mode](b));
