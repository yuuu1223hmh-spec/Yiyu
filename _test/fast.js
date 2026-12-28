// 首頁加速：畫面先出來、PDF／Word 元件晚點才到時，開檔和筆記都要正常
const M=require('./m.js'),L=M.L,http=require('http'),fs=require('fs'),path=require('path'),m=process.argv[2];const W=(p,t)=>p.waitForTimeout(t);
const slow=async(c)=>{let go;const g=new Promise(r=>go=r);await c.route(/cdnjs\.cloudflare\.com/,async r=>{await g;return r.fallback()});return go};
const page=async(c,h)=>{const p=await c.newPage();p.setDefaultTimeout(9000);p.errs=[];p.on('pageerror',e=>p.errs.push(e.message.slice(0,200)));await p.goto('http://localhost:'+M.P+'/'+(h||'#desk'),{waitUntil:'commit'});await p.waitForFunction(()=>window.__pip);return p};
const put=(p,f)=>p.setInputFiles('#file',L.R+'/docs/'+f),name=p=>p.evaluate(()=>__pip.doc&&__pip.doc.name),note=p=>p.evaluate(()=>__pip.doc.note.html);
const ready=(p,n)=>p.waitForFunction(n=>__pip.doc&&__pip.doc.name===n&&__pip.doc.note,n).then(()=>W(p,400));
const T={
slow:async b=>{const c=await M.ctx(b,M.world()),go=await slow(c),p=await page(c);await put(p,'two-col.pdf');await W(p,500);
 L.ok('元件還沒好：顯示正在開啟，不報錯',await p.evaluate(()=>!document.querySelector('#loading').hidden&&!__pip.doc&&document.querySelector('#toast').hidden));go();await ready(p,'two-col.pdf');L.ok('元件一到就自動打開',await p.evaluate(()=>__pip.doc.paras.length>3));
 await L.type(p,'<div>AFTER_WAIT</div>');await put(p,'paper.docx');await ready(p,'paper.docx');await put(p,'two-col.pdf');await ready(p,'two-col.pdf');L.ok('筆記照常保存',/AFTER_WAIT/.test(await note(p)));L.ok('無程式錯誤',!p.errs.length,p.errs)},
swap:async b=>{const c=await M.ctx(b,M.world()),go=await slow(c),p=await page(c);await put(p,'long.txt');await ready(p,'long.txt');L.ok('文字檔不用等元件',true);await L.type(p,'<div>TEXT_NOTE</div>');
 await put(p,'two-col.pdf');await W(p,300);await L.type(p,'<div>TEXT_NOTE</div><div>WHILE_WAITING</div>');await put(p,'paper.docx');await W(p,300);go();await ready(p,'paper.docx');await W(p,1200);L.ok('等待中又開別份：以最後開的為準',await name(p)==='paper.docx',await name(p));L.ok('新文件沒有混到別份的筆記',!/TEXT_NOTE/.test(await note(p)));
 await put(p,'long.txt');await ready(p,'long.txt');L.ok('等待時寫的筆記還在',/TEXT_NOTE.*WHILE_WAITING/.test(await note(p)),await note(p));L.ok('無程式錯誤',!p.errs.length,p.errs)},
// 等元件時離開：那一頁要能用，檔案不會之後自己跳出來
leave:async b=>{for(const h of ['settings','files','words','home','desk']){const c=await M.ctx(b,M.world()),go=await slow(c),p=await page(c);await p.evaluate(h=>location.hash=h==='desk'?'#files':'#desk',h);await W(p,300);await p.setInputFiles('#file',L.R+'/docs/two-col.pdf');await W(p,300);await p.evaluate(h=>location.hash='#'+h,h);await W(p,500);L.ok(h+' 沒有被「正在開啟」蓋住',await p.evaluate(()=>document.querySelector('#loading').hidden));go();await W(p,1500);L.ok(h+' 檔案沒有自己跳出來',await p.evaluate(h=>!__pip.doc&&location.hash==='#'+h,h),await p.evaluate(()=>location.hash));
 await p.setInputFiles('#file',L.R+'/docs/two-col.pdf');await ready(p,'two-col.pdf');L.ok(h+' 之後再開正常',!p.errs.length,p.errs);await c.close()}},
// 提早看完整影片：背景影片不搶網路，關掉後再播
film:async b=>{const c=await M.ctx(b,M.world()),go=await slow(c),p=await page(c,'#home');const src=()=>p.evaluate(()=>document.querySelector('#lp-ov').getAttribute('src'));await p.click('#lp-full');await W(p,200);go();await W(p,800);L.ok('看影片時不下載背景影片',!(await src()));await p.click('#lp-cl');await W(p,500);L.ok('關掉後背景影片會載入',/open-/.test(await src()),await src());L.ok('無程式錯誤',!p.errs.length,p.errs)},
fail:async b=>{const c=await M.ctx(b,M.world());await c.route(/cdnjs\.cloudflare\.com/,r=>r.abort());const p=await page(c);await put(p,'two-col.pdf');await p.waitForFunction(()=>!document.querySelector('#toast').hidden);L.ok('元件下載失敗會說明，不會一直轉',await p.evaluate(()=>/元件沒有載入/.test(document.querySelector('#toast').textContent)&&document.querySelector('#loading').hidden),await p.innerText('#toast'));await put(p,'long.txt');await ready(p,'long.txt');L.ok('文字檔照樣能開',true)},
// 網頁只下載到一半：首頁要先出現，這時按的按鈕要等程式好了才執行
early:async b=>{const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),cut=html.indexOf('<section id="lp-wd"');if(cut<0)throw Error('找不到切點');const wait=[];
 const s=http.createServer((q,r)=>{const f=new URL(q.url,'http://x').pathname;if(f==='/'){r.writeHead(200,{'content-type':'text/html; charset=utf-8'});r.write(html.slice(0,cut));wait.push(()=>r.end(html.slice(cut)));return}const x=path.join(__dirname,'..',path.normalize(f));if(fs.existsSync(x)&&fs.statSync(x).isFile()){r.writeHead(200);return fs.createReadStream(x).pipe(r)}r.writeHead(404);r.end()});
 await new Promise(r=>s.listen(0,r));const u='http://localhost:'+s.address().port+'/';try{
 const open=async(h,theme)=>{const c=await M.ctx(b,M.world());if(theme)await c.addInitScript(()=>localStorage.setItem('yidu:theme','dark'));const p=await c.newPage();p.setDefaultTimeout(9000);p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));wait.length=0;await p.goto(u+(h||''),{waitUntil:'commit'});await W(p,900);return p};
 let p=await open('',1);L.ok('還沒下載完就看得到首頁',await p.locator('#lp-hero h1').isVisible()&&await p.evaluate(()=>!window.__pip));L.ok('主題先套用',await p.evaluate(()=>document.documentElement.dataset.theme==='dark'));
 await p.click('#lp-hero .lp-go[href="#desk"]');wait.forEach(f=>f());await p.waitForFunction(()=>window.__pip);await W(p,500);L.ok('提早按的按鈕，程式好了就執行',await p.evaluate(()=>location.hash==='#desk'&&document.querySelector('#landView').hidden),await p.evaluate(()=>location.hash));L.ok('沒有留下暫時畫面',await p.evaluate(()=>!document.body.classList.contains('early')));L.ok('無程式錯誤',!p.errs.length,p.errs);
 p=await open('#settings');L.ok('直接開設定頁不會先閃首頁',!(await p.locator('#lp-hero h1').isVisible()));wait.forEach(f=>f());await p.waitForFunction(()=>window.__pip);L.ok('設定頁正常',!p.errs.length,p.errs)
 }finally{s.closeAllConnections();s.close()}},
};
L.run(T[m]);
