// browser window with an inner camera; coordinates are the app's own css px (1180x820)
function tablet(s,imgs,o={}){const k=o.k??1,x=o.x??668,y=o.y??96;const d=el(s,'abs',null,{left:x+'px',top:y+'px',border:'3px solid #1E1A17',borderRadius:'18px',overflow:'hidden',background:'#F4EEE2',boxShadow:'0 40px 90px rgba(60,35,20,.3)',transformOrigin:'50% 50%'});
 const bar=el(d,'',null,{position:'relative',height:'52px',background:'#EFE6D6',borderBottom:'2px solid #1E1A17',boxSizing:'border-box'});['#9B2F35','#F6D23E','#5DB35E'].forEach((c,i)=>el(bar,'abs',null,{left:20+i*28+'px',top:'16px',width:'17px',height:'17px',borderRadius:'50%',background:c}));
 const url=el(bar,'abs en','readwithpip.pages.dev',{left:'50%',top:'8px',width:'520px',marginLeft:'-260px',height:'34px',lineHeight:'33px',textAlign:'center',fontSize:'21px',color:'#4b4137',background:'#FFFCF5',borderRadius:'17px'});
 const scr=el(d,'',null,{position:'relative',overflow:'hidden',width:1180*k+'px',height:820*k+'px',background:'#F4EEE2'});const w=el(scr,'abs',null,{width:'1180px',height:'820px',transformOrigin:'0 0'});
 const im={};imgs.forEach(n=>{const m=document.createElement('img');m.src=`img/${n}.png`;m.style.cssText='position:absolute;left:0;top:0;width:1180px;height:820px';w.appendChild(m);im[n]=m});
 let cur=[590,410,1];const st=(cx,cy,z)=>{const q=k*z;let tx=590*k-cx*q,ty=410*k-cy*q;tx=Math.min(0,Math.max(1180*k-1180*q,tx));ty=Math.min(0,Math.max(820*k-820*q,ty));return{x:tx,y:ty,s:q}};
 A(w,0,.01,st(...cur),'lin',st(...cur));
 const api={d,w,im,scr,url,cam(t,dur,cx,cy,z,e='io5'){cur=[cx,cy,z];A(w,t,dur,st(cx,cy,z),e)},
  show(n,t,dur=.25,from){A(im[n],t,dur,{o:1,x:0,y:0},from?'out5':'out',Object.assign({o:0},from||{}))},
  tap(px,py,t){const q=st(...cur);tap(s,x+3+q.x+px*q.s,y+55+q.y+py*q.s,t)}};return api}
const mk6=(w,r,t,d=.32,c='rgba(246,210,62,.45)')=>{const h=el(w,'abs',null,{left:r[0]-1+'px',top:r[1]-2+'px',width:r[2]+2+'px',height:r[3]+5+'px',background:c,transformOrigin:'0 50%',mixBlendMode:'multiply'});A(h,t,d,{sx:1},'io',{sx:0});return h};
const ring=(w,x,y,ww,h,t,t1)=>{const r=el(w,'abs',null,{left:x+'px',top:y+'px',width:ww+'px',height:h+'px',border:'3px solid #9B2F35',borderRadius:'9px',boxShadow:'0 0 0 6px rgba(155,47,53,.16)'});A(r,t,.45,{o:1,s:1},'back',{o:0,s:1.35});S(t,'pluckhi',.6);if(t1)A(r,t1,.25,{o:0},'in');return r};
const sayLen=l=>[...l].reduce((n,c)=>n+(/[ -~]/.test(c)?.56:/[，。？]$/.test(c)?.62:1),0);
const say=(s,txt,t,t1,small)=>{const L=txt.split('\n'),z=Math.min(70,Math.floor(520/Math.max(...L.map(sayLen))/1.025));head(s,txt,110,330,z,t,t1,{st:.025});if(small)sub(s,small,114,330+L.length*z*1.34+26,31,t+.35,t1,{color:'#6d6155'})};
