// 平常會遇到的小狀況：舊編碼的文字檔、擋機器人的網頁、很多份文件、第一次用完就斷網
const L=require('./lib.js'),m=process.argv[2],W=(p,t)=>p.waitForTimeout(t),fs=require('fs');
const file=async(p,name,buffer)=>{await p.setInputFiles('#file',{name,mimeType:'text/plain',buffer});await p.waitForFunction(n=>__pip.doc&&__pip.doc.name===n&&__pip.doc.note,name);await W(p,300);return p.evaluate(()=>__pip.doc.paras.map(x=>x.t).join('|'))};
L.run(async b=>{const T={
text:async()=>{const p=await L.dev(b,L.P);let t=await file(p,'big5.txt',Buffer.from('a7daadcca6b32068656c6c6f20776f726c6420a4a4a4e5a448','hex'));L.ok('Big5 的中文不會變亂碼',/我們有/.test(t)&&/hello world/.test(t)&&/中文人/.test(t),t);
t=await file(p,'gbk.txt',Buffer.from('ced2c3c7d3d02068656c6c6f20776f726c6420d6d0cec4c8cb','hex'));L.ok('簡體舊編碼也讀得到',/[我们]{2}/.test(t)&&/中文/.test(t),t);
t=await file(p,'u16.txt',Buffer.concat([Buffer.from([255,254]),Buffer.from('我們 hello world again','utf16le')]));L.ok('記事本存的 Unicode',t==='我們 hello world again',t);
t=await file(p,'win.txt',Buffer.concat([Buffer.from('It is the reader'),Buffer.from([0x92]),Buffer.from('s choice '),Buffer.from([0x96]),Buffer.from(' a caf'),Buffer.from([0xe9]),Buffer.from(' in town.')]));L.ok('英文舊編碼的彎引號',t==='It is the reader’s choice – a café in town.',t);
for(const [n,h] of [['gbq','a1b04869a1b120697420776f726b73a1aa7965732e'],['b5q','a1a74869a1a820697420776f726b73a158796573a14b']]){t=await file(p,n+'.txt',Buffer.from(h,'hex'));L.ok('中文電腦存的英文檔，彎引號正確 '+n,/^“Hi” it works.yes/.test(t),t)}
t=await file(p,'win2.txt',Buffer.concat([Buffer.from([0x93]),Buffer.from('Hello'),Buffer.from([0x94]),Buffer.from(' she said '),Buffer.from([0x97]),Buffer.from(' it'),Buffer.from([0x92]),Buffer.from('s fine'),Buffer.from([0x85])]));L.ok('英文電腦存的仍然正確',t==='“Hello” she said — it’s fine…',t);
t=await file(p,'u8.txt',Buffer.from('\ufeff我們 hello world “fine”.'));L.ok('一般的 UTF-8 不變',t==='我們 hello world “fine”.',t)},
url:async()=>{const p=await L.dev(b,L.P);let body='',mode='';await p.route('https://r.jina.ai/**',r=>mode==='net'?r.abort():r.fulfill({headers:{'access-control-allow-origin':'*'},contentType:'text/plain',body}));
const go=async(u,x)=>{body=x||'';await p.evaluate(()=>{location.hash='#desk';document.querySelector('#toast').textContent=''});await W(p,200);await p.evaluate(()=>document.querySelector('#tileUrl').click());await p.fill('#urlInput',u);await p.click('#urlGo');await W(p,600);return p.evaluate(()=>({v:document.body.dataset.view,t:document.querySelector('#toast').textContent,n:__pip.doc&&__pip.doc.name}))};
const md=(t,b,w='')=>`Title: ${t}\n\nURL Source: https://x.com\n\n${w}Markdown Content:\n${b}`,A='A long normal paragraph about reading habits in many schools. '.repeat(40);
let r=await go('https://x.com/a',md('Just a moment...','Verify you are human by completing the action below. This site needs to review the security of your connection before proceeding.','Warning: Target URL returned error 403: Forbidden\n\n'));L.ok('擋機器人的頁面不會被當成文章',r.v==='home'&&/不讓/.test(r.t)&&/貼上文字/.test(r.t),r);
r=await go('https://x.com/b',md('Not found','Sorry, the page you wanted is not here any more. Try the search box.','Warning: Target URL returned error 404: Not Found\n\n'));L.ok('找不到的網頁會說明',r.v==='home'&&/404|找不到/.test(r.t),r);
r=await go('https://x.com/c',md('Access to schools','Access denied is a phrase that many readers know. '+A,'Warning: Target URL returned error 403: Forbidden\n\n'));L.ok('內容完整的文章照常打開',r.v==='text'&&r.n==='Access to schools',r);
r=await go('https://x.com/d',md('Just a moment of joy','A short poem lives here for you.'));L.ok('標題像、但沒有被擋的短文照常打開',r.v==='text',r);
mode='net';r=await go('https://x.com/e');L.ok('連不上時不出現英文訊息',r.v==='home'&&/連不上/.test(r.t)&&!/Failed/.test(r.t),r);mode='';
r=await go('abc',md('X',A));L.ok('不是網址就先說',/不是有效的網址/.test(r.t)&&r.v==='home',r)},
list:async()=>{const p=await L.dev(b,L.P);for(const n of ['week 10','week 2','week 1','第12章','第3章'])await file(p,n+'.txt',Buffer.from('Some text for '+n+' here.'));await p.evaluate(()=>location.hash='#files');await W(p,300);await p.selectOption('#libSort','name');await W(p,300);
const o=await p.evaluate(()=>[...document.querySelectorAll('#libList .rrow')].map(e=>(e.innerText.match(/week \d+|第\d+章/)||[])[0]));L.ok('依名稱排序，2 在 10 前面',o.indexOf('week 2')<o.indexOf('week 10')&&o.indexOf('第3章')<o.indexOf('第12章'),o);
await p.locator('#libList [data-menu]').first().click();await W(p,150);const a=await p.locator('#rowMenu').isVisible();await p.goBack();await W(p,300);L.ok('開著選單按上一頁，選單會收起來',a&&!await p.locator('#rowMenu').isVisible(),a);
await p.setInputFiles('#bkFile',{name:'x.json',mimeType:'application/json',buffer:Buffer.from('not json')});await W(p,400);const t=await L.toast(p);L.ok('選錯備份檔時用中文說明',/不是 Pip 的備份檔/.test(t),t)},
offline:async()=>{const c=await b.newContext({serviceWorkers:'allow'}),p=await c.newPage();const got=p.waitForResponse(/dict\.json/);await p.goto('http://localhost:'+L.P+'/',{waitUntil:'load'});await got;await W(p,800);
// 正式網站第一次進站：字典先由頁面抓，離線元件之後才裝好
await p.evaluate(()=>navigator.serviceWorker.register('sw.js'));await p.waitForFunction(()=>navigator.serviceWorker.controller);let ok=false;for(let i=0;i<20&&!ok;i++){ok=await p.evaluate(async()=>!!(await caches.match('dict.json')));await W(p,250)}L.ok('第一次進站就把字典存好，之後沒網路也查得到',ok);
const sw=fs.readFileSync(L.R+'/../sw.js','utf8'),h=fs.readFileSync(L.R+'/../index.html','utf8');const libs=[...h.matchAll(/<script defer src="(https:[^"]+)"/g)].map(x=>x[1]);L.ok('PDF 和 Word 元件的網址兩邊一致',libs.length===3&&libs.every(u=>sw.includes(u.split('/libs/')[1])),libs);await c.close()}};
await T[m]()});
