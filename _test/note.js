const L=require('./lib.js');const port=L.P,mode=process.argv[2];L.run(async b=>{const c=L.drive();const A=await L.dev(b,port,c),B=await L.dev(b,port,c);
if(mode=='race')for(const p of [A,B])await p.evaluate(()=>{const o=window.setTimeout;window.setTimeout=(f,d,...a)=>d===6000?0:o(f,d,...a)});
await L.open(A,'long.txt');await L.open(B,'long.txt');const h=p=>p.evaluate(()=>__pip.doc.note.html);
const base=async()=>{await L.type(A,'<div>base</div>');await L.sync(A);await L.sync(B)};
if(mode=='focus'){await base();const btn=A.locator('button:visible',{hasText:/^筆記$/}).first();await btn.click();await A.waitForTimeout(500);
 await A.click('#nText');await A.keyboard.press('Control+End');await A.keyboard.type(' AAA');await A.waitForTimeout(900);
 await L.type(B,'<div>base</div><div>BBB</div>');await L.sync(B);await L.sync(A);
 L.ok('焦點仍在筆記框',await A.evaluate(()=>document.activeElement.id==='nText'));await A.keyboard.type('!');await A.waitForTimeout(900);const x=await h(A);L.ok('合併後繼續打字，兩份都在',/AAA!/.test(x)&&/BBB/.test(x),x);await L.sync(A);await L.sync(B);const y=await h(B);L.ok('另一台也完整',/AAA!/.test(y)&&/BBB/.test(y));await A.screenshot({path:L.T+'/note-'+port+'.png'})}
if(mode=='clock'){await base();await B.evaluate(()=>{const o=Date.now;Date.now=()=>o()-9e5});await L.type(B,'<div>base</div><div>slow clock</div>');await L.sync(B);L.ok('時鐘慢的裝置不會丟內容',/slow clock/.test(await h(B)));await L.sync(A);L.ok('另一台收到',/slow clock/.test(await h(A)),await h(A))}
if(mode=='grow'){await base();for(let i=0;i<5;i++){await L.type(A,(await h(A))+`<div>a${i}</div>`);await L.type(B,(await h(B))+`<div>b${i}</div>`);await L.sync(A);await L.sync(B);await L.sync(A)}const x=await h(A);L.ok('五輪衝突後全部都在',[0,1,2,3,4].every(i=>x.includes('a'+i)&&x.includes('b'+i)),x.length);L.ok('共同內容不重複',x.split('base').length===2&&x.split('a0').length===2);L.ok('兩台一致',x===await h(B))}
// race 這組在開頭停用 6 秒自動同步。不然它可能插在兩次打字中間，B 先收到 A 的內容，再被測試整份換掉，變成假的失敗
if(mode=='race'){await base();await L.type(A,'<div>base</div><div>from A</div>');L.ok('打字前 B 還沒收到 A 的內容',!/from A/.test(await h(B)));await L.type(B,'<div>base</div><div>from B</div>');
 // B 先讀到舊索引，A 完成同步後 B 才繼續
 let go;const gate=new Promise(r=>go=r);let hit=false;await B.route('**/drive/v3/files/*alt=media*',async r=>{if(!hit){hit=true;const q=r.request().url().split('/files/')[1].split('?')[0];const body=c.files[q].body;await gate;return r.fulfill({headers:{'access-control-allow-origin':'*'},contentType:'application/json',body})}return r.fallback()});
 const s=L.sync(B);await B.waitForTimeout(400);await L.sync(A);go();await s;await L.sync(A);await L.sync(B);const x=await h(A),y=await h(B);L.ok('交錯同步兩份都在',[x,y].every(z=>/from A/.test(z)&&/from B/.test(z)),{x,y})}
console.log('errs',A.errs,B.errs)});
