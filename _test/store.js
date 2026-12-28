const L=require('./lib.js'),fs=require('fs');const port=L.P;L.run(async b=>{const A=await L.dev(b,port);await L.open(A,'long.txt');
await A.evaluate(()=>{let c='x'.repeat(200000),i=0;for(;c.length;){try{localStorage.setItem('fill'+i++,c)}catch(e){c=c.slice(0,c.length>>1)}}});
await L.mark(A,1);const t=await L.toast(A);await A.waitForTimeout(200);await A.screenshot({path:L.T+'/full-'+port+'.png'});
L.ok('空間滿時不顯示成功',!/已畫成/.test(t||''),t);L.ok('顯示警告',await A.evaluate(()=>{const e=document.querySelector('#fullBar');return !!e&&!e.hidden}));
if(true){const [d]=await Promise.all([A.waitForEvent('download'),A.click('#fullExp')]);const j=JSON.parse(fs.readFileSync(await d.path(),'utf8'));L.ok('備份含未存的重點',Object.values(j.docs).some(x=>x.meta.hl&&x.meta.hl[1]));
await A.evaluate(()=>{for(const k of Object.keys(localStorage))if(k.startsWith('fill'))localStorage.removeItem(k)});await L.mark(A,2);
L.ok('有空間後自動補存並收起警告',await A.evaluate(()=>document.querySelector('#fullBar').hidden&&Object.keys(localStorage).some(k=>/^yidu:meta/.test(k)&&JSON.parse(localStorage[k]).hl[1]&&JSON.parse(localStorage[k]).hl[2])));}
console.log('errs',A.errs)});
