// node render2.js <film> stills t1,t2 dir | frames start end fps dir | sfx out.json
const {chromium}=require('playwright');const fs=require('fs');const [,,film,mode,...a]=process.argv;const v=!film.startsWith('h');
(async()=>{const b=await chromium.launch({args:['--font-render-hinting=none','--disable-lcd-text']});const p=await b.newPage({viewport:v?{width:1080,height:1920}:{width:1920,height:1080}});
 p.on('pageerror',e=>console.log('ERR',e.stack));p.on('console',m=>m.type()=='error'&&console.log(m.text()));
 await p.goto('http://127.0.0.1:8123/stage/stage2.html?f='+film);await p.evaluate(()=>BOOT);
 if(mode==='sfx')fs.writeFileSync(a[0],JSON.stringify(await p.evaluate(()=>({sfx:SFX,score:SCORE}))));
 if(mode==='stills')for(const t of a[0].split(',')){await p.evaluate(t=>seek(t),+t);await p.screenshot({path:`${a[1]}/s_${(+t).toFixed(2).padStart(5,'0')}.jpg`,type:'jpeg',quality:88})}
 if(mode==='frames'){const [s,e,f]=a.map(Number);for(let i=s;i<e;i++){const o=`${a[3]}/${String(i).padStart(5,'0')}.jpg`;if(fs.existsSync(o))continue;await p.evaluate(t=>seek(t),i/f);await p.screenshot({path:o,type:'jpeg',quality:96})}}
 await b.close()})()
