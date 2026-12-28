// 推送前把關：會動到 main 的一律停下來問使用者；測試沒通過就擋下
const fs=require('fs'),path=require('path'),cp=require('child_process');
const {ROOT,FILES,hash,PASS}=require(path.join(__dirname,'..','..','_test','site.js'));
const say=(d,r)=>{console.log(JSON.stringify({hookSpecificOutput:{hookEventName:'PreToolUse',permissionDecision:d,permissionDecisionReason:r}}));process.exit(0)};
let j={};try{j=JSON.parse(fs.readFileSync(0,'utf8'))}catch(e){}
if(j.tool_name!=='Bash')say('ask','這會直接改 GitHub 上的 Pip。main 一更新，正式網站就會上線。要繼續嗎？');
// 引號裡的文字（例如 commit 訊息）不算指令
const cmd=String((j.tool_input||{}).command||''),bare=cmd.replace(/<<-?\s*(['"]?)(\w+)\1[\s\S]*?\n\s*\2\b/g,' ').replace(/(-m|--message)[ =]?("(?:\\.|[^"])*"|'[^']*')/g,'$1 X').replace(/["']/g,'');
const push=bare.split(/&&|\|\||[;|&\n]/).find(c=>/\bgit\b(\s+-\S+(\s+[^-\s]\S*)?)*\s+push\b/.test(c));
if(!push&&!/\bgh\s+(pr\s+merge|api\b.*(-X|--method)[ =]?(PUT|POST|PATCH|DELETE))/i.test(bare))process.exit(0);
if(!push)say('ask','這會直接改 GitHub 上的 Pip，可能讓正式網站上線。要繼續嗎？');
const git=(...a)=>{try{return cp.execFileSync('git',a,{cwd:ROOT,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()}catch(e){return''}};
let p={};try{p=JSON.parse(fs.readFileSync(PASS,'utf8'))}catch(e){}
if(git('-c','core.quotepath=off','status','--porcelain','--',...FILES))say('deny','網站檔案還有沒提交的修改，測試結果對不上要推送的內容。先提交，再跑 node _test/run.js。');
if(p.hash!==hash())say('deny','這個版本還沒通過完整測試。先跑 node _test/run.js，全部通過後再推送。');
const args=push.split(/\bpush\b/)[1].trim().split(/\s+/).filter(x=>x&&!x.startsWith('-')),refs=args.slice(1),cur=git('branch','--show-current');
const main=/--(all|mirror)\b/.test(push)||(refs.length?refs.some(r=>/(^|[:/+])main$/.test(r)||(r==='HEAD'&&cur==='main')||/[$`*]/.test(r)):cur==='main'||/main$/.test(git('rev-parse','--abbrev-ref','@{push}')));
if(main)say('ask','完整測試已通過。推送到 main 後，Pip 正式網站會馬上更新。確定要上線嗎？');
