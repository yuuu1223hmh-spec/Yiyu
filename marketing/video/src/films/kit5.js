// "15 秒學會一招" template
function lesson(no,title,color,steps,endline){ // steps: [caption, t0, t1, fn(scene)]
 const DUR=17.4;window.SCORE={song:['uke','chip','bossa'][no-1],dur:DUR,bars:['hook','groove','groove','hook','full','break'],final:14.4,rise:[2.1],quiet:[]};
 const s=zTop(bg(scene('t',0,2.9),...hue[color]),10);
 const n=el(s,'abs',`15 秒學會一招`,{left:'80px',top:'330px',fontSize:'44px',fontWeight:700,background:INK,color:'#FFF6EC',padding:'12px 30px',borderRadius:'10px'});A(n,.05,.5,{x:0,r:-2},'back',{x:-700,r:-8});S(.1,'swish',.7);
 head(s,title,80,470,132,.2,null,{st:.03,color:color==='mustard'?INK:'#fff'});S(.25,'boom',.6);
 const big=el(s,'abs en',String(no),{left:'70px',top:'1010px',fontSize:'620px',lineHeight:1,fontWeight:600,color:'rgba(30,26,23,.13)'});A(big,.2,.8,{x:0},'out5',{x:-400});
 const pw=pos(el(s,'abs'),560,1060);pip(pw,440,{look:[[.6,-6,-5],[1.6,0,0]]});A(pw,.35,.7,{y:0},'back',{y:1100});S(.45,'pop',.9);
 const m=zTop(scene('m',2.2,12.6,'cream'),11);iris(m,2.2,780,1300,.7);
 steps.forEach(([c,a,b,fn],i)=>{const k=el(m,'abs en',String(i+1),{left:'80px',top:'196px',width:'92px',height:'92px',borderRadius:'50%',background:'#9B2F35',color:'#FFF6EC',fontSize:'58px',fontWeight:600,textAlign:'center',lineHeight:'90px'});A(k,a,.45,{s:1,r:0,o:1},'back',{s:.2,r:-90,o:0});A(k,b-.25,.2,{o:0},'in');S(a,'pop',.5);cap(m,c,a+.05,b,{y:310,size:88});fn(m,a,b)});
 flip(m,11.75,.8);endcard(11.65,DUR,endline,{z:9});
 const o=el(document.getElementById('stage'),'abs',null,{left:'80px',top:'120px',width:'920px',height:'12px',borderRadius:'6px',background:'rgba(30,26,23,.16)',zIndex:100,overflow:'hidden'}),f=el(o,'',null,{height:'100%',background:INK});F(0,11.8,p=>f.style.width=p*100+'%');F(0,15.4,(p,t)=>o.style.opacity=t>11.8?0:1);}
// page image cropped and magnified; coordinates are the app's own css px
function crop(p,img,x,y,k,o={}){const l=o.l??80,t=o.t??620;const d=el(p,'abs sh',null,{left:l+'px',top:t+'px',width:(o.w??920)+'px',height:(o.h??900)+'px',overflow:'hidden',borderRadius:'10px',border:'2px solid var(--line)',background:'#fff'});const w=el(d,'abs',null,{width:'1180px',height:'820px',transformOrigin:'0 0'});const m=document.createElement('img');m.src=`img/${img}.png`;m.style.cssText='position:absolute;left:0;top:0;width:1180px;height:820px';w.appendChild(m);const at=(x,y,k)=>({x:-x*k,y:-y*k,s:k});A(w,0,.01,at(x,y,k),'lin',at(x,y,k));return{d,w,at,m,to:(px,py)=>[l+(px-x)*k,t+(py-y)*k]}}
const mark=(w,r,t,d=.32)=>{const h=el(w,'abs',null,{left:r[0]-1+'px',top:r[1]-2+'px',width:r[2]+2+'px',height:r[3]+5+'px',background:'rgba(246,210,62,.45)',transformOrigin:'0 50%',mixBlendMode:'multiply'});A(h,t,d,{sx:1},'io',{sx:0});return h};
