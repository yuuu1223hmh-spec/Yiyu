// 快速檢查（約 1 秒）：語法、版本號、設定檔、外洩的金鑰、站內連結
const fs=require('fs'),path=require('path'),vm=require('vm'),cp=require('child_process');
const {ROOT,FILES,read}=require('./site.js');
const bad=[],warn=[];
const syntax=(name,code)=>{try{new vm.Script(code,{filename:name})}catch(e){bad.push(`${name} 語法錯誤：${e.message}（${(e.stack||'').split('\n')[0]}）`)}};
for(const f of FILES)if(!fs.existsSync(path.join(ROOT,f)))bad.push('找不到 '+f);
if(!bad.length){
  for(const f of FILES.filter(f=>f.endsWith('.html'))){const s=read(f);
    for(const m of s.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)){if(/\bsrc=|json|type="?module/.test(m[1]))continue;const line=s.slice(0,m.index).split('\n').length-1;try{new vm.Script('\n'.repeat(line)+m[2],{filename:f})}catch(e){bad.push(`${f} 語法錯誤：${(e.stack||'').split('\n')[0]} ${e.message}`)}}
    for(const m of s.replace(/<script[\s\S]*?<\/script>/g,'').matchAll(/(?:href|src)="(?:\.\/|\/)?([\w./-]+\.\w+)"/g))if(!fs.existsSync(path.join(ROOT,m[1])))bad.push(`${f} 連到不存在的檔案：${m[1]}`)}
  syntax('sw.js',read('sw.js'));
  try{JSON.parse(read('manifest.webmanifest'))}catch(e){bad.push('manifest.webmanifest 格式錯誤')}
  const v={'sw.js':(read('sw.js').match(/pip-(v\d+)/)||[])[1],'updates.html':(read('updates.html').match(/\bv\d+\b/)||[])[0],'更新說明.txt':(read('更新說明.txt').match(/\bv\d+\b/)||[])[0]};
  if(new Set(Object.values(v)).size>1)bad.push('版本號不一致：'+Object.entries(v).map(x=>x.join(' ')).join('、'));
  for(const f of FILES)if(/AIza[\w-]{35}|\bAQ\.[\w-]{30,}|GOCSPX-[\w-]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY/.test(read(f)))bad.push(f+' 裡有像真實金鑰的內容');
  try{const g=(...a)=>cp.execFileSync('git',a,{cwd:ROOT,encoding:'utf8',stdio:['ignore','pipe','ignore'],maxBuffer:3e7});if(g('show','origin/main:index.html')!==read('index.html')&&g('show','origin/main:sw.js').includes(`"pip-${v['sw.js']}"`))warn.push(`index.html 改過了，但版本還是 ${v['sw.js']}。上線前要把版本號加 1，使用者才會拿到新版`)}catch(e){}
}
for(const w of warn)console.log('提醒：'+w);
if(bad.length){console.error(bad.map(x=>'錯誤：'+x).join('\n'));process.exit(1)}
console.log('快速檢查通過');
