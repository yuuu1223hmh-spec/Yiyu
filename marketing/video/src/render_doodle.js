// node render_doodle.js stills t1,t2 dir | frames start end dir（每秒 15 格）
const {chromium}=require('playwright');const [,,m,...a]=process.argv;(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.stack));await p.goto('http://127.0.0.1:8123/stage/films/doodle.html?bg='+(process.env.BG||'paper'));await p.evaluate(()=>BOOT);
const go=async(t,f)=>{await p.evaluate(t=>draw(t),t);await p.screenshot({path:f,type:'jpeg',quality:96})};
if(m==='stills')for(const t of a[0].split(','))await go(+t,`${a[1]}/s_${(+t).toFixed(2).padStart(5,'0')}.jpg`);else for(let i=+a[0];i<+a[1];i++)await go(i/15,`${a[2]}/${String(i).padStart(5,'0')}.jpg`);await b.close()})()
