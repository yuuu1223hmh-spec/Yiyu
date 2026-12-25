// 網站檔案的共用小工具：列出會上線的檔案，算出內容指紋
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const ROOT=path.join(__dirname,'..');
const FILES=['index.html','privacy.html','updates.html','404.html','sw.js','cloudflare-worker.js','manifest.webmanifest','robots.txt','sitemap.xml','更新說明.txt'];
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const hash=()=>{const h=crypto.createHash('sha256');for(const f of FILES)h.update(f+'\0'+(fs.existsSync(path.join(ROOT,f))?read(f):'')+'\0');return h.digest('hex')};
module.exports={ROOT,FILES,read,hash,PASS:path.join(__dirname,'.cache','pass.json'),SEEN:path.join(__dirname,'.cache','seen')};
