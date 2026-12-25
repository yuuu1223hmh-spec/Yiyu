document.write('<script src="films/kit6.js"><\/script><script>go()<\/script>');
function go(){
window.SCORE={song:'east',dur:67.2,bars:['night','night','half','half','groove','groove','hook','hook','break','half','groove','groove','hook','hook','groove','groove','hook','hook','break','arpk','full','full','full','full','hook','break'],final:61.8,rise:[8.6,20.6,57.6],quiet:[]};
const ID=id=>document.getElementById(id);
{const s=zTop(scene('a',0,5.6,'dark'),20);const h=el(s,'abs',null,{left:'0',top:'330px',width:W+'px',textAlign:'center',fontSize:'140px',lineHeight:1.4,fontWeight:700,color:'#FFF2DA'});h.innerHTML='英文論文難讀。<br><span style="color:#F6D23E">中文論文，也難讀。</span>';const c=chars(h);type(c.slice(0,7),.3,.9,{step:1,g:.9});type(c.slice(7),2.0,1.2,{step:1,g:.9});A(h,0,5,{s:1.05},'sine',{s:1});whip(s,zTop(scene('b',4.6,14.4,'cream'),19),4.6);}
{// reading order
 const s=ID('b');const T=tablet(s,['zh_read']);T.cam(4.6,.01,380,410,1.45);say(s,'兩欄的論文，\n橫著讀就亂了。',5.1,9.4,'左欄一行，接到右欄一行。');say(s,'Pip 一欄一欄讀。',9.7,null,'先讀完左邊，再換右邊。');
 const ys=[280,303,325];ys.forEach((y,i)=>{const t=5.9+i*.75;const h=el(T.w,'abs',null,{left:'72px',top:y-11+'px',width:'618px',height:'23px',background:'rgba(155,47,53,.22)',transformOrigin:'0 50%',mixBlendMode:'multiply'});A(h,t,.5,{sx:1},'io',{sx:0});S(t,'pencil',.5);A(h,9.3,.3,{o:0},'out')});
 const x=svg(s,200,200,doodle('M40 40 L160 160 M160 40 L40 160','#9B2F35',22),{left:'1180px',top:'760px'});A(x,8.2,.4,{s:1,o:1,r:0},'back',{s:.3,o:0,r:-40});S(8.2,'land',.7);A(x,9.3,.25,{o:0},'in');
 [[68,234,304,424,1,10.1],[388,224,304,424,2,11.6]].forEach(([l,t0,w,h,n,t])=>{const b=el(T.w,'abs',null,{left:l+'px',top:t0+'px',width:w+'px',height:h+'px',background:'rgba(93,179,94,.20)',border:'2px solid #3C6E4F',borderRadius:'8px'});F(t,t+1.3,p=>b.style.clipPath=`inset(0 0 ${100-E.io(p)*100}% 0)`);S(t,'swish',.6);const k=el(T.w,'abs en',String(n),{left:l+w/2-32+'px',top:t0+h/2-32+'px',width:'64px',height:'64px',borderRadius:'50%',background:'#3C6E4F',color:'#fff',fontSize:'42px',fontWeight:600,textAlign:'center',lineHeight:'62px'});A(k,t+.5,.5,{s:1,o:1},'back',{s:.2,o:0});S(t+.5,'pluckhi',.8)});
 flip(s,13.5);}
{// key points
 const s=zTop(scene('c',13.4,29,'cream'),18);const T=tablet(s,['zh_read','zh_tap']);say(s,'點一段，\n重點先到。',14.2,18.9,'不用翻譯，直接整理。');say(s,'這段在說什麼，\n一眼就懂。',19.2,23.4);say(s,'覺得太難？\n「說白一點」。',23.7,null,'按一下，換成更好懂的講法。');
 T.cam(14.4,1,250,400,1.7);T.tap(230,392,16.0);DOM.zhhl.forEach((r,i)=>mk6(T.w,r,16.1+i*.16));S(16.1,'marker',.8);T.show('zh_tap',17.0,.25);S(17.0,'pop',.8);T.cam(17.3,1.1,960,230,1.7);
 const c=comp(s,DOM.zhpop,400,2.35,POP);pos(c,760,250);A(T.d,19.3,.6,{o:.25,s:.95},'io');A(c,19.4,.6,{y:0,o:1},'back',{y:400,o:0});S(19.4,'swish',.8);type(chars(c.$('.zh')),19.9,1.9,{step:2,g:.6});
 const b=[...c.$$('button,.act')].find(x=>x.textContent.trim()==='說白一點');late(()=>{seek(24.4);const r=box(b);tap(s,r.cx,r.cy,25)});A(b,25,.1,{s:.88},'out');A(b,25.1,.4,{s:1.12},'back');A(b,25.6,.4,{s:1},'out');
 const pw=pos(el(s,'abs'),150,690);pip(pw,240,{look:[[24.6,8,-4],[27,0,0]]});A(pw,24.2,.6,{y:0},'back',{y:600});S(24.2,'pop',.7);whip(s,zTop(scene('d',28.2,44.2,'cream'),17),28.2);}
{// citations
 const s=ID('d');const T=tablet(s,['zh_read','zh_cite']);say(s,'（林書語，2021）\n到底是哪篇？',28.7,32.9);say(s,'點一下，\n文獻浮出來。',33.2,37.6,'不必翻到最後一頁再翻回來。');say(s,'想看完整清單，\n一鍵跳過去。',37.9,null);
 T.cam(28.2,.01,250,340,1.9);const r=DOM.cites[0];mk6(T.w,[r[0],r[1]+2,r[2],r[3]-5],30.2,.5);S(30.2,'marker',.7);T.tap(r[0]+r[2]/2,r[1]+r[3]/2,33.5);T.show('zh_cite',33.7,.25);S(33.7,'pop',.9);T.cam(34,1,260,400,2.0);T.tap(94,466,38.6);
 A(T.im.zh_cite,39.1,.3,{o:0},'out');T.cam(39.1,1.2,545,590,1.9);S(39.1,'whoosh',.6);const b=ring(T.w,390,548,300,46,40.4);mk6(T.w,[392,552,296,40],40.5,.5);S(40.5,'marker',.8);flip(s,43.3);}
{// typographic beat
 const s=zTop(bg(scene('e',43.2,48.9),...hue.leaf),16);['照順序。','看重點。','查出處。'].forEach((x,i)=>{const h=head(s,x,150+i*560,410,130,44+i*.9,null,{color:i===1?INK:'#fff'});S(44+i*.9,i===2?'boom':'land',.7)});flip(s,48.0);}
{// whole view
 const s=zTop(scene('f',47.9,58.4,'wine'),15);const T=tablet(s,['zh_tap'],{x:354,y:190,k:1});A(T.d,48.2,1.2,{y:0,rx:0,s:.92},'out5',{y:700,rx:30,s:.92});S(48.3,'whooshup',.7);head(s,'中文、英文，同一個 Pip。',0,54,72,48.9,null,{w:W,align:'center',color:'#FFF6EC'});
 [['照欄位讀',70,420,50.4,'#5DB35E'],['段落重點',1590,330,51.2,'#F6D23E'],['引用可以點',50,700,52.0,'#7DA0BE'],['說白一點',1600,610,52.8,'#FBF0D6']].forEach(([x,l,t0,t,c],i)=>{const d=el(s,'abs',x,{left:l+'px',top:t0+'px',fontSize:'46px',fontWeight:700,background:c,color:INK,border:'5px solid '+INK,borderRadius:'14px',padding:'14px 28px',whiteSpace:'nowrap'});A(d,t,.5,{s:1,o:1,r:[-4,3,3,-3][i]},'back',{s:.3,o:0,r:0});S(t,'pop',.8);A(d,t+.6,5,{y:-14},'sine')});
 T.cam(54,3,590,380,1.06,'sine');flip(s,57.5);}
{const s=zTop(scene('g',57.4,61.6,'cream'),14);head(s,'母語，也值得讀得輕鬆。',0,400,120,58.1,null,{w:W,align:'center'});sub(s,'重點由 AI 整理，記得對照原文。',0,600,36,58.9,null,{w:W,align:'center',color:'#6d6155'});flip(s,60.7);}
endcard(60.6,67.2,'中文論文，也讀得懂。',{z:9});
}
