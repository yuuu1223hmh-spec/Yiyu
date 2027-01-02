document.write('<script src="films/kit5.js"><\/script><script>go()<\/script>');
function go(){lesson(1,'中文論文，\n一段一重點。','leaf',[
['點一段中文。',2.8,5.3,(m,a,b)=>{const c=crop(m,'zh_read',66,275,3.0,{h:640,t:560});A(c.d,a-.2,.7,{y:0,o:1},'back',{y:300,o:0});DOM.zhhl.forEach((r,i)=>mark(c.w,r,a+1.15+i*.1));S(a+1.15,'marker',.7);tap(m,...c.to(345,424),a+1.05);A(c.d,b-.1,.35,{o:0},'io')}],
['重點自動整理好。',5.4,8.4,(m,a,b)=>{const c=comp(m,DOM.zhpop,400,2.3,POP);pos(c,80,600);A(c,a,.65,{y:0,o:1},'back',{y:700,o:0});S(a,'swish',.8);const z=chars(c.$('.zh'));type(z,a+.4,1.5,{step:3,g:.5});A(c,b-.15,.4,{x:-1150},'in')}],
['點引用，\n文獻直接浮出來。',8.6,12.6,(m,a)=>{const c=crop(m,'zh_read',66,235,3.0,{t:640,h:520});A(c.d,a-.1,.6,{x:0},'out5',{x:1150});const r=DOM.cites[0];mark(c.w,[r[0],r[1]+2,r[2],r[3]-5],a+.75);tap(m,...c.to(130,323),a+.7);const k=comp(m,DOM.cite,380,2.3,'#citeCard{position:relative!important;left:0!important;top:0!important;width:100%!important;box-shadow:0 26px 60px rgba(60,35,20,.3)}');pos(k,110,980);A(k,a+.95,.6,{y:0,o:1,s:1},'back',{y:-160,o:0,s:.6});S(a+.95,'pop',.9)}]
],'中文論文，\n也讀得快。')}
