const {chromium}=require('playwright');const R=__dirname,fs0=require('fs'),T=process.env.PIP_OUT||fs0.mkdtempSync(require('os').tmpdir()+'/pip-'),P=+process.env.PIP_PORT||8103,O=+process.env.PIP_OLD||8101;exports.T=T;exports.P=P;exports.O=O;const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
exports.R=R;exports.run=async f=>{const b=await chromium.launch();try{await f(b)}catch(e){console.log('SCRIPT ERR',e.message.slice(0,500));process.exitCode=1}await b.close()};
exports.ok=(n,c,x)=>{console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?'  '+JSON.stringify(x):''));if(!c)process.exitCode=1};
exports.drive=()=>({files:{},n:0});
exports.dev=async(b,port,cloud)=>{const c=await b.newContext({viewport:{width:1280,height:800},serviceWorkers:'block',acceptDownloads:true});const p=await c.newPage();p.setDefaultTimeout(7000);p.errs=[];p.on('pageerror',e=>p.errs.push(e.message.slice(0,200)));
for(const [g,f] of [['**/pdf.min.js','pdf.min.js'],['**/pdf.worker.min.js','pdf.worker.min.js'],['**/mammoth.browser.min.js','mammoth.browser.min.js'],['**/opencc-js@**','opencc.js']])await p.route(g,r=>r.fulfill({path:R+'/.cache/libs/'+f,contentType:'text/javascript',headers:H}));
await p.route(/accounts\.google|workers\.dev|fonts\.g|\.mp4/,r=>r.abort());
if(cloud){await p.addInitScript(()=>{localStorage.setItem('yidu:gsigned','1');localStorage.setItem('yidu:gtok',JSON.stringify({t:'fake',exp:Date.now()+3e6}))});
await p.route('**/www.googleapis.com/**',async r=>{const q=r.request(),u=new URL(q.url()),m=q.method();const J=o=>r.fulfill({headers:H,contentType:'application/json',body:JSON.stringify(o)});
 if(m=='OPTIONS')return r.fulfill({headers:H});if(u.pathname.includes('userinfo'))return J({email:'a@x.com',name:'A'});
 if(u.pathname.startsWith('/upload')){let body=q.postDataBuffer().toString('utf8'),id=u.pathname.split('/files/')[1];if(!id){const parts=body.split(/\r\n--/);const nm=JSON.parse(parts[0].split('\r\n\r\n')[1]).name;id='f'+(++cloud.n);cloud.files[id]={name:nm,body:parts[1].split('\r\n\r\n').slice(1).join('\r\n\r\n')}}else cloud.files[id].body=body;return J({id})}
 const id=u.pathname.split('/files/')[1];if(id)return r.fulfill({headers:H,contentType:'application/json',body:cloud.files[id].body});
 const nm=(u.searchParams.get('q').match(/'(.*)'/)||[])[1];return J({files:Object.entries(cloud.files).filter(([i,f])=>f.name==nm).map(([i,f])=>({id:i,name:f.name}))})})}
await p.goto('http://localhost:'+port+'/#desk',{waitUntil:'load'});return p};
exports.open=async(p,f)=>{await p.setInputFiles('#file',R+'/docs/'+f);await p.waitForFunction(()=>__pip.doc&&__pip.doc.paras.length&&__pip.doc.note);await p.waitForTimeout(400)};
exports.pop=async(p,i)=>{const q=await p.evaluate(i=>{const n='Marker'+String.fromCharCode(65+i);const w=document.createTreeWalker(document.querySelector('#article'),4);let t;while(t=w.nextNode())if(t.data.includes(n)){t.parentElement.scrollIntoView({block:'center'});const r=document.createRange(),k=t.data.indexOf(n);r.setStart(t,k);r.setEnd(t,k+6);const b=r.getBoundingClientRect();return[b.x+15,b.y+b.height/2]}},i);await p.waitForTimeout(150);await p.mouse.click(...q);await p.waitForTimeout(250);await p.locator('#pop').getByText('翻譯整段').first().click();await p.waitForTimeout(250)};
exports.mark=async(p,i)=>{await exports.pop(p,i);await p.locator('#pop [data-a=mk]').click();await p.locator('#pop [data-a=mkc]').first().click();await p.waitForTimeout(150);await p.keyboard.press('Escape')};
exports.unmark=async(p,i)=>{await exports.pop(p,i);await p.locator('#pop [data-a=mk]').click();await p.locator('#pop [data-a=mkc][data-c=""]').first().click();await p.waitForTimeout(150);await p.keyboard.press('Escape')};
exports.note=async(p,i,t)=>{await exports.pop(p,i);await p.locator('#pop [data-a=note]').click();await p.fill('#noteIn',t);await p.locator('#pop [data-a=notesave]').click();await p.waitForTimeout(150);await p.keyboard.press('Escape')};
exports.type=async(p,h)=>{await p.evaluate(h=>{const n=document.querySelector('#nText');n.innerHTML=h;n.dispatchEvent(new Event('input'))},h);await p.waitForTimeout(900)};
// 前一次同步還沒結束時，網站會略過這一下，所以等它結束再按
exports.sync=async p=>{const h=await p.waitForFunction(()=>{if(/同步中/.test(document.querySelector('#syncStatus').textContent))return null;const t=localStorage.getItem('yidu:lastsync');document.querySelector('#gSync').click();return{t}},null,{polling:50});const {t}=await h.jsonValue();await p.waitForFunction(t=>localStorage.getItem('yidu:lastsync')!==t,t);await p.waitForTimeout(200)};
exports.meta=p=>p.evaluate(()=>{const m=__pip.doc.meta;return{hl:Object.keys(m.hl).map(Number),notes:m.notes,bm:m.bm}});
exports.toast=p=>p.evaluate(()=>{const t=document.querySelector('#toast');return t.hidden?null:t.textContent});
