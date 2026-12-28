// 網站檔案有變動時，自動跑快速檢查；有錯就把原因交給 Claude 修
const fs=require('fs'),path=require('path'),cp=require('child_process');
const T=path.join(__dirname,'..','..','_test'),{hash,SEEN}=require(path.join(T,'site.js'));
const now=hash();let old='';try{old=fs.readFileSync(SEEN,'utf8')}catch(e){}
if(now===old)process.exit(0);
const r=cp.spawnSync('node',[path.join(T,'check.js')],{encoding:'utf8'});
if(r.status){console.error('網站檔案的快速檢查沒過，請先修好：\n'+r.stderr);process.exit(2)}
fs.mkdirSync(path.dirname(SEEN),{recursive:true});fs.writeFileSync(SEEN,now);
if(/提醒/.test(r.stdout))console.log(JSON.stringify({hookSpecificOutput:{hookEventName:'PostToolUse',additionalContext:r.stdout.trim()}}));
