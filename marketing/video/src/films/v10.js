// 10 一眼抓住：這頁你看得懂幾個字 12s（畫面都是 v53 實際截圖，論文為虛構）
window.SCORE={song:'drift',noplk:true,dur:12,bars:['half','half','groove','hook'],final:9.6,rise:[],quiet:[]};
const WD={"proliferation": [52.5, 20.7, 100.4, 31.3], "heterogeneous": [140.3, 34.9, 195.7, 45.6], "ubiquitous": [49.1, 75.4, 89.6, 86.1], "diminished": [177.8, 122.7, 220.5, 133.3], "presupposes": [218.6, 136.2, 265.5, 146.8], "irrespective": [163.4, 149.7, 208.1, 160.3], "plausible": [94.9, 176.7, 129.6, 187.3], "consolidation": [94.9, 190.9, 146.6, 201.6], "longitudinal": [89.2, 210.4, 135.6, 221.1], "mitigate": [157.9, 223.9, 189.3, 234.6], "mnemonic": [106.6, 251.7, 147.1, 262.3], "discrepancies": [100.4, 298.2, 152.1, 308.8], "predominance": [174.4, 339.4, 228.7, 350.1], "notwithstanding": [92.6, 366.4, 156.8, 377.1], "susceptible": [22.7, 413.7, 65.3, 424.3], "consequential": [76.9, 427.2, 132.1, 437.8], "intermittently": [77.2, 454.2, 129.4, 464.8], "dichotomy": [108.7, 514.9, 151.6, 525.6]};
const K=1080/306.14; // 紙寬 306pt 對滿畫面
const im=(p,f,w,st={})=>{const d=el(p,'abs',`<img src="img/${f}.png" style="width:${w}px;display:block">`,st);return d};
// 一張紙，可以把任何一個字移到畫面指定的位置
function paper(s){const w=el(s,'abs',null,{width:'1080px',height:'1921px',transformOrigin:'0 0'});im(w,'hk_page',1080);
 const at=(k,z,cy=640,cx=540)=>{const b=WD[k],x=(b[0]+b[2])/2*K,y=(b[1]+b[3])/2*K;let X=cx-x*z;X=clamp(X,1080-1080*z,0);const Y=clamp(cy-y*z,1920-1921*z,0);return{x:X,y:Y,s:z}};
 const pt=(k,z,cy)=>{const a=at(k,z,cy),b=WD[k];return[a.x+(b[0]+b[2])/2*K*z,a.y+(b[1]+b[3])/2*K*z]};
 const line=(k,t,c='#9B2F35')=>{const b=WD[k],l=el(w,'abs',null,{left:b[0]*K+'px',top:(b[3]-.6)*K+'px',width:(b[2]-b[0])*K+'px',height:'5px',borderRadius:'3px',background:c,transformOrigin:'0 50%'});A(l,t,.16,{sx:1},'out',{sx:0});return l};
 const hl=(k,t)=>{const b=WD[k],l=el(w,'abs',null,{left:b[0]*K-3+'px',top:(b[1]+.4)*K+'px',width:(b[2]-b[0])*K+6+'px',height:(b[3]-b[1]-.2)*K+'px',background:'rgba(246,210,62,.6)',mixBlendMode:'multiply',transformOrigin:'0 50%'});A(l,t,.18,{sx:1},'out',{sx:0});return l};
 return{w,at,pt,line,hl}}
const tag=(s,txt,x,y,z,o={})=>el(s,'abs',txt,{left:x+'px',top:y+'px',fontSize:z+'px',fontWeight:700,lineHeight:1.3,letterSpacing:'.01em',padding:`${z*.1}px ${z*.26}px ${z*.14}px`,background:o.bg||INK,color:o.c||'#FFF6EC',whiteSpace:'nowrap',borderRadius:'10px',...(o.st||{})});

