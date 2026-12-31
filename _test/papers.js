// 各種排版的論文：引用標法、文獻清單寫法、直排邊欄、連字、斷句；舊文件的重點和筆記不能跑位
const L=require('./lib.js'),mode=process.argv[2];
// 自己做的 PDF：每個字塊是 [x,y,字級,文字,'直'?]；\x01 會讀成連字 ﬁ 的舊控制碼（用 ToUnicode 對過去）
const pdf=pages=>{const cm='/CIDInit /ProcSet findresource begin 12 dict begin begincmap 1 begincodespacerange <00> <FF> endcodespacerange 1 beginbfrange <20> <7E> <0020> endbfrange 2 beginbfchar <01> <001C> <02> <001B> endbfchar endcmap end end';
const o=['','<</Type/Catalog/Pages 2 0 R>>',`<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_,i)=>5+i*2+' 0 R').join(' ')}]>>`,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding/ToUnicode 4 0 R>>',`<</Length ${cm.length}>>stream\n${cm}\nendstream`];
pages.forEach((bs,i)=>{const s='BT '+bs.map(([x,y,z,t,r])=>`/F1 ${z} Tf ${r?`0 1 -1 0 ${x} ${y}`:`1 0 0 1 ${x} ${y}`} Tm (${t.replace(/[()\\]/g,'\\$&')}) Tj`).join(' ')+' ET';o.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R>>>>/Contents ${6+i*2} 0 R>>`,`<</Length ${s.length}>>stream\n${s}\nendstream`)});
let b='%PDF-1.4\n',x=[];o.forEach((t,i)=>{if(!i)return;x[i]=b.length;b+=`${i} 0 obj${t}\nendobj\n`});const at=b.length;b+=`xref\n0 ${o.length}\n0000000000 65535 f \n`+x.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size ${o.length}/Root 1 0 R>>\nstartxref\n${at}\n%%EOF`;return Buffer.from(b,'latin1')};
const FILL=['Careful reading of the older work shows that many small choices','change the final result, and the reasons are still not very clear.'];
const body=(lines,y0=740)=>lines.flatMap((t,k)=>{const y=y0-k*52;return[...(Array.isArray(t)?t.map(b=>[72+b[0],y+(b[2]||0),b[3]||11,b[1]]):[[72,y,11,t]]),[72,y-14,11,FILL[0]],[72,y-28,11,FILL[1]]]});
const N=['Adams','Baker','Clark','Davis','Evans','Foster','Green','Hughes'],refs=(mk,y=740)=>N.map((n,i)=>[72,y-i*30,10,`${mk(i+1)}${n} J. A study of reading number ${i+1}. J Read. ${2001+i};1:1-9.`]);
const open=async(p,name,buffer)=>{await p.evaluate(()=>{location.hash='#desk'});const old=await p.evaluate(()=>__pip.doc&&__pip.doc.key);await p.setInputFiles('#file',{name,mimeType:'application/pdf',buffer});await p.waitForFunction(o=>__pip.doc&&__pip.doc.key!==o&&__pip.doc.pp&&__pip.doc.note,old);await p.waitForFunction(()=>__pip.doc.pages.some(g=>g.items.some(i=>i.el)));await p.waitForTimeout(500)};
const cites=p=>p.evaluate(()=>[...document.querySelectorAll('.citeul')].map(e=>e.dataset.t.replace(/\s/g,'')));
const card=async(p,t)=>p.evaluate(t=>{const e=[...document.querySelectorAll('.citeul')].find(e=>e.dataset.t.replace(/\s/g,'')===t);if(!e)return'沒有';e.click();const c=document.querySelector('#citeCard');return c.hidden?'沒開':[...c.querySelectorAll('.ce')].map(x=>x.innerText).join('|')},t);
// 像使用者一樣點段落：畫重點、寫筆記、加書籤
const pop=async(p,re)=>{const q=await p.evaluate(re=>{const it=__pip.doc.pages.flatMap(g=>g.items).find(i=>new RegExp(re).test(i.s));const g=__pip.doc.pages.find(g=>g.items.includes(it));document.querySelector('#viewer').scrollTop=g.el.offsetTop+(g.h-it.y)*g.el.offsetHeight/g.h-200;return{i:it.para,g:__pip.doc.pages.indexOf(g),k:g.items.indexOf(it)}},re);await p.waitForFunction(q=>__pip.doc.pages[q.g].items[q.k].el,q);await p.waitForTimeout(300);const r=await p.evaluate(q=>{const r=__pip.doc.pages[q.g].items[q.k].el.getBoundingClientRect();return{x:r.x+12,y:r.y+r.height/2}},q);await p.mouse.click(r.x,r.y);await p.waitForSelector('#pop:not([hidden])');await p.waitForTimeout(250);const w=p.locator('#pop').getByText('翻譯整段').first();if(await w.isVisible())await w.click();await p.waitForTimeout(250);return q.i};
const mark=async(p,re)=>{const i=await pop(p,re);await p.locator('#pop [data-a=mk]').click();await p.locator('#pop [data-a=mkc]').first().click();await p.waitForTimeout(150);await p.keyboard.press('Escape');return i};
const note=async(p,re,t)=>{await pop(p,re);await p.locator('#pop [data-a=note]').click();await p.fill('#noteIn',t);await p.locator('#pop [data-a=notesave]').click();await p.waitForTimeout(150);await p.keyboard.press('Escape')};
const info=(p,i)=>p.evaluate(i=>({i,t:__pip.doc.paras[i].t,key:__pip.doc.key,all:__pip.doc.paras.map(p=>p.t)}),i);
const clean=(p)=>L.ok('無程式錯誤',!p.errs.length,p.errs);
L.run(async b=>{const T={
cite:async()=>{const p=await L.dev(b,L.P);
// 上標小字＋沒有點的編號（化學、醫學期刊）
const sup=(x,t)=>[x,t,4,7];await open(p,'sup.pdf',pdf([[...body([[[0,'The first trials'],sup(75,'1,2'),[90,'were small and the later ones'],sup(238,'3-5'),[254,'were larger.']],[[0,'Each sheet of 20 cm'],sup(102,'2'),[108,'was read twice and R'],sup(212,'2'),[218,'was high.']],[[0,'Others disagree.'],sup(82,'6-8'),[98,'This point is still open to debate.']]])],[[72,770,13,'Notes and references'],...refs(n=>n+' ')]]));
let c=await cites(p);L.ok('上標數字可以點',['1,2','3-5','6-8'].every(x=>c.includes(x)),c);L.ok('平方公分、R 平方不算引用',c.length===3,c);const s=await card(p,'3-5');L.ok('上標 3-5 打開第 3、4、5 條',/Clark/.test(s)&&/Davis/.test(s)&&/Evans/.test(s)&&!/Baker|Foster/.test(s),s);
await p.screenshot({path:L.T+'/papers-sup.png'});
// 圓括號，而且沒有「參考文獻」標題
await open(p,'par.pdf',pdf([body(['The first trials (1, 2) were small and the later ones (3-5) were larger.','Equation (7) gives the rate and others agree (6).','Nobody has tested this yet, but some people have tried (7, 8).']),refs(n=>n+'. ')]));c=await cites(p);L.ok('沒有標題也找得到清單，圓括號可以點',['(1,2)','(3-5)','(6)','(7,8)'].every(x=>c.includes(x)),c);L.ok('公式編號 (7) 不算',!c.includes('(7)'),c);
// (1) 開頭、好幾條擠在同一段
await open(p,'glue.pdf',pdf([body(['The first trials were small.1,2 The later ones were larger.','Others disagree with this.3-5 It is still open.','Some people have tried again.6-8 It worked well.']),[[72,770,13,'REFERENCES AND NOTES'],...refs(n=>`(${n}) `).map(r=>r)]]));c=await cites(p);L.ok('數字黏在句點後面也可以點',['1,2','3-5','6-8'].every(x=>c.includes(x)),c);
// 縮寫標籤
await open(p,'tag.pdf',pdf([body(['Large models are common [ADA+16, BAK18] and they are useful.','The brackets [CLS] are only a symbol here.','We follow [CLA19] in this part of the work.']),[[72,770,13,'References'],...N.slice(0,6).map((n,i)=>[72,740-i*30,10,`[${n.slice(0,3).toUpperCase()}${i?'':'+'}${i?17+i:16}] ${n} J. A study of reading number ${i+1}. 20${16+i}.`])]]));c=await cites(p);L.ok('縮寫標籤可以點',c.includes('[ADA+16,BAK18]')&&c.includes('[CLA19]')&&!c.includes('[CLS]'),c);
// 只有數字、對不上清單：不要亂標
await open(p,'no.pdf',pdf([body(['There were two groups (1) and the rest were left out.','We used 20 cm2 sheets.','The version.2 file was kept.']),[[72,770,13,'References'],...refs(n=>`[${n}] `)]]));c=await cites(p);L.ok('零星的數字不會被當成引用',!c.length,c);
// 名字在前、姓在後；重音符號被拆開
await open(p,'name.pdf',pdf([body(['This was shown before (Dai and Le, 2015) in a short paper.','Amend, Niglio, and Vitale (2010) agree with that.','See also (Thompson, 1933) for the first idea.']),[[72,770,13,'References'],...['Andrew M. Dai and Quoc V. Le. 2015. Semi-supervised learning.','Amend, A., M. Niglio, and C. Vitale. 2010. Temporal models.','William R. Thompson. On the likelihood, 1933, and other notes.'].flatMap((t,i)=>[[72,740-i*28,10,t],[92,726-i*28,10,'In a long journal about reading, volume twenty, pages one to nine.']])]]));c=[await card(p,'DaiandLe,2015'),await card(p,'Thompson,1933'),await p.evaluate(()=>[...document.querySelectorAll('.citeul')].map(e=>e.dataset.t))];L.ok('名在前、姓在後也對得上',/Semi-super/.test(c[0])&&/likelihood/.test(c[1]),c);L.ok('三位作者寫在句子裡也對得上',c[2].some(t=>/Amend/.test(t)&&/2010/.test(t)),c[2]);
// 正文用作者年份，文末的審查意見另有一份編號清單：不能拿錯清單
await open(p,'review.pdf',pdf([body(['This was shown before (Adams, 2001) in a short paper.','Others did not agree (Clark, 2003) with that idea at all.','See also (Hughes, 2008) for more on this point.',...Array.from({length:7},(_,i)=>`Part ${i} of the study looks at how readers mark a text.`)]),[[72,770,13,'References'],...N.flatMap((n,i)=>[[72,740-i*28,10,`${n} J: A study of reading number ${i+1}. J Read. ${2001+i};`],[92,726-i*28,10,'In a long journal about reading, volume twenty, pages one to nine.']])],[[72,770,11,'The reviewer thinks that the paper is good but some of the points (1) need more work (2, 3).'],[72,720,13,'References'],...['Zimmer','Young','Xavier'].map((n,i)=>[72,690-i*30,10,`${i+1}. ${n} K. Another study of something else. J Read. ${2011+i};2:1-9.`])]]));c=[await card(p,'Adams,2001'),await cites(p)];L.ok('文末另有審查意見的清單：正文還是對到主清單',/Adams J/.test(c[0])&&c[1].includes('Clark,2003')&&c[1].includes('Hughes,2008'),c);clean(p)},
more:async()=>{const p=await L.dev(b,L.P);
// MDPI：方括號裡有空格
await open(p,'space.pdf',pdf([body(['The first trials [ 1,2 ] were small and the later ones were larger.','Others disagree with this [3 ] and it is still open.','Some people have tried again [6 - 8]. It worked well.']),[[72,770,13,'References'],...refs(n=>n+'. ')]]));
let c=await cites(p);L.ok('括號裡有空格也能點',c.length===3,c);
// 日本期刊：上標 1, 2)，清單是 1)
await open(p,'jp.pdf',pdf([body([[[0,'The first trials'],[75,'1, 2)',4,7],[92,'were small and the later ones'],[240,'3-5)',4,7],[256,'were larger.']],[[0,'This was tried by many people'],[150,'6)',4,7],[160,'in the past.']],'It has not been tested since.']),[[72,770,13,'REFERENCES'],...refs(n=>n+') ')]]));
c=await cites(p);L.ok('上標 1, 2) 也能點',c.length===3,c);
// 清單比正文長很多：標題出現在很前面
const many=k=>[0,1,2].map(i=>[...(i||k?[]:[[72,770,13,'References']]),...Array.from({length:22},(_,j)=>{const n=k*0+i*22+j+1;return[72,740-j*30,10,`${n}. ${N[n%8]} J. A study of reading number ${n}. J Read. ${1950+n};1:1-9.`]})]);
await open(p,'early.pdf',pdf([body(['The first trials [1,2] were small.','Others disagree with this [30].','Some people have tried again [60-62].','More is needed here.','That is all we know so far.','We thank all readers.']),...many(0)]));
c=await cites(p);L.ok('清單很早就開始也找得到',c.length===3&&/Study|study of reading number 30\b/.test(await card(p,'[30]')),c);
// 天文學：凸排、沒有編號、很多條只有一行；標題置中，不能黏到上一段
const au=['Adams, J. 2001, ApJ, 302, L1','Baker, K., & Clark, L. 2002, MNRAS, 120, 1153','Davis, M. 2003, AJ, 81, 12','Evans, P., Foster, R., Green, S., & Hughes, T. 2004, in Reading and','Irwin, D. 2005, A&A, 36, 267','Jones, W., & King, A. 2006, ApJ, 562, L95','Lewis, C. 2007, Nature, 44, 19','Moore, B. 2008, ApJS, 148, 175'];let yy=722;const al=[];au.forEach((t,i)=>{al.push([72,yy,10,t]);yy-=12;if(i===3){al.push([84,yy,10,'Light, ed. B. Smith (Tainan: Press), 421']);yy-=12}});
await open(p,'astro.pdf',pdf([body(['This was found long ago (Davis 2003) by one small team.','Others agree with that idea (Irwin 2005; Moore 2008) as well.','See Jones & King (2006) for a longer story of it.','More work is needed on this.','The end of the text comes here.']),[[270,750,12,'References'],...al]]));
c=await cites(p);L.ok('天文學格式：每條各自分開，都點得到',c.length>=4&&/^(?:(?!Evans|Baker)[\s\S])*Davis, M\. 2003(?:(?!Evans)[\s\S])*$/.test(await card(p,c.find(x=>/Davis/.test(x)))),c);
L.ok('「References」標題自己一段',await p.evaluate(()=>__pip.doc.paras.some(x=>x.t==='References')));
// 好幾篇摘要合在一本，每篇各有自己的 1. 2. 3.：對不準就不要標
const abs=k=>[[72,770,14,`Abstract number ${k}`],...body(['The first trials [1,2] were small.','Others disagree with this [3].'],740),[72,600,12,'References'],...[1,2,3,4].map(n=>[72,580-n*24,10,`${n}. ${N[(n+k)%8]} J. A study of topic ${k*10+n}. J Read. ${1990+n+k};1:1-9.`])];
await open(p,'absbook.pdf',pdf([1,2,3,4].flatMap(k=>[abs(k),...[1,2,3].map(j=>body(Array.from({length:6},(_,i)=>`Story ${k*30+j*7+i} is about word ${k}${j}${i} and how it was read.`)))])));c=await cites(p);L.ok('摘要合集：不會標到別篇的文獻',!c.length,c);
// 物理期刊：沒有標題，小字的 [1] 從左欄下面開始，不是註腳
const ln=(x,y0,n,k)=>Array.from({length:n},(_,i)=>[x,y0-i*13,10,['the readers in the first group were asked to','finish every page and then to write down what','they could still remember of the older story'][(i+k)%3]]),pr=(x,y,n)=>[[x,y,8,`[${n}] ${N[n-1]} J. and Smith K., Phys. Rev. Lett. ${70+n}, 18 (${1990+n})`]];
await open(p,'phys.pdf',pdf([[...ln(50,770,30,0),...ln(310,770,50,1)],[[50,770,10,'The first trials [1] were small, the later'],[50,757,10,'ones [3,4] were larger and more useful [7].'],...ln(50,744,38,0),...[1,2,3].flatMap((n,i)=>pr(50,220-i*12,n)),...[4,5,6,7,8].flatMap((n,i)=>pr(310,770-i*12,n))]]));
c=await cites(p);L.ok('沒有標題的 [1][2][3] 清單，左右欄順序正確',c.length===3&&/Davis/.test(await card(p,'[3,4]')),c);
// 目錄裡的「References 123」不是清單開頭：後面的內文不能被當成一條一條的文獻
const toc=[[72,770,14,'Contents'],...['Introduction 1','Methods 20','Results 60','References 123'].map((t,i)=>[72,740-i*24,11,t])],ind=y=>[[72,y,11,'We propose a method that is easy to use, needs little memory, and it is'],[90,y-14,11,'well suited for long texts, although the second line is moved to the'],[72,y-28,11,'right on this page and the reader still wants to see one whole piece.']];
await open(p,'toc.pdf',pdf([toc,ind(740),[...ind(740),...ind(640)]]));
let t=await p.evaluate(()=>__pip.doc.paras.map(x=>x.t));L.ok('目錄寫著 References 123，內文段落不會被切碎',t.filter(x=>/We propose/.test(x)&&/one whole piece/.test(x)).length===3,t);
// 一段的最後一行剛好只剩「literature.」：不是文獻標題，後面的段落不能被切碎
await open(p,'lit.pdf',pdf([[...ind(740),[72,640,11,'We looked at the new ideas and the older ones that were found in the many'],[72,626,11,'literature.'],...ind(600)],[...ind(740),...ind(640)]]));
t=await p.evaluate(()=>__pip.doc.paras.map(x=>x.t));L.ok('段落最後一行是 literature.，後面不會被切碎',t.filter(x=>/We propose/.test(x)&&/one whole piece/.test(x)).length===4&&t.some(x=>/in the many literature\.$/.test(x)),t);
L.ok('符號字型的 μ 和負號',await p.evaluate(()=>typeof fixGlyph!=='function'||(fixGlyph('5 \uf06dg')==='5 μg'&&fixGlyph('mL\u0000 1')==='mL−1')));
// 中文雙欄：左欄下面開始列文獻（小字），編號 3、4 在右欄最左邊；數字「6例」不能不見；上標 [1] 不能切斷句子
const g=await b.newPage(),at=(x,y,z,s)=>`<div style="position:absolute;white-space:nowrap;left:${x}px;top:${y}px;font-size:${z}px">${s}</div>`,line='本研究比較兩組學生的閱讀成績並且記錄每一次測驗的結果以及分數';
let h=at(60,40,13,'1　研究方法');['本研究共納入學生三百二十二人，6例沒有完成測驗，其餘都完成了全部的','測驗並且填寫問卷<sup style="font-size:7px">[1]</sup>，兩組學生在年齡和性別上沒有差別，因此可以直接比','較閱讀成績<sup style="font-size:7px">[2,3]</sup>。'].forEach((s,i)=>h+=at(60,70+i*20,12,s));
for(let i=0;i<24;i++) h+=at(60,150+i*20,12,line+(i%6===5?'。':'與'));
h+=at(200,660,11,'參 考 文 獻');const R=(x,y,n)=>at(x,y,9,n)+at(x+20,y,9,`王小明, 李大同. 第${n}種閱讀方法：${'朗讀默讀略讀精讀跳讀共讀聽讀寫讀'.slice(n*2-2,n*2)}的研究. 教育學報, 201${n}, 5(${n}): 1-9.`)+at(x+20,y+16,9,`另有${'甲乙丙丁戊己庚辛'[n-1]}組學生的英文摘要可以參考.`);
h+=R(60,690,1)+R(60,730,2)+[3,4,5,6,7,8].map((n,i)=>R(470,70+i*44,n)).join('');
await g.setContent(`<body style="margin:0;font-family:sans-serif">${h}`);const zh=await g.pdf({width:'900px',height:'1000px',margin:{top:0,left:0,right:0,bottom:0}});await g.close();
await open(p,'zh2.pdf',zh);const z=await p.evaluate(()=>__pip.doc.paras.map(x=>x.t));
L.ok('中文：數字「6例」還在',z.some(x=>/人，6例沒有完成/.test(x)),z.slice(0,4));L.ok('中文：上標引用不會切斷句子',z.some(x=>/本研究共納入[\s\S]*閱讀成績(\[2,3\])?。/.test(x)),z.slice(0,4));
L.ok('中文：右欄的文獻編號沒有跑掉',[3,4,5,6,7,8].every(n=>z.some(x=>x.replace(/\s/g,'').startsWith(n+'王小明')&&x.includes(`第${n}種`))),z.slice(-9).map(x=>x.slice(0,70)));
c=await cites(p);L.ok('中文：引用對到右欄的文獻',c.includes('[2,3]')&&/第3種/.test(await card(p,'[2,3]')),c);
await clean(p)},
para:async()=>{const p=await L.dev(b,L.P);const top=[[72,740,11,'We propose a method that is easy to use, needs little memory, and it is'],[72,726,11,'well suited for long texts. The method is also useful when the page is'],[72,712,11,'very full and the reader is new to the field, which is a common case.']];
await open(p,'stamp.pdf',pdf([[...top,[30,690,18,'arXiv:1412.6980v9 [cs.LG] 30 Jan 2017','直'],[72,684,11,'The \x01rst group read an e\x02ective summary and a de\x01nition of each word, so the'],[72,670,11,'value of 10'],[131,674,7,'-3'],[140,670,11,'was used for each of the runs that were kept in the \x01nal set and'],[72,640,9,'Figure 1. A picture of the page.'],[72,60,9,'Journal of Reading 12, page 1']],[[72,740,11,'then compared with the older runs, as the readers had asked for more time.'],[72,60,9,'Journal of Reading 12, page 2']],[[72,740,11,'The last page holds one more paragraph for the readers who came this far.'],[72,60,9,'Journal of Reading 12, page 3']]]));
const t=await p.evaluate(()=>__pip.doc.paras.map(x=>x.t));L.ok('直排的 arXiv 編號不會混進內文',!t.some(x=>/arXiv/.test(x)),t);L.ok('連字修好了',t.some(x=>/The first group read an effective summary and a definition/.test(x)),t);L.ok('上標不會把句子切斷',t.some(x=>/value of 10 ?-3 ?was used/.test(x)),t);L.ok('隔著圖說和換頁的句子接回來',t.some(x=>/final set and then compared/.test(x))&&t.some(x=>x==='Figure 1. A picture of the page.'),t);L.ok('每頁重複的頁尾不算內文',!t.some(x=>/Journal of Reading/.test(x)),t);
// 頁面上點字、重點還是正常
await p.evaluate(()=>{__pip.doc.meta.hl[0]='y'});const it=await p.evaluate(()=>__pip.doc.pages[0].items.filter(i=>i.el&&/rst group/.test(i.s)).map(i=>i.el.textContent));L.ok('頁面文字層也是修好的字',/first group/.test(it.join('')),it);clean(p)},
// 舊版（v51）畫的重點和筆記：同步過來之後，還在原來那一段
old:async()=>{const O=+process.env.PIP_OLD51,drv=L.drive(),pg=k=>[[30,690-k,18,'arXiv:1412.6980v9 [cs.LG] 30 Jan 2017','直'],...Array.from({length:6},(_,i)=>[[72,740-i*50,11,`Page ${k} part ${i} is about how readers mark a text and why it`],[72,726-i*50,11,'helps them later, and the value was 10'],[270,730-i*50,7,'-3'],[280,726-i*50,11,'in all of the groups that we saw.']]).flat()],f=pdf([pg(1),pg(2)]);
const a=await L.dev(b,O,drv);await open(a,'old.pdf',f);const was=await info(a,await mark(a,'Page 2 part 3'));await note(a,'Page 2 part 3','我的舊筆記');await L.sync(a);await a.waitForTimeout(500);
const n=await L.dev(b,L.P,drv);await L.sync(n);await n.waitForTimeout(500);await open(n,'old.pdf',f);const now=await n.evaluate(()=>{const d=__pip.doc,m=d.meta,i=+Object.keys(m.hl)[0];return{i,t:(d.paras[i]||{}).t,note:m.notes[i],key:d.key,all:d.paras.map(p=>p.t)}});
L.ok('舊重點還在同一段',now.t===was.t&&now.i===was.i,[was.i,was.t,now.i,now.t]);L.ok('舊筆記也在',now.note==='我的舊筆記',now.note);L.ok('存放的名稱沒變',now.key===was.key,[was.key,now.key]);L.ok('整份的切段和舊版一模一樣',JSON.stringify(now.all)===JSON.stringify(was.all));
// 沒有任何標記的文件用新的切法；畫了重點後再開還在
await open(n,'fresh.pdf',f);const k1=await info(n,await mark(n,'Page 2 part 3'));await note(n,'Page 2 part 3','新的筆記');
await n.evaluate(()=>{location.hash='#desk'});await n.reload();await open(n,'fresh.pdf',f);const k2=await n.evaluate(()=>({key:__pip.doc.key,hl:Object.keys(__pip.doc.meta.hl).map(Number)}));L.ok('新文件重開，重點還在',k2.key===k1.key&&k2.hl[0]===k1.i,[k1,k2]);
// 還沒更新的裝置後來也在同一份畫了別的重點：兩邊都要留
await open(a,'fresh.pdf',f);await mark(a,'Page 1 part 2');await L.sync(a);await a.waitForTimeout(500);await L.sync(n);await n.waitForTimeout(500);await n.evaluate(()=>{location.hash='#desk'});await n.reload();await open(n,'fresh.pdf',f);await n.waitForTimeout(500);
const k3=await n.evaluate(()=>{const d=__pip.doc;return{hl:Object.keys(d.meta.hl).map(i=>d.paras[i].t.slice(0,60)),notes:d.meta.notes}});L.ok('新舊兩邊的重點都在',k3.hl.some(t=>/Page 1 part 2/.test(t))&&k3.hl.some(t=>/Page 2 part 3/.test(t)),k3);L.ok('筆記也在',Object.values(k3.notes).includes('新的筆記'),k3);clean(n)},
// 搜尋：段落很長或跨頁時，要停在有那個字的那一行，不是段落開頭
find:async()=>{const p=await L.dev(b,L.P),ln=(y,t)=>[72,y,11,t],fill=(n,k)=>Array.from({length:n},(_,i)=>ln(760-i*14,`the readers of group ${'abcdefgh'[(i+k)%8]} went on to read the story and to mark what`));
const f=pdf([[...fill(48,0)],[ln(760,'they liked about the zebrafish and the other small animals in it, and then'),...fill(30,3).map(l=>[l[0],l[1]-14,l[2],l[3]]),ln(310,'they were done.')],fill(48,1)]);
const seen=re=>p.evaluate(re=>{const v=document.querySelector('#viewer').getBoundingClientRect(),r=document.createRange(),w=document.createTreeWalker(document.querySelector('#viewer'),4);let t;while(t=w.nextNode()){const k=t.data.indexOf(re);if(k<0)continue;r.setStart(t,k);r.setEnd(t,k+re.length);const q=r.getBoundingClientRect();if(q.width&&q.top>=v.top&&q.bottom<=v.bottom-60)return true}return false},re);
const go=async w=>{if(!(await p.locator('#sq').isVisible()))await p.evaluate(()=>document.querySelector('[data-tool="search"]').click());await p.fill('#sq',w);await p.waitForTimeout(250);await p.locator('#sres button').first().click();await p.waitForTimeout(1300)};
await open(p,'find.pdf',f);await go('zebrafish');L.ok('PDF 跨頁的段落：停在有字的那一頁',await seen('zebrafish'),await p.evaluate(()=>[document.querySelector('#viewer').scrollTop,__pip.doc.paras.length]));
await p.evaluate(()=>{location.hash='#desk'});await p.setViewportSize({width:390,height:844});const long=Array(60).fill('The readers went on to read the story and mark what they liked.').join(' ');
await p.setInputFiles('#file',{name:'find.txt',mimeType:'text/plain',buffer:Buffer.from('A first line of text.\n\n'+long+' Then came the zebrafish at last. '+long+'\n\nThe end.')});await p.waitForFunction(()=>__pip.doc&&__pip.doc.type==='text'&&__pip.doc.note);await p.waitForTimeout(400);
await go('zebrafish');L.ok('手機上很長的段落：字看得到',await seen('zebrafish'),await p.evaluate(()=>document.querySelector('#viewer').scrollTop));clean(p)},
// 過去式和特別的複數：要有原形的意思（led 不能只寫「lead 的過去式」，rates fell 不能只有「擊倒」）
dict:async()=>{const p=await L.dev(b,L.P);const T={led:/領導|引導/,held:/握|拿|持有/,sought:/尋找|尋求/,fell:/落下|跌落|下降|降落/,rose:/上升|升起/,saw:/看見|看到/,felt:/感覺|感到/,states:/狀態/,found:/發現|找到/,meant:/意謂|意味/,left:/離開/};
await p.setInputFiles('#file',{name:'d.txt',mimeType:'text/plain',buffer:Buffer.from('Words here for the reader are: '+Object.keys(T).join(', ')+', news, table and that is all of them.')});await p.waitForFunction(()=>__pip.doc&&__pip.doc.note);await p.waitForTimeout(400);
const ask=async w=>{const q=await p.evaluate(w=>{const n=document.createTreeWalker(document.querySelector('#article'),4);let t;while(t=n.nextNode()){const m=t.data.match(new RegExp('\\b'+w+'\\b'));if(m){const r=document.createRange();r.setStart(t,m.index);r.setEnd(t,m.index+w.length);const b=r.getBoundingClientRect();return[b.x+b.width/2,b.y+b.height/2]}}},w);await p.mouse.click(...q);await p.waitForFunction(w=>{const t=[...document.querySelectorAll('#pop,#npTr')].map(e=>e.innerText).join('');return t.includes(w)&&/離線字典 ·/.test(t)},w,{timeout:15000});const t=await p.evaluate(()=>[...document.querySelectorAll('#pop,#npTr')].filter(e=>e.getClientRects().length).map(e=>e.innerText).join('\n'));await p.keyboard.press('Escape');await p.waitForTimeout(100);return t};
for(const w in T){const t=await ask(w);L.ok(w+' 查得到原形的意思',T[w].test(t),t.slice(0,160))}
L.ok('news 不會被當成 new',!/原形/.test(await ask('news')));clean(p)},
// 提示和按鈕不能蓋住下面的工具列
cover:async()=>{const hit=(p,a,q)=>p.evaluate(([a,q])=>{const r=s=>{const e=document.querySelector(s);return e&&!e.hidden&&e.getClientRects().length?e.getBoundingClientRect():null},x=r(a);if(!x)return'沒看到 '+a;const o=q.map(r).filter(Boolean);if(!o.length)return'沒看到工具列';return o.some(y=>x.top<y.bottom-1&&x.bottom>y.top+1&&x.left<y.right&&x.right>y.left)||x.top<50},[a,q]);
const f=pdf([body(['The first trials [1,2] were small.','Others disagree [3].','More is needed.']),body(['A page with more words on it.','And a few more lines here.']),[[72,770,13,'References'],...refs(n=>n+'. ')]]);
await Promise.all([['電腦',{width:1280,height:800},{}],['手機',{width:390,height:844},{isMobile:true,hasTouch:true}]].map(async([n,viewport,o])=>{const nc=b.newContext.bind(b),p=await L.dev({newContext:x=>nc({...x,...o,viewport})},L.P);await open(p,'c.pdf',f);
await p.evaluate(()=>{const e=document.querySelector('.citeul');e.click();document.querySelector('[data-ca=go]').click()});await p.waitForTimeout(1300);const c=await hit(p,'#citeBack',['#colBar','#colHint']);L.ok(n+' 「回到剛剛讀的地方」沒有蓋住提示',c===false||n==='電腦'&&c==='沒看到工具列',c);await p.evaluate(()=>document.querySelector('#citeBack').click());await p.waitForTimeout(900);
await p.evaluate(()=>document.querySelector('[data-tool="ann"],#annBtn').click());await p.waitForTimeout(500);const t=await hit(p,'#toast',['#annBar']);L.ok(n+' 標註提示沒有蓋住畫筆',t===false,t);await p.screenshot({path:L.T+'/cover-'+n+'.png'});await clean(p)}))},
// 在舊版讀過、但沒有留下任何標記：更新後位置、語言、引用資料都要在；之後別台舊版的重點才同步過來，兩邊的筆記本也都要在
late:async()=>{const O=+process.env.PIP_OLD51,drv=L.drive(),pg=k=>[[30,690-k,18,'arXiv:1412.6980v9 [cs.LG] 30 Jan 2017','直'],...Array.from({length:6},(_,i)=>[[72,740-i*50,11,`Page ${k} part ${i} is about how readers mark a text and why it`],[72,726-i*50,11,'helps them later, and the value was 10'],[270,730-i*50,7,'-3'],[280,726-i*50,11,'in all of the groups that we saw.']]).flat()],f=pdf([1,2,3,4].map(pg));
const nbDb=(p,k,t)=>p.evaluate(([k,t])=>new Promise(r=>{const q=indexedDB.open('yidu',2);q.onsuccess=()=>{const x=q.result.transaction('notes','readwrite'),st=x.objectStore('notes');if(t)st.put({key:k,name:'late.pdf',html:'<div>'+t+'</div>',t:Date.now(),ink:[],ann:{}});const g=st.get(k);x.oncomplete=()=>{r(g.result||null);q.result.close()}}}),[k,t]);
const nb=async(p,t)=>{const k=await p.evaluate(()=>__pip.doc.key);await p.waitForTimeout(900);await p.evaluate(()=>{location.hash='#desk'});await p.waitForTimeout(300);await nbDb(p,k,t);await p.reload();await p.waitForTimeout(400)};
// 舊版：讀到第 3 頁、改成中文文件、填了引用資料，沒有畫重點（用舊版網站自己的切段和名稱）
const o=await L.dev(b,O);await open(o,'late.pdf',f);const ok=await o.evaluate(()=>({key:__pip.doc.key,rec:Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('yidu:meta:')).map(k=>[k,localStorage[k]]))}));
const n=await L.dev(b,L.P,drv);await n.evaluate(k=>{localStorage['yidu:meta:'+k]=JSON.stringify({bm:[],hl:{},notes:{},pos:{p:3},lang:'zh',bib:{title:'我填的題目'},t:Date.now()-9e6});localStorage['yidu:mig:'+k]='1'},ok.key.replace('late.pdf','seen.pdf'));
await open(n,'seen.pdf',pdf([7,8,9].map(pg)));await n.waitForTimeout(700);const m=await n.evaluate(()=>({key:__pip.doc.key,m:__pip.doc.meta,zh:__pip.doc.zh,at:document.querySelector('#docSub,#pageNum')&&document.querySelector('#viewer').scrollTop}));
L.ok('沒有標記的舊文件：位置、語言、引用資料都接過來',/:1\d{6}$/.test(m.key)&&m.m.pos&&m.m.pos.p===3&&m.zh===true&&(m.m.bib||{}).title==='我填的題目'&&m.at>500,m);
await n.evaluate(k=>{localStorage['yidu:mig:'+k]='1'},ok.key);await open(n,'late.pdf',f);await mark(n,'Page 2 part 3');await nb(n,'新版筆記本');
// 別台舊版的重點和筆記本這時才同步過來
const a=await L.dev(b,O,drv);await open(a,'late.pdf',f);await mark(a,'Page 1 part 2');await nb(a,'舊版筆記本');await L.sync(a);await a.waitForTimeout(500);await L.sync(n);await n.waitForTimeout(500);await n.evaluate(()=>{location.hash='#desk'});await n.reload();await open(n,'late.pdf',f);await n.waitForTimeout(800);
const get=async()=>{const x=await n.evaluate(()=>{const d=__pip.doc;return{key:d.key,hl:Object.keys(d.meta.hl).map(i=>d.paras[i].t.slice(0,60))}});x.nb=((await nbDb(n,x.key))||{}).html||'';return x};let g=await get();
L.ok('晚到的舊重點和新重點都在',g.hl.some(t=>/Page 1 part 2/.test(t))&&g.hl.some(t=>/Page 2 part 3/.test(t)),g);L.ok('兩本筆記都在',/新版筆記本/.test(g.nb)&&/舊版筆記本/.test(g.nb),g);
// 再開一次：不會重複接、也不會少
await n.evaluate(()=>{location.hash='#desk'});await n.reload();await open(n,'late.pdf',f);await n.waitForTimeout(600);const g2=await get();L.ok('再開一次內容一樣',g2.hl.length===g.hl.length&&g2.key===g.key&&(g2.nb.match(/新版筆記本/g)||[]).length===1,g2);
clean(n)}};
await T[mode]()});
