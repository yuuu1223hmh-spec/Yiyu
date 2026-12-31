// 讀不完整的論文：太長、有幾頁讀不到、大部分讀不到，三種都要講清楚；正常的論文不能被誤判
const L=require('./lib.js'),mode=process.argv[2];
// 每頁：t 文字行、img 整頁圖片、空物件是空白頁
const pdf=ps=>{const o=['','<</Type/Catalog/Pages 2 0 R>>',`<</Type/Pages/Count ${ps.length}/Kids[${ps.map((_,i)=>5+i*2+' 0 R').join(' ')}]>>`,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>','<</Type/XObject/Subtype/Image/Width 2/Height 2/ColorSpace/DeviceGray/BitsPerComponent 8/Length 4>>stream\nabcd\nendstream'];
ps.forEach((p,i)=>{const s=(p.img?'q 595 0 0 842 0 0 cm /I Do Q ':'')+(p.t?'BT /F1 11 Tf '+p.t.map((x,k)=>`1 0 0 1 72 ${770-k*14} Tm (${x}) Tj`).join(' ')+' ET':'');o.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R>>/XObject<</I 4 0 R>>>>/Contents ${6+i*2} 0 R>>`,`<</Length ${s.length}>>stream\n${s}\nendstream`)});
let b='%PDF-1.4\n',x=[];o.forEach((t,i)=>{if(!i)return;x[i]=b.length;b+=`${i} 0 obj${t}\nendobj\n`});const at=b.length;b+=`xref\n0 ${o.length}\n0000000000 65535 f \n`+x.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size ${o.length}/Root 1 0 R>>\nstartxref\n${at}\n%%EOF`;return Buffer.from(b,'latin1')};
const S='Careful reading of the older work shows that many small choices change the final result.',T=(n,k=20)=>({t:[...Array(k)].map((_,i)=>i===9?`Page ${n} begins here with a short sentence about reading.`:S)}),txt=(a,b)=>[...Array(b-a+1)].map((_,i)=>T(a+i)),I={img:1};
const open=async(p,name,ps)=>{await p.evaluate(()=>{location.hash='#desk'});const old=await p.evaluate(()=>__pip.doc&&__pip.doc.key);await p.setInputFiles('#file',{name,mimeType:'application/pdf',buffer:pdf(ps)});await p.waitForFunction(o=>__pip.doc&&__pip.doc.key!==o&&__pip.doc.pp&&__pip.doc.note,old,{timeout:40000});await p.waitForTimeout(700)};
const bar=p=>p.evaluate(()=>{const b=document.querySelector('#ocrBar'),v=e=>e&&e.getClientRects().length>0;return b.hidden||!v(b)?null:{kind:b.dataset.k,text:b.innerText.replace(/\s+/g,' '),btn:[...b.querySelectorAll('button')].filter(v).map(e=>e.textContent.trim()),bad:b.querySelectorAll('#ocrMap .x').length,all:b.querySelectorAll('#ocrMap u').length}});
const type=async(p,s,v)=>{await p.click(s,{clickCount:3});await p.keyboard.type(v)};
const press=(p,t)=>p.locator('#ocrBar button:visible',{hasText:t}).click();
const ai=async(p,say)=>{const sent=[];await p.route('**/generativelanguage.googleapis.com/**',r=>{const q=r.request();if(q.method()==='OPTIONS')return r.fulfill({headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*'}});const d=q.postData();sent.push(d);const o={candidates:[{content:{parts:[{text:say(d)}]},finishReason:'STOP'}]},st=/stream/.test(q.url());return r.fulfill({headers:{'access-control-allow-origin':'*'},contentType:st?'text/event-stream':'application/json',body:st?'data: '+JSON.stringify(o)+'\n\n':JSON.stringify(o)})});await p.evaluate(()=>{localStorage.setItem('yidu:gkey','test-only');localStorage.setItem('yidu:engine','gemini')});await p.reload();await p.waitForTimeout(500);return sent};
const LINE='[{"t":"Recovered words from the picture page are readable now.","b":[100,100,130,900]},{"t":"They continue on the second line of the same page.","b":[135,100,165,900]}]';
L.run(async b=>{const T1={
part:async()=>{const p=await L.dev(b,L.P);await open(p,'part.pdf',[...txt(1,7),I,I,I]);let s=await bar(p);
L.ok('10 頁有 3 頁是圖片：有提醒，寫出頁碼',s&&s.kind==='part'&&/3 頁讀不到/.test(s.text)&&/8、9、10/.test(s.text),s);L.ok('小格子標出 3 頁',s&&s.bad===3&&s.all===10,s);
await press(p,'先這樣讀');L.ok('按「先這樣讀」就收起來',!await bar(p));
await open(p,'blank.pdf',[...txt(1,4),{},T(6)]);L.ok('空白頁不算讀不到',!await bar(p),await bar(p));
await open(p,'cap.pdf',[T(1),{img:1,t:['Figure 1. The whole page is a picture with a caption.']},{img:1,t:['Figure 2. Another picture page with a longer caption here.']},T(4),T(5)]);L.ok('有圖說的整頁圖不算讀不到',!await bar(p),await bar(p));
await open(p,'slides.pdf',['Welcome','Why reading is hard','Three small ideas','What we found','Thank you all'].map(t=>({img:1,t:[t]})));L.ok('字很少的投影片不會被說成讀不了',!await bar(p),await bar(p));
// 每頁都缺一些符號，但大部分的字讀得到：提醒讀不完整，不能說沒辦法讀
await open(p,'sym.pdf',[...Array(4)].map((_,i)=>({t:[...T(i+1).t,...Array(12).fill(String.fromCharCode(1,2,3,4,5,6).repeat(12))]})));s=await bar(p);L.ok('只缺符號的論文不會被說成沒辦法讀',!s||s.kind==='part',s);
const sent=await ai(p,()=>LINE);await open(p,'part2.pdf',[...txt(1,4),I]);await press(p,'用 AI 辨識這 1 頁');await p.waitForFunction(()=>__pip.doc&&__pip.doc.paras.some(x=>/Recovered words/.test(x.t)));await p.waitForTimeout(700);
L.ok('只辨識讀不到的那一頁，辨識完提醒就不見',sent.length===1&&!await bar(p),[sent.length,await bar(p)]);L.ok('沒有錯誤',!p.errs.length,p.errs)},
none:async()=>{const p=await L.dev(b,L.P);await open(p,'none.pdf',[...txt(1,2),...Array(8).fill(I)]);let s=await bar(p);
L.ok('10 頁只有 2 頁有字：直接說沒辦法讀',s&&s.kind==='none'&&/沒辦法讀/.test(s.text)&&/只有 2 頁/.test(s.text),s);L.ok('有三條路可以走',s&&['換一篇論文','用 AI 辨識文字','還是要看原文'].every(t=>s.btn.includes(t)),s);
const cover=()=>p.evaluate(()=>{const v=document.querySelector('#viewer').getBoundingClientRect(),e=document.elementFromPoint(v.x+v.width/2,v.y+v.height-40);return!!(e&&e.closest('#ocrBar'))});L.ok('蓋住整個閱讀區',await cover());
const [fc]=await Promise.all([p.waitForEvent('filechooser'),press(p,'換一篇論文')]);L.ok('「換一篇論文」會打開選檔案',!!fc);
await p.evaluate(()=>{location.hash='#desk'});await p.waitForTimeout(300);L.ok('回書桌時不會跟過去',!await bar(p));await p.evaluate(()=>{location.hash='#read'});await p.waitForTimeout(400);L.ok('回來還在',!!await bar(p));
await press(p,'還是要看原文');L.ok('按「還是要看原文」看得到頁面',!await bar(p)&&!await cover());
await open(p,'all.pdf',Array(3).fill(I));s=await bar(p);L.ok('整份都是圖片',s&&s.kind==='none'&&/3 頁都/.test(s.text),s);
// 資料庫下載的掃描檔：每頁只有一行一樣的下載聲明
const st=[...Array(5)].map((_,i)=>({img:1,t:[`Downloaded from the library on 3 May 2026. Page ${i+1} of 5`]}));await open(p,'stamp.pdf',st);s=await bar(p);L.ok('只有下載聲明的掃描檔也抓得到',s&&s.kind==='none',s);
await ai(p,()=>LINE);await open(p,'stamp2.pdf',st);await press(p,'用 AI 辨識文字');await p.waitForFunction(()=>__pip.doc&&__pip.doc.paras.some(x=>/Recovered words/.test(x.t)),null,{timeout:15000});await p.waitForTimeout(700);L.ok('辨識完就能讀，不再擋住',!await bar(p),await bar(p));L.ok('沒有錯誤',!p.errs.length,p.errs)},
long:async()=>{const p=await L.dev(b,L.P);const sent=await ai(p,()=>'## 重點\n這是摘要');const big=[...Array(150)].map((_,i)=>T(i+1,48));await open(p,'big.pdf',big);let s=await bar(p);
L.ok('太長：說明查字照常、請選頁數',s&&s.kind==='long'&&/150 頁/.test(s.text)&&s.btn.join()==='選頁數,知道了',s);await press(p,'選頁數');await p.waitForTimeout(300);
L.ok('打開摘要，可以選頁數',await p.locator('#rngA').isVisible()&&await p.locator('#rngB').isVisible());L.ok('還沒選頁數前，不會自動開始用 AI',sent.length===0&&!await p.evaluate(()=>document.querySelector('#sumOut').textContent),sent.length);const d=await p.evaluate(()=>[rngA.value,rngB.value]);L.ok('先填好一次讀得完的範圍',d[0]==='1'&&+d[1]>40&&+d[1]<150,d);
await type(p,'#rngA','120');await type(p,'#rngB','130');await p.keyboard.press('Tab');await p.click('#sumGo');await p.waitForFunction(()=>/這是摘要/.test(document.querySelector('#sumOut').textContent)&&!document.querySelector('#sumGo').disabled);
let q=sent[sent.length-1];L.ok('只送出選的那幾頁',/Page 120 begins/.test(q)&&/Page 130 begins/.test(q)&&!/Page 100 begins/.test(q)&&!/Page 140 begins/.test(q)&&!/Page 1 begins/.test(q));
const o=await p.evaluate(()=>document.querySelector('#sumOut').innerText);L.ok('摘要寫明是哪幾頁',/第 120.130 頁/.test(o),o);
await p.evaluate(()=>{document.querySelector('[data-tool="ask"]').click()});await p.fill('#askIn','作者發現什麼？');await p.click('#askGo');await p.waitForTimeout(600);q=sent[sent.length-1];L.ok('問 Pip 也只讀那幾頁，並告訴 AI 其他頁沒附上',/Page 125 begins/.test(q)&&!/Page 20 begins/.test(q)&&/其他頁沒有附上/.test(q));
await p.evaluate(()=>{viewer.scrollTop=viewer.scrollHeight*.3});await p.waitForTimeout(2200);await p.reload();await p.waitForTimeout(500);await open(p,'big.pdf',big);L.ok('讀過一次，再打開不再提醒',!await bar(p),await bar(p));
await p.evaluate(()=>document.querySelector('[data-tool="sum"]').click());await p.waitForTimeout(300);const o2=await p.evaluate(()=>document.querySelector('#sumOut').innerText);L.ok('存下來的摘要仍寫明頁數，沒有互相矛盾的說明',/第 120.130 頁/.test(o2)&&!/只讀到第/.test(o2),o2);
await type(p,'#rngA','90');await type(p,'#rngB','20');await p.keyboard.press('Tab');const e=await p.evaluate(()=>[+rngA.value,+rngB.value]);L.ok('填反了會自動換過來',e[0]===20&&e[1]===90,e);
await open(p,'small.pdf',txt(1,5));L.ok('一般論文沒有提醒，也沒有選頁數',!await bar(p)&&!await p.locator('#rngA').isVisible());L.ok('沒有錯誤',!p.errs.length,p.errs)}};
await T1[mode]()});