{ // 0-6.7 同一張紙：先給一整頁，再點進去
const s=zTop(scene('a',0,7.3,''),10);s.style.background='#fff';const P=paper(s);
A(P.w,0,.01,{x:0,y:0,s:1},'lin',{x:0,y:0,s:1});A(P.w,0,1.8,{x:-16,y:-20,s:1.03},'lin');
// 不會的字一個一個被畫線：越來越多
['proliferation','heterogeneous','diminished','presupposes','irrespective','consolidation','longitudinal','mnemonic','discrepancies','predominance','notwithstanding','consequential','intermittently','dichotomy'].forEach((k,i)=>{const t=.22+i*.088;P.line(k,t);if(i%2===0)S(t,'pencil',.32,(i%5-2)*.2)});
const q1=tag(s,'這頁，你看得懂',70,640,120),q2=tag(s,'幾個字？',70,812,170,{bg:'#F6D23E',c:INK});
A(q1,1.72,.28,{x:-1200},'in');A(q2,1.78,.28,{x:-1200},'in');S(1.74,'whoosh',.6);
const go=(k,z,t,d,cy)=>A(P.w,t,d,P.at(k,z,cy),'io');
const card=(k,t,t1,w,y,x=(1080-w)/2)=>{const c=im(s,'hk_'+k,w,{left:x+'px',top:y+'px',borderRadius:'16px',overflow:'hidden',border:'3px solid '+INK,boxShadow:'0 40px 90px rgba(43,38,34,.38)',transformOrigin:'50% -8%'});A(c,t,.42,{s:1,y:0,o:1},'back',{s:.55,y:-60,o:0});A(c,t1,.16,{o:0,s:.96},'in');S(t,'pop',.9)};
go('ubiquitous',2.5,1.85,.7,640);const p0=P.pt('ubiquitous',2.5,640);tap(s,...p0,2.7);P.hl('ubiquitous',2.72);card('ubiquitous',2.78,4.3,960,760);
[['plausible',4.8],['mitigate',5.45],['susceptible',6.05]].forEach(([k,t],i)=>{go(k,2.3,t-.3,.28,760);const p=P.pt(k,2.3,760);
 const r=el(s,'abs tapr',null,{left:p[0]-60+'px',top:p[1]-60+'px'});A(r,t,.02,{o:.9},'lin',{o:0});A(r,t,.5,{s:1.5},'out',{s:.35});A(r,t+.04,.45,{o:0},'out');S(t,'tap',.8);P.hl(k,t);card(k,t+.03,i<2?t+.38:6.95,900,Math.max(870,p[1]+75))});
const c1=tag(s,'不會的，點一下',0,300,104,{st:{left:'50%',translate:'-50% 0'}});A(c1,4.3,.4,{y:0,o:1,s:1},'back',{y:-80,o:0,s:.8});S(4.36,'swish',.5)}

{ // 6.7-9.3 查過的字自己排進生字本
const s=zTop(scene('b',6.7,9.9),11);bg(s,'#FBDD5C','#F6D23E','#EBC42B');whip(document.getElementById('a'),s,6.7,.55);
head(s,'查過的，幫你記著',0,250,118,6.95,null,{st:.03,color:INK,w:W,align:'center'});
const bx=el(s,'abs',null,{left:'70px',top:'450px',width:'940px',background:'#F4EEE2',border:'3px solid '+INK,borderRadius:'18px',padding:'14px 40px 0',boxShadow:'0 34px 80px rgba(90,60,10,.3)',height:'900px',overflow:'hidden'});A(bx,6.95,.6,{y:0},'back',{y:1200});
let y=14;[484,484,596,596].forEach((h,i)=>{const H=h*854/1432,r=im(bx,'hk_w'+i,854,{left:'40px',top:y+'px'});y+=H-0;const t=7.35+i*.3;A(r,t,.45,{x:0,o:1},'out5',{x:900,o:0});S(t,'card',.8);S(t+.16,'tick',.7)});bx.style.height=y+6+'px';A(bx,8.5,.8,{y:-10},'sine')}

{ // 9.3-12 回到同一頁，Pip 從後面探頭；最後接回開頭
const s=zTop(scene('c',9.2,12.01),12);s.style.background='#fff';whip(document.getElementById('b'),s,9.2,.5);
const P=paper(s);A(P.w,9.2,.01,{x:0,y:0,s:1},'lin',{x:0,y:0,s:1});
const v=el(s,'abs',null,{width:'1080px',height:'1920px',background:'rgba(251,247,239,.9)'});A(v,11.66,.3,{o:0},'io');
const hd=tag(s,'Pip',0,330,190,{bg:'#9B2F35',st:{left:'50%',translate:'-50% 0',padding:'10px 60px 22px',borderRadius:'18px'}});A(hd,9.62,.5,{s:1,o:1},'back',{s:.6,o:0});
const l2=el(s,'abs head','免費，打開就能用',{top:'660px',width:'1080px',textAlign:'center',fontSize:'108px'});A(l2,9.85,.45,{y:0,o:1},'out5',{y:60,o:0});
const u=tag(s,'網址在自介',0,845,64,{bg:'#F6D23E',c:INK,st:{left:'50%',translate:'-50% 0'}});A(u,10.15,.45,{y:0,o:1},'back',{y:60,o:0});
const hole=el(s,'abs',null,{left:'0',top:'960px',width:'1080px',height:'960px'});const pw=el(hole,'abs',null,{left:'305px',top:'165px'});pip(pw,470,{look:[[9.9,-6,-6],[10.5,6,-6],[11,0,-8]]});A(pw,9.75,.7,{y:0,r:0},'back',{y:1000,r:8});S(9.85,'pop',.8);A(pw,11.5,.3,{y:1050},'in');
const nt=sub(s,'畫面為實際操作截圖，論文內容為虛構示範',0,1705,26,10.3,null,{w:W,align:'center',color:'#85776a'});
[hd,l2,u,nt].forEach((e,i)=>A(e,11.5+i*.03,.22,{o:0},'in'))}
