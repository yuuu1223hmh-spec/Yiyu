// 04 一篇論文長成一棵樹  33.6s, no captions until the very end
window.SCORE={song:'garden',dur:34.8,bars:['box','box','arp','arp','arp','arpk','arpk','arpk','groove','hook','full','hook','break'],final:31.2,rise:[19.2,28.8],quiet:[]};
{const s=zTop(scene('a',0,30.4,'cream'),10);
 const cam=el(s,'abs',null,{width:'0',height:'0',left:'540px',top:'960px'}),w=el(cam,'abs',null,{width:'0',height:'0',transformOrigin:'0 0'});
 const GY=1500,wood='#5a4636';
 const g=svg(w,10,10,'',{});const G=g.querySelector('svg');const add=(h)=>{const x=document.createElementNS('http://www.w3.org/2000/svg','g');x.innerHTML=h;G.appendChild(x);return x};
 const P1=(d,c,sw,t,dur,e='io')=>{const x=add(doodle(d,c,sw));draw(x.querySelector('path'),t,dur,e);return x.querySelector('path')};
 // ground, paper as soil
 P1(`M-430 ${GY+18} C-200 ${GY+4} 200 ${GY+30} 430 ${GY+14}`,INK,8,.3,1.2);
 // paper seed
 const pap=el(w,'abs',null,{left:'-150px',top:GY-420+'px',width:'300px',height:'390px',background:'#fff',border:'5px solid '+INK,borderRadius:'6px',padding:'26px 22px',fontFamily:'var(--f-en)',fontSize:'17px',lineHeight:1.32,color:'#4a423a',overflow:'hidden'});
 pap.innerHTML='<b style="font-size:23px;line-height:1.15;display:block;margin-bottom:12px;color:#1E1A17">Trust, Distance, and Delegation</b>'+'Early integration scholarship assumed a permissive consensus in which citizens deferred to elite bargaining over the direction of the European project. More recent work instead describes a constraining dissensus that limits what national governments can agree to in Brussels.';
 A(pap,.4,.8,{y:0,o:1,r:0},'back',{y:-500,o:0,r:-12});S(.9,'land',.6);A(pap,2.2,.7,{sy:.06,sx:.5,y:200},'io');A(pap,2.9,.5,{o:0,y:230,s:.3},'in');S(2.3,'page',.7);S(3.0,'pop',.6);
 // trunk
 const TX=(y)=>26*Math.sin((GY-y)/190);const trunk=(y0,y1)=>{let d='';for(let y=y0;y>=y1;y-=20)d+=(d?'L':'M')+(TX(y)).toFixed(1)+' '+y;return d};
 const tr=P1(trunk(GY+8,-560),wood,34,3.3,16.6,'lin');
 // branches: [y, dir, title, en, colour, [[child,en],...]]
 const BR=[[1120,-1,'理論背景','','#9B2F35',[['寬容共識','permissive consensus'],['約束性異議','constraining dissensus']]],[800,1,'核心論點','','#27496D',[['感知距離','perceived distance'],['程序不透明','opaque procedures']]],[480,-1,'資料與方法','','#3C6E4F',[['歐洲民意調查','2010–2024'],['多層次邏輯迴歸','multilevel logit']]],[160,1,'主要發現','','#B8642A',[['越熟悉，越信任','familiarity'],['制度品質低處最明顯','strongest effect']]],[-160,-1,'政策意涵','','#6B4A7A',[['民主赤字','democratic deficit'],['恢復正當性','legitimacy']]]];
 const tAt=y=>3.3+(GY+8-y)/(GY+568)*16.6;let n=0;
 const label=(x,y,zh,en,c,big,t,dir)=>{const d=el(w,'abs',null,{left:x+'px',top:y+'px',width:'0',zIndex:5});const i=el(d,'abs',`<div style="white-space:nowrap;font-weight:${big?700:600};font-size:${big?46:36}px;line-height:1.25;padding:${big?'6px 18px':'2px 8px'};${big?`background:${c};color:#FFF6EC;border:5px solid ${INK};border-radius:12px`:`border-bottom:5px solid ${c};background:rgba(246,240,228,.94)`}">${zh}</div>${en?`<div class="en" style="font-size:24px;color:#7A6E62;padding:2px 8px;background:rgba(246,240,228,.94);white-space:nowrap">${en}</div>`:''}`);if(dir<0)i.style.left='auto',i.style.right='0';if(dir===0)i.style.left='-90px';
  A(i,t,.55,{s:1,o:1,y:0},'back',{s:.3,o:0,y:26});S(t,big?'pluckhi':'pluck',.75,dir*.3);return d};
 const lv=[];const sprout=(x,y,r,t,c)=>{const d=leaf(w,{left:x-6+'px',top:y-30+'px',transformOrigin:'6px 30px'},c);d.style.transformOrigin='6px 30px';const ph=n++*.7;F(0,40,(p,u)=>{const q=E.back(clamp((u-t)/.5));d.style.visibility=u>t?'visible':'hidden';d.style.transform=`rotate(${r+Math.sin(u*1.8+ph)*5}deg) scale(${Math.max(0.001,q)})`})};
 BR.forEach(([y,dir,zh,en,c,kids],i)=>{const t=tAt(y)+.1,x0=TX(y),x1=dir*165,yy=y-90;
  P1(`M${x0} ${y} C${x0+dir*70} ${y-10} ${x1-dir*30} ${y-50} ${x1} ${yy}`,wood,18,t,.7);
  label(x1+dir*-60,yy-66,zh,en,c,1,t+.6,dir);sprout(x0+dir*70,y-26,dir>0?-40:-140,t+.4,'#7CC57D');
  kids.forEach(([k,ke],j)=>{const ky=yy-[-120,-0][0]*0+(j?-190:78),kx=dir*(j?250:270);const tt=t+1.15+j*.55;
   P1(`M${x1+dir*40} ${yy-(j?60:-6)} C${x1+dir*70} ${yy+(j?-110:40)} ${kx-dir*30} ${ky+(j?70:0)} ${kx} ${ky+(j?52:4)}`,wood,9,tt,.45);
   label(kx-dir*150,ky+(j?-30:8),k,ke,c,0,tt+.35,dir);sprout(kx+dir*(j?6:70),ky+(j?44:40),dir>0?(j?-60:10):(j?-120:170),tt+.4,j?'#5DB35E':'#A5D27A');sprout(kx-dir*26,ky+(j?66:0),dir>0?-110:-70,tt+.55,'#7CC57D')})});
 // crown
 [[-90,-600,-150],[-50,-640,-120],[0,-660,-90],[50,-640,-50],[90,-600,-20],[-30,-590,-105],[40,-590,-70]].forEach(([x,y,r],i)=>sprout(x*.35+TX(-560),y+40,r,19.9+i*.1,['#5DB35E','#7CC57D','#A5D27A'][i%3]));
 const star=svg(w,120,120,`<g filter="url(#boil)" transform="translate(60 62) rotate(10) scale(3.4)"><path d="M0 -14 L4 -4.5 L14 -4 L6.5 2.5 L9 12.5 L0 7 L-9 12.5 L-6.5 2.5 L-14 -4 L-4 -4.5 Z" fill="#F6D23E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></g>`,{left:TX(-560)-60+'px',top:'-740px'});A(star,20.8,.6,{s:1,r:0,o:1},'back',{s:.1,r:-120,o:0});S(20.8,'final',.9);
 // Pip
 const pw=pos(el(w,'abs'),-420,GY-210);pip(pw,190,{look:[[3.2,6,0],[5,6,-5],[24,5,-6],[27,0,0]]});A(pw,1.2,.8,{x:0},'back',{x:-600});S(1.3,'pop',.6);A(pw,21.4,.2,{y:-60},'out');A(pw,21.6,.5,{y:0},'spring');
 // camera follows the growing tip, then the whole tree
 const at=(x,y,k)=>({x:-x*k,y:-y*k,s:k});A(w,0,.01,at(0,1230,1.14),'lin',at(0,1230,1.14));A(w,2.6,1.6,at(0,1230,1.16),'io');
 F(4.2,19.2,()=>{});const Y=[1040,720,400,80,-240];Y.forEach((y,i)=>A(w,tAt(BR[i][0])-.5,2.6,at(0,y,1.16),'sine'));
 A(w,20.0,2.6,at(0,300,.66),'io5');S(20.1,'whooshdown',.6);A(w,22.7,6,at(0,300,.675),'sine');
 // breeze: loose leaves
 for(let i=0;i<14;i++){const d=leaf(s,{},['#5DB35E','#7CC57D','#A5D27A'][i%3]);F(23,30,(p,t)=>{const u=(t-23-i*.32)/3.4;d.style.visibility=u>0&&u<1?'visible':'hidden';d.style.transform=`translate(${-100+u*1300}px,${300+i*83%900+Math.sin(u*9+i)*90}px) rotate(${u*500+i*30}deg)`})}S(23.2,'whoosh',.5);S(25.4,'whoosh',.35);
 head(s,'一篇論文，長成一棵樹。',0,130,78,24.2,null,{w:W,align:'center'});flip(s,28.8,.8);}
endcard(28.7,34.8,'心智圖，\n點一下就往下長。',{z:9});
