// 讓 AI 看得到畫面：node _test/look.js        看這個資料夾的版本
//                   node _test/look.js live   看正式網站
// 手機和電腦各拍幾頁，並量「第一次打開要多久」。截圖資料夾會印在最後。
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),zlib=require('zlib');
const {ROOT}=require('./site.js');const live=process.argv[2]==='live';
const TYPE={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.png':'image/png','.webmanifest':'application/manifest+json','.mp4':'video/mp4'};
const PAGES=['home','desk','files','words','settings'],SIZE={手機:{viewport:{width:390,height:844},isMobile:true,hasTouch:true},電腦:{viewport:{width:1280,height:800}}};
const GZ={};const serve=()=>new Promise(ok=>{const s=http.createServer((q,r)=>{let f=path.join(ROOT,decodeURIComponent(new URL(q.url,'http://x').pathname));if(f.endsWith(path.sep))f+='index.html';if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}const zip=/\.(html|js|json|webmanifest)$/.test(f);r.writeHead(200,{'content-type':TYPE[path.extname(f)]||'application/octet-stream',...(zip&&{'content-encoding':'gzip'})});if(zip)r.end(GZ[f]=GZ[f]||zlib.gzipSync(fs.readFileSync(f)));else fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1',()=>ok(s))});
(async()=>{
 const out=fs.mkdtempSync(path.join(os.tmpdir(),'pip-look-')),site=live?null:await serve(),url=live?'https://readwithpip.pages.dev':'http://127.0.0.1:'+site.address().port;
 const proxy=live&&process.env.HTTPS_PROXY,b=await chromium.launch(proxy?{proxy:{server:proxy}}:{});let bad=0;
 try{
  await Promise.all(Object.entries(SIZE).map(async([name,o])=>{
   const c=await b.newContext({...o,serviceWorkers:'block'});
   for(const h of PAGES){const p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
    const r=await p.goto(url+'/',{waitUntil:'domcontentloaded',timeout:30000});await p.waitForTimeout(800);
    // Pip 每次打開都先到首頁，所以要進去之後再換頁
    if(h!=='home')await p.evaluate(h=>{location.hash='#'+h},h);await p.waitForTimeout(900);const at=await p.evaluate(()=>location.hash.slice(1)||'home');
    const wide=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),text=(await p.innerText('body')).trim().length;
    await p.screenshot({path:path.join(out,`${name}-${h}.png`)});
    const why=[!r.ok()&&'狀態 '+r.status(),errs.length&&'程式錯誤 '+errs.join('；'),wide>1&&`畫面超出 ${wide}px`,text<20&&'畫面是空的',at!==h&&'沒有到這一頁，停在 '+at,h!=='home'&&await p.locator('#landView').first().isVisible().catch(()=>false)&&'還在首頁'].filter(Boolean);
    if(why.length)bad++;console.log(`${why.length?'FAIL':'PASS'} ${name} ${h}${why.length?'：'+why.join('、'):''}`);await p.close()}
   await c.close()}));
  // 模擬較慢的手機網路（下載 1.6 Mbps、延遲 150 毫秒）和較慢的手機，量三次取中間值
  const ms=[];for(let i=0;i<3;i++){const c=await b.newContext({...SIZE.手機,serviceWorkers:'block'}),p=await c.newPage(),s=await c.newCDPSession(p);
   await s.send('Network.enable');await s.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:94000});await s.send('Emulation.setCPUThrottlingRate',{rate:4});
   await p.goto(url+'/',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForFunction(()=>performance.getEntriesByName('first-contentful-paint').length,null,{timeout:30000});
   ms.push(await p.evaluate(()=>performance.getEntriesByName('first-contentful-paint')[0].startTime));await c.close()}
  ms.sort((a,b)=>a-b);console.log(`速度 慢速手機第一次看到首頁：${(ms[1]/1000).toFixed(1)} 秒（三次：${ms.map(x=>(x/1000).toFixed(1)).join('、')}）`);
 }finally{await b.close();site&&site.close()}
 console.log('截圖在 '+out);process.exit(bad?1:0)})().catch(e=>{console.error('無法檢查：'+e.message.slice(0,400));process.exit(1)});
