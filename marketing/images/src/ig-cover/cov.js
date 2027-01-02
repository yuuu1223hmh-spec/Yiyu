const {chromium}=require('playwright');const [,,k,dpr]=process.argv;
const O={A:{t:3.72,cam:{x:600,y:1470,s:.98},pip:null,h:'英文論文，<br><b>變中文</b>了。',sz:176,top:290},
B:{t:7.9,cam:{x:590,y:1985,s:1.1},pip:{w:640,x:225,y:590},h:'把讀不完的<br>英文，<b>讀完</b>。',sz:164,top:255},
C:{t:.4,cam:{x:430,y:1900,s:1.75},pip:null,h:'看不懂？<br><b>點一下</b>。',sz:196,top:290,word:1}}[k];
(async()=>{const br=await chromium.launch({args:['--allow-file-access-from-files']});const p=await br.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:+dpr||1});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/film.html');await p.evaluate(async()=>{await Promise.all(['400 20px Sg','700 20px Sg','400 20px Nw','600 20px Nw'].map(f=>document.fonts.load(f,'字a')));init()});
await p.evaluate(o=>{Object.assign(cam,o.cam);seek(o.t);
 if(o.pip){const P=$('pip'),l=$('leaf');P.style.width=o.pip.w+'px';P.style.transform=`translate(${o.pip.x}px,${o.pip.y}px) rotate(3deg)`;P.style.filter='brightness(.98) sepia(.14) drop-shadow(0 0 70px rgba(255,190,100,.35))';const w=o.pip.w;l.style.width=w*.36+'px';l.style.transform=`translate(${o.pip.x+w*.4}px,${o.pip.y+w*.045}px) rotate(-6deg)`}
 if(o.t==3.72){$('pl').style.background='radial-gradient(ellipse 92% 80% at 50% 42%,#FFF8E6,#EBC48C 74%,#A47F52)';$('under').style.filter='brightness(.85)';$('pool').style.background='radial-gradient(ellipse 100% 50% at 56% 62%,rgba(255,196,116,.36),rgba(200,120,60,.13) 48%,transparent 78%)'}
 if(o.word){// 只點亮一個字，周圍退到暗處
  $('pl').style.background='radial-gradient(ellipse 36% 17% at 75% 15%,#fff,#fff 16%,#E0AE6C 48%,#4a3320 80%,#24180f)';$('leaf').style.visibility='hidden';
  const s=en.map(q=>q.e).find(e=>e.textContent=='consensus');s.style.cssText='opacity:1;background:#F6D23E;color:#1E1A17;padding:0 7px;margin:0 -7px;box-shadow:0 0 50px 14px rgba(246,210,62,.55)';}
 const h=document.createElement('div');h.innerHTML=o.h;h.style.cssText=`position:absolute;left:76px;top:${o.top}px;font:700 ${o.sz}px/1.24 Sg;color:#FFF6EC;white-space:nowrap;letter-spacing:-.01em;text-shadow:0 4px 40px rgba(12,7,4,.7)`;h.querySelectorAll('b').forEach(b=>b.style.color='#F6D23E');document.body.appendChild(h);
 $('vig').style.background='linear-gradient(180deg,rgba(18,12,8,.7),rgba(18,12,8,.25) 34%,transparent 44%)';
 if(o.word){const r=en.map(q=>q.e).find(e=>e.textContent=='consensus').getBoundingClientRect();console.log(r.x,r.y);const c=document.createElement('div');c.innerHTML='<div style="font:600 84px/1.15 Nw">consensus</div><div style="font:700 62px/1.4 Sg">共識；一致意見</div>';c.style.cssText=`position:absolute;left:${Math.min(r.x+60,1080-600)}px;top:${r.bottom+36}px;background:#F6D23E;color:#1E1A17;border-radius:16px;padding:34px 48px 40px;box-shadow:0 30px 90px rgba(0,0,0,.6)`;document.body.appendChild(c)}
},O);
await p.screenshot({path:`../ig/cov_${k}.png`});await br.close()})()
