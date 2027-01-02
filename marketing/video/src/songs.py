# One tune per film. Runs inside score.py. Everything is written in D major / B minor and moved by TR,
# so the tuned sound effects always stay in key. Stems are level-matched before mixing.
from scipy.signal import lfilter
STEM={};FXN=np.random.default_rng(5)
def P(st,t,x,g=1,p=0):
    b=STEM.setdefault(st,np.zeros((N,2)));i=int(t*SR)
    if i<0 or i>=N:return
    x=x[:N-i]
    if x.ndim==2:b[i:i+len(x)]+=x*g;return
    a=(p+1)*np.pi/4;b[i:i+len(x),0]+=x*g*np.cos(a)*1.3;b[i:i+len(x),1]+=x*g*np.sin(a)*1.3
MEMO={}
def memo(fn):
    def w(*a):
        k=(fn.__name__,)+a
        if k not in MEMO:MEMO[k]=fn(*a)
        return MEMO[k]
    return w
@memo
def ks(m,d,br,dec):   # plucked string: guitar, uke, harp, zheng, pizzicato, upright bass
    h=f(m);p=int(SR/h);n=int(d*SR)+400;e=np.zeros(n);r=np.random.default_rng(m)
    bu=r.uniform(-1,1,p);bu=filt(np.tile(bu,3),'low',br*.7,1)[p:2*p];bu-=bu.mean();pk=int(p*.18);bu=bu-.7*np.roll(bu,pk);e[:p]=bu
    q=dec**(1/h);a=np.zeros(p+2);a[0]=1;a[p]=-.5*q;a[p+1]=-.5*q;y=lfilter([1],a,e)
    s=np.arange(int(d*SR))*h*(p+.5)/SR;y=np.interp(s,np.arange(n),y);y/=np.abs(y).max()+1e-9;y*=np.minimum(1,s/(h*.003))
    return fade(y,min(.12,d*.3))
@memo
def ep(m,d,v):
    t=tt(d);h=f(m);x=np.sin(2*np.pi*h*t+1.5*v*np.exp(-t*3.2)*np.sin(2*np.pi*h*t))+.12*v*np.sin(2*np.pi*h*14*t)*np.exp(-t*22)
    return fade(x*np.minimum(1,t/.004)*np.exp(-t*1.25)*(1+.16*np.sin(2*np.pi*4.6*t)),.15)
@memo
def flute(m,d):
    t=tt(d+.12);h=f(m);vb=.006*np.minimum(1,(t/.45)**2)*np.sin(2*np.pi*5.1*t);ph=2*np.pi*h*(t+np.cumsum(vb)/SR)
    x=np.sin(ph)+.28*np.sin(2*ph)+.09*np.sin(3*ph)+.05*filt(FXN.standard_normal(len(t)),'band',[h*.9,min(h*2.4,9000)])*2
    return x*np.minimum(1,t/.06)*np.clip((d+.12-t)/.12,0,1)*(.8+.2*np.minimum(1,t/.3))
@memo
def pulse(m,d,du):
    t=tt(d);h=f(m);x=sum(np.sin(np.pi*k*du)/k*np.cos(2*np.pi*h*k*t) for k in range(1,int(min(9000/h,30))+1));return fade(x*np.minimum(1,t/.003)*np.exp(-t*3),.02)
@memo
def syn(m,d):
    t=tt(d);h=f(m);return fade(sum(np.sin(2*np.pi*h*k*t)/k*np.exp(-t*(3+2.1*k)) for k in range(1,15))*np.minimum(1,t/.002),.03)
@memo
def sbass(m,d):
    t=tt(d);h=f(m);return fade(sum(np.sin(2*np.pi*h*k*t)/k**1.6*np.exp(-t*.9*k) for k in range(1,9))*np.minimum(1,t/.006),.04)
@memo
def vib(m,d):
    t=tt(d);h=f(m);return fade((np.sin(2*np.pi*h*t)+.3*np.sin(2*np.pi*h*4*t)*np.exp(-t*7))*np.exp(-t*1.7)*(1+.35*np.sin(2*np.pi*5.5*t))*np.minimum(1,t/.002),.2)
def strings(ms,d,a=.7):
    t=tt(d);o=np.zeros((len(t),2))
    for m in ms:
        for c,det in((0,-.07),(1,.08),(0,.03),(1,-.04)):
            w=f(m+det);ph=FXN.random()*6;vb=1.2*np.sin(2*np.pi*(4.8+FXN.random())*t+ph);o[:,c]+=sum(np.sin(2*np.pi*w*k*t+k*(ph+.02*vb))/k**1.25 for k in range(1,min(12,int(5500/w))+1))
    return o*(np.minimum(1,t/a)*np.clip((d-t)/.7,0,1))[:,None]
if SC.get('noplk'):ks=lambda m,d,br,dec:ep(m,d,.5)   # nothing plucked
hat=lambda l:shk(l)
KS=filt(K,'low',420)
def tri(m,d,du=0):
    t=tt(d);h=f(m);return fade(sum(np.cos(2*np.pi*h*k*t)/k**2 for k in(1,3,5,7))*np.minimum(1,t/.005)*np.exp(-t*3.4),.03)
def clap():
    t=tt(.25);x=filt(nz(.25),'band',[900,4200]);return fade(x*sum(np.exp(-abs(t-o)*300) for o in(.004,.016,.029))+x*np.exp(-t*24)*.35,.03)
def rim():
    t=tt(.08);return fade((np.sin(2*np.pi*1720*t)+.6*np.sin(2*np.pi*820*t))*np.exp(-t*90),.01)
def wood(h):
    t=tt(.14);return fade(np.sin(2*np.pi*h*t)*np.exp(-t*48),.02)
def tom():
    t=tt(.7);return fade(np.sin(2*np.pi*(68*t+3*(1-np.exp(-22*t))))*np.exp(-t*6)+.12*filt(nz(.7),'low',900)*np.exp(-t*30),.1)
def ride():
    t=tt(.5);return fade(filt(nz(.5),'high',6000)*np.exp(-t*9)*.5+sum(np.sin(2*np.pi*h*t) for h in(3110,4270,5830))*.12*np.exp(-t*14),.05)
def sleigh():
    t=tt(.22);return fade(sum(np.sin(2*np.pi*h*t+i) for i,h in enumerate((5210,6130,7040,8290)))*.25*np.exp(-t*22)+filt(nz(.22),'high',7000)*np.exp(-t*30)*.5,.03)
CP,RM,TM,RD,SL=filt(clap(),'low',3200),filt(rim(),'low',3000),filt(tom(),'low',700),filt(ride(),'low',8000),sleigh();SNS=filt(SN,'low',3200)
def k_(t,g=1):P('kick',t,KS,g);kicks.append(t)
C={'D':(38,[57,61,64,66]),'Bm':(35,[57,61,62,66]),'G':(43,[59,62,66,69]),'A':(33,[57,59,62,64]),'A7':(33,[55,61,64,69]),'Em':(40,[55,59,62,66]),'F#m':(42,[57,61,64,69]),'D/F#':(42,[57,62,66,69])}
GT={'D':[38,50,57,62,66],'A':[45,52,57,61,64],'Bm':[35,54,59,62,66],'G':[43,50,59,62,67],'Em':[40,52,55,59,64]}
LV={'sil':0,'night':1,'sparse':1,'break':1,'box':2,'arp':2,'half':3,'arpk':3,'groove':3,'hook':4,'full':5}
bars_=[LV[x] for x in SC['bars']]
def each(prog,fn):
    for b,L in enumerate(bars_):
        if L: fn(b,b*BAR,prog[b%len(prog)],L,bars_[b-1] if b else 0)
def padc(t,ch,g=1,lo=0):P('pad',t,strings([m+lo for m in C[ch][1]],BAR+.6),g)
def line(st,t,ns,ins,u=B,g=1,p=.1,sw=0):
    for n in ns:
        q,m=n[0],n[1];d=(n[2] if len(n)>2 else 1)*u
        P(st,t+q*u+(sw if round(q*4)%2 else 0),ins(m,d),g,p)
# ---------------------------------------------------------------- 1 late-night lo-fi
def lofi():
    pr=['D','F#m','G','A','D','F#m','G','A'];M=[[(.5,74),(1,78),(2,76),(3.5,74)],[(0,73),(1.5,69,2)],[(.5,71),(1,74),(2,78),(2.75,76),(3.5,74)],[(0,76,2),(2,73,2)],[(0,81),(1,78),(1.75,76),(2.5,74)],[(0,76),(1.5,73),(2.5,69,1.5)],[(0,71),(.75,74),(1.5,78),(2.5,81)],[(0,76,2),(2.5,74,1.5)]]
    def soft(m,d):
        x=filt(ks(m,max(d,1.1),2600,.12),'low',2600);return x*np.minimum(1,tt(len(x)/SR+.001)[:len(x)]/.006)
    def f_(b,t,ch,L,pv):
        for q,g in([(0,1)] if L==1 else [(0,1),(1.75,.6),(2.5,.75)]):
            for j,m in enumerate(C[ch][1]):P('chord',t+q*B+j*.018,ep(m,2.2 if L==1 else 1.3,1),g,(j-1.5)*.25)
        P('bass',t,sbass(C[ch][0],1.3),1)
        if L>=3:
            P('bass',t+1.75*B,sbass(C[ch][0]+12,.3),.6);P('bass',t+2.5*B,sbass(C[ch][0],.8),.9)
            for q in(0,1.75,2.5):k_(t+q*B+(.04 if q==1.75 else 0))
            for q in(1,3):P('drum',t+q*B+.022,SNS,1)
            for i in range(8):P('perc',t+i*B/2+(.055 if i%2 else 0),hat(.03),[1,.55][i%2],.3)
        else:
            for i in range(4):P('perc',t+i*B,wood(1900 if i%2 else 1500),.7,.3)
        for i,m in enumerate((0,2,3,1,2,3,1,2)):
            if L>=3 or i%2==0:P('arp',t+i*B/2+(.055 if i%2 else 0),mar(C[ch][1][m]+12,.5),[1,.6][i%2],.4*(-1)**i)
        if L>=4:line('lead',t,M[b%8],soft,sw=.05)
    each(pr,f_)
# ---------------------------------------------------------------- 2 detective swing
def noir():
    pr=['D','Bm','Em','A','G','Em','A','D'];T3=2/3
    W={'D':[38,42,45,47],'Bm':[35,38,42,40],'Em':[40,43,47,43],'F#m':[42,45,49,45],'G':[43,47,50,47],'A':[45,49,47,45]}
    M=[[(0,66),(T3,71),(1+T3,69),(2,66,2)],[(T3,62),(1,64),(1+T3,66),(2+T3,59,1.5)],[(0,67),(T3,71),(1+T3,74),(2+T3,71)],[(0,73,1.5),(1+T3,69),(2+T3,66)],[(0,71),(T3,74),(1+T3,78),(2+T3,74)],[(T3,76),(1,74),(1+T3,71),(2+T3,67)],[(0,69),(1,73),(1+T3,76),(2+T3,73)],[(0,74,1.5),(2,73,2)]]
    def f_(b,t,ch,L,pv):
        w=W[ch]
        for i in(range(4) if L>=2 else(0,2)):P('bass',t+i*B,ks(w[i],.62,1100,.05)+.55*sbass(w[i],.62)[:int(.62*SR)],1)
        for q in(1,3):P('drum',t+q*B,SNS,1,.15)
        if L==1:
            for q in(T3,1+T3):
                for j,m in enumerate(C[ch][1][:3]):P('chord',t+q*B,ks(m,.3,3000,.01),1,(j-1)*.4)
        if L>=3:
            for q in(0,1,1+T3,2,3,3+T3):P('perc',t+q*B,RD,.9 if q in(1,3) else .55,-.3)
            for q in(T3,2+T3):
                for j,m in enumerate(C[ch][1]):P('chord',t+q*B,ep(m,.4,.8),1,(j-1.5)*.3)
        if L>=3:k_(t,.6)
        if L in(1,4,5):line('lead',t,M[b%8],lambda m,d:vib(m,max(d,1.4)),g=.8 if L==1 else 1)
        if L==5:
            for q in(0,2):P('chord',t+q*B,ks(C[ch][0]+24,.25,3500,.01),1)
    each(pr,f_)
# ---------------------------------------------------------------- 3 fingerpicked folk
def folk():
    pr=['D','A','Bm','G','D','A','G','G'];M=[[(0,78,1.5),(1.5,76,.5),(2,74,2)],[(0,73),(1,76),(2,69,2)],[(0,74,1.5),(1.5,73,.5),(2,71),(3,69)],[(0,71,2),(2,74),(3,76)],[(0,78,1.5),(1.5,81,.5),(2,78,2)],[(0,76),(1,73),(2,76,2)],[(0,74,.75),(.75,76,.75),(1.5,78,1),(2.5,83,1.5)],[(0,81,2),(2,78),(3,76)]]
    def f_(b,t,ch,L,pv):
        g=GT[ch];pt=[0,3,1,4,0,3,2,4] if L>1 else [0,2,3,4]
        for i in range(8 if L>1 else 4):
            P('chord',t+i*B*(.5 if L>1 else 1)+FXN.uniform(0,.008),ks(g[pt[i]],1.9,4200,.22),[1,.6,.8,.65][i%4],-.25+.12*pt[i])
            if L>=3 and i%2:P('chord',t+(i+.5)*B/2,ks(g[3+i//2%2],1,4200,.15),.4,.3)
        P('bass',t,sbass(C[ch][0],1.1),1);P('bass',t+2*B,sbass(C[ch][0]+(7 if ch!='A' else 12),1),.7)
        if L>=3:
            k_(t,.8);k_(t+2*B,.6)
            for i in range(8):P('perc',t+i*B/2,hat(.05),[.5,1][i%2],.3)
        if L>=4:
            for q in(1,3):P('drum',t+q*B,CP,1,.1)
            line('lead',t,M[b%8],flute)
        elif L==2 and b%2==0:line('lead',t,M[b%8][:2],lambda m,d:bell(m,1.6),g=.5)
        if L==5:padc(t,ch,1)
    each(pr,f_)
# ---------------------------------------------------------------- 4 harp & strings, no drums
def garden():
    pr=['G','D/F#','Em','D','G','A','Bm','G'];H={'G':[43,50,55,59,62,66,69,74],'D/F#':[42,50,57,62,66,69,74,78],'Em':[40,47,55,59,62,66,71,74],'D':[38,45,54,57,62,64,69,74],'A':[45,52,57,61,64,69,73,76],'Bm':[35,47,54,57,62,66,69,73]}
    M=[[(0,78,3),(3,76,1)],[(0,74,2),(2,69,2)],[(0,71,1),(1,74,1),(2,79,2)],[(0,78,4)],[(0,83,2.5),(2.5,81,1.5)],[(0,76,2),(2,73,2)],[(0,74,1),(1,78,1),(2,81,2)],[(0,79,2),(2,78,2)]]
    def f_(b,t,ch,L,pv):
        h=H[ch];sq=[0,2,3,4,5,6,7,6,5,4,3,2]
        for i in range(12):
            if L<3 and i%3==1:continue
            P('chord',t+i*BAR/12,ks(h[sq[i]],2.4,5200,.35),.95-.03*i if i%6 else 1,-.4+.1*sq[i])
        P('pad',t,strings([m for m in C[ch][1]],BAR+1.1,1.1),.55+.12*L);P('bass',t,strings([C[ch][0]],BAR+.6,.5),1)
        if L>=4:line('lead',t,M[b%8],flute)
        elif b%2==0:P('arp',t+2*B,bell(M[b%8][0][1]+12,2.4),1,.4)
        if L==5:
            for i in range(15):P('arp',t-.75+i*.05,ks([62,64,66,69,71,74,76,78,81,83,86,88,90,93,95][i],1.8,6000,.3),.5,-.6+i*.08)
    each(pr,f_)
# ---------------------------------------------------------------- 5-1 ukulele & claps
def uke():
    pr=['D','G','A','D','D','G'];U={'D':[69,62,66,69],'G':[67,62,67,71],'A':[69,61,64,69]}
    M=[[(0,78),(.5,78),(1,81),(2,78),(3,76)],[(0,74),(1,71),(2,74),(3,76)],[(0,76),(.5,76),(1,73),(2,76),(3,81)],[(0,78,2),(2,74,2)],[(0,81),(.5,83),(1,86),(2,83),(3,81)],[(0,79),(1,78),(2,76),(3,74)]]
    def f_(b,t,ch,L,pv):
        for q,g,u in((0,1,0),(1,.8,0),(1.5,.6,1),(2.5,.6,1),(3,.85,0),(3.5,.6,1)):
            for j,m in enumerate(U[ch][::-1] if u else U[ch]):P('chord',t+q*B+j*.011,ks(m,.55,6500,.02),g,(j-1.5)*.15)
        P('bass',t,ks(C[ch][0]+(12 if C[ch][0]<36 else 0),.5,900,.05)+0,1);P('bass',t+2*B,ks(C[ch][0]+7,.5,900,.05),.8)
        if L>=3:
            k_(t);k_(t+2*B)
            for q in(1,3)+((3.5,) if L==5 else ()):P('drum',t+q*B,CP,1)
            for i in range(8):P('perc',t+i*B/2,hat(.04),[.5,1][i%2],-.3)
        if L>=4 or L==1:line('lead',t,M[b%6],lambda m,d:bell(m+(12 if m<76 else 0),1.2))
    each(pr,f_)
# ---------------------------------------------------------------- 5-2 chiptune
def chip():
    pr=['D','A','Bm','G'];TRI={'Bm':[59,62,66,71],'G':[55,59,62,67],'D':[57,62,66,69],'A':[57,61,64,69]}
    M=[[(0, 78), (0.5, 81), (1, 86), (1.75, 81), (2.5, 78), (3.5, 81)], [(0, 76), (0.75, 73), (1.5, 76), (2.5, 81, 1.5)], [(0, 71), (0.5, 74), (1, 78), (1.75, 76), (2.5, 74), (3, 76), (3.5, 78)], [(0, 79), (0.75, 78), (1.5, 74), (2.5, 71), (3.25, 74)]]
    def f_(b,t,ch,L,pv):
        for i in range(16):P('arp',t+i*B/4,tri(TRI[ch][i%4]+(12 if i%8>3 else 0),.13,.5),[1,.6,.75,.6][i%4],.5*(-1)**i)
        for i in range(8):P('bass',t+i*B/2,tri(C[ch][0]+(12 if i%2 else 0),.24,.5)+0,.9)
        if L>=3:
            for q in(0,2):k_(t+q*B,.9)
            for i in range(8):P('perc',t+i*B/2,hat(.03 if i%2==0 else .09),[.4,1][i%2],.2)
            for q in(1,3):P('drum',t+q*B,filt(nz(.14),'high',1400)*np.exp(-tt(.14)*32),1)
        if L>=4 or L==1:line('lead',t,M[b%4],lambda m,d:tri(m,max(.3,d*.9),.25))
    each(pr,f_)
# ---------------------------------------------------------------- 5-3 bossa nova
def bossa():
    pr=['G','F#m','Em','A7','D','A7'];M=[[(.5,78),(1.5,81),(2.25,78),(3,74)],[(0,76,1.5),(1.75,73),(2.5,69,1.5)],[(.5,71),(1.25,74),(2,79),(2.75,78),(3.5,76)],[(0,73),(.75,76),(1.5,81,2)],[(0,78),(.75,76),(1.5,74,2)],[(0,76),(2,73,2)]]
    def f_(b,t,ch,L,pv):
        for q in(0,.75,1.5,2.5,3.25):
            for j,m in enumerate(C[ch][1]):P('chord',t+q*B+j*.006,ks(m,.5,2100,.06),.9 if q else 1,(j-1.5)*.2)
        for q,o in((0,0),(1.5,7),(2,7),(3.5,0)):P('bass',t+q*B,sbass(C[ch][0]+(o if C[ch][0]<40 else -5 if o else 0),.5),1 if q in(0,2) else .6)
        for q in((0,.75,1.5,2.5,3.25) if b%2==0 else(.5,1,2,2.75,3.5)):P('drum',t+q*B,RM,1,.3)
        for i in range(16):P('perc',t+i*B/4,hat(.03),[1,.4,.6,.5][i%4],-.35)
        if L>=3:k_(t,.55);k_(t+1.5*B,.35);k_(t+2*B,.55)
        if L>=4 or L==1:line('lead',t,M[b%6],lambda m,d:vib(m,max(d,1)))
        if L==5:padc(t,ch,1)
    each(pr,f_)
# ---------------------------------------------------------------- 6 bright electronic pop
def pop4():
    pr=['D', 'A', 'Em', 'G', 'Bm', 'A', 'Em', 'G'];M=[[(0, 78), (0.75, 76), (1.5, 74), (2.5, 69), (3.25, 74)], [(0, 76, 1.5), (1.5, 73), (2.5, 69, 1.5)], [(0, 71), (0.75, 74), (1.5, 76), (2.5, 79), (3.25, 78)], [(0, 74), (0.75, 71), (1.5, 74, 2)], [(0, 74), (0.75, 78), (1.5, 81), (2.5, 85), (3.25, 83)], [(0, 81, 2), (2, 76, 2)], [(0, 76), (0.75, 79), (1.5, 83), (2.5, 79)], [(0, 78), (0.75, 74), (1.5, 71), (2.5, 74)]]
    def f_(b,t,ch,L,pv):
        v=C[ch][1]
        padc(t,ch,1 if L<3 else .6)
        for q in((.75,1.5,2.75,3.5) if L>=3 else(0,1.5)):
            for j,m in enumerate(v):P('chord',t+q*B,ep(m+(12 if m<60 else 0),.42,1.2),1,(j-1.5)*.3)
        for i in range(16):
            if L>=4 or i%2==0:P('arp',t+i*B/4,mar(v[(i*3)%4]+12,.45),[1,.5,.7,.5][i%4],.6*np.sin(i*2.1))
        if L>=3:
            for q in range(4):
                if q%2==0:k_(t+q*B,.8)
                P('bass',t+(q+.5)*B,sbass(C[ch][0],.26),1);P('perc',t+(q+.5)*B,hat(.09),1,.2)
            for q in(1,3):P('drum',t+q*B,CP,1)
            for i in range(16):P('perc',t+i*B/4,hat(.025),.35,-.3)
        else:P('bass',t,sbass(C[ch][0],2),.9)
        if L>=4:line('lead',t,M[b%8],lambda m,d:bell(m,1.3))
        if L==1 or(L>=3 and pv==1):
            for i in range(8):P('arp',t+i*B/2,mar(v[i%4]+24,.4),.4,.5)
    each(pr,f_)
# ---------------------------------------------------------------- 7 zheng & bamboo flute, pentatonic
def east():
    pr=['D', 'A', 'Bm', 'G', 'D', 'G', 'Em', 'A'];V={'Bm':[35,54,59,66,71],'G':[43,57,59,62,69],'D':[38,57,62,64,69],'A':[45,57,59,64,69],'Em':[40,59,62,64,71]};PT=[57,59,62,64,66,69,71,74,76,78,81,83,86]
    M=[[(0, 66, 1), (1, 69, 1), (2, 71, 1), (3, 74, 1)], [(0, 76, 3), (3, 74, 1)], [(0, 71, 1.5), (1.5, 74, 0.5), (2, 76, 2)], [(0, 74, 0.75), (0.75, 71, 0.75), (1.5, 69, 2.5)], [(0, 69, 1.5), (1.5, 71, 0.5), (2, 74, 2)], [(0, 78, 1.5), (1.5, 76, 0.5), (2, 74, 1), (3, 71, 1)], [(0, 76, 1), (1, 78, 0.5), (1.5, 76, 0.5), (2, 71, 2)], [(0, 69, 3), (3, 71, 1)]]
    def zh(m,d=1.6):
        x=ks(m,d,7500,.12);t=np.arange(len(x));w=t+ (.0035*SR/ (2*np.pi*5.5))*np.sin(2*np.pi*5.5*t/SR)*np.minimum(1,t/(.5*SR));return np.interp(w,t,x)
    def f_(b,t,ch,L,pv):
        v=V[ch];sq=[0,1,2,3,4,3,2,1] if L>1 else [0,2,3,4]
        for i in range(len(sq)):P('chord',t+i*BAR/len(sq),zh(v[sq[i]]),1 if i%4==0 else .65,-.3+.15*sq[i])
        P('pad',t,strings([v[1],v[2],v[3]],BAR+.6),1);P('bass',t,sbass(v[0],1.6),1)
        if L>=3:
            for q,g in((0,1),(1.5,.5),(2.5,.7)):P('drum',t+q*B,TM,g)
            for q in(1,1.75,3):P('perc',t+q*B,wood(1150 if q!=1.75 else 900),1,.4)
            for i in range(8):P('perc',t+i*B/2,hat(.04),.6,-.3)
        if L>=3 and pv in(1,0) or b%8==0:
            for i,m in enumerate(PT):P('arp',t-.55+i*.045,zh(m,.9),.3+.05*i,-.6+i*.09)
        if L in(3,) or L==1:line('lead',t,M[b%8],lambda m,d:zh(m+12,1.4),g=.8)
        if L>=4:line('lead',t,M[b%8],flute);line('arp',t,M[b%8],lambda m,d:zh(m-12,1.2),g=.5)
    each(pr,f_)
# ---------------------------------------------------------------- 8 music-box waltz (six beats per bar unit)
def waltz():
    U=BAR/6;pr=['D','Bm','G','A7','D','F#m','G','A7'];M=[[(0,78,2),(2,81,1),(3,74,3)],[(0,76,2),(2,74,1),(3,71,3)],[(0,74),(1,76),(2,78),(3,83,2),(5,81)],[(0,76,3),(3,73,2),(5,76)],[(0,78,2),(2,81,1),(3,86,3)],[(0,85,2),(2,81,1),(3,78,3)],[(0,83),(1,81),(2,78),(3,76,2),(5,74)],[(0,76,3),(3,69,3)]]
    a,z=SC.get('sleigh',[99,99])
    def f_(b,t,ch,L,pv):
        r,v=C[ch];sl=a<=b<z
        line('lead',t,M[b%8],lambda m,d:bell(m+12,1.9),u=U,g=.75 if L==1 else 1)
        for q in(0,3):P('bass',t+q*U,(ks(r+(7 if q and r<40 else 0),.7,900,.06) if L>=2 else sbass(r,1)),1 if q==0 else .7)
        if L>=2:
            for q in(1,2,4,5):
                for j,m in enumerate(v[1:]):P('chord',t+q*U+j*.006,ks(m,.32,2600,.02) if L<4 else piano(m,.6),.9,(j-1)*.35)
        else:
            for q,m in((1,v[1]),(2,v[2]),(4,v[2]),(5,v[3])):P('chord',t+q*U,piano(m,1.4),.7)
        P('pad',t,strings(v[:3],BAR+.7,.9),.4 if L<3 else .9)
        if L>=4:line('arp',t,[(q,m-12,d[0] if d else 1) for q,m,*d in M[b%8]],flute,u=U);k_(t,.5)
        if sl or L==5:
            for q in range(6):P('perc',t+q*U,SL,1 if q%3==0 else .6,.25)
        elif L>=3:
            for q in(1,2,4,5):P('perc',t+q*U,hat(.04),.8,.3)
    each(pr,f_)
# ---------------------------------------------------------------- 9 salon: piano, strings and flute, light and elegant (nothing plucked)
def salon():   # 127 bpm: skipping melody, low note on the beat, light chord off the beat
    pr=['D','A','Bm','F#m','G','D/F#','Em','A7']
    M=[[(0,78,.5),(.5,81,.5),(1,86),(2,85,.5),(2.5,83,.5),(3,81)],[(0,76,.5),(.5,81,.5),(1,85),(2,83,.5),(2.5,81,.5),(3,76)],[(0,78,.5),(.5,83,.5),(1,86),(2,85,.5),(2.5,86,.5),(3,83)],[(0,81,1.5),(1.5,78,.5),(2,73),(3,78)],
       [(0,79,.5),(.5,83,.5),(1,86),(2,88,.5),(2.5,86,.5),(3,83)],[(0,81,.5),(.5,78,.5),(1,74),(2,78,.5),(2.5,81,.5),(3,86)],[(0,83,.5),(.5,79,.5),(1,76),(2,79,.5),(2.5,83,.5),(3,88)],[(0,85,1.5),(1.5,83,.5),(2,81),(3,79,.5),(3.5,76,.5)]]
    def f_(b,t,ch,L,pv):
        r,v=C[ch];r+=12 if r<38 else 0
        P('bass',t,sbass(r,.7),1);P('bass',t+2*B,sbass(r+(7 if r<43 else -5),.6),.75)
        for q,g in(((.5,.7),(1,1),(2.5,.7),(3,.95)) if L>1 else ((1,1),(3,.8))):
            for k,m in enumerate(v[1:4]):P('chord',t+q*B+k*.004,piano(m,.42,.6),g*.7,(k-1)*.3)
        P('pad',t,strings(v[:3],BAR+.6,.5),.4 if L<3 else .8)
        if L>=2 or b%2==0:line('lead',t,M[b%8],lambda m,d:piano(m,max(.75,d+.35),.9),p=-.1)
        if L>=4:line('arp',t,[(0,M[b%8][0][1]-12,2),(2,v[2],2)],flute,p=.3)
        if L>=3:
            for q in(.5,1.5,2.5,3.5):P('perc',t+q*B,hat(.03),.7,.3)
    each(pr,f_)
# ---------------------------------------------------------------- 10 drift: soft electric piano, flute and light brushes (nothing plucked)
def drift():
    pr=['G','A','F#m','Bm'];M=[[(1,78,.5),(1.5,81,.5),(2,83,1.5)],[(0,81,.5),(.5,78,.5),(1,76,1),(2.5,73,.5),(3,76)],[(0,78),(1,81,.5),(1.5,85,.5),(2,83,1.5),(3.5,81,.5)],[(0,78,.5),(.5,81,.5),(1,86,1.5),(2.5,85,.5),(3,81)]]
    def f_(b,t,ch,L,pv):
        for q,g in(((0,1),(1.5,.6),(2.5,.8)) if L<4 else ((0,1),(.75,.5),(1.5,.7),(2.5,.8),(3.25,.5))):
            for j,m in enumerate(C[ch][1]):P('chord',t+q*B+j*.012,ep(m,1.5,.7),g,(j-1.5)*.25)
        P('bass',t,sbass(C[ch][0],1.2),1);P('bass',t+2.5*B,sbass(C[ch][0]+12,.6),.6);P('pad',t,strings(C[ch][1][:3],BAR+.6),.8)
        for q in((0,2) if L<4 else (0,1.5,2)):k_(t+q*B,.8)
        for q in(1,3):P('drum',t+q*B,SNS,.8,.1)
        for i in range(8):P('perc',t+i*B/2,hat(.035),[.5,1][i%2],.3)
        if L>=3:line('lead',t,M[b%4],flute)
        else:line('lead',t,M[b%4],lambda m,d:bell(m,1.5),g=.7)
    each(pr,f_)
SONGS={'drift':(drift,{'chord':-20,'drum':-35}),'salon':(salon,{'lead':-20,'chord':-25,'arp':-29,'bass':-28,'pad':-29,'perc':-44}),'lofi':(lofi,{'arp':-24,'drum':-34}),'noir':(noir,{'perc':-37,'bass':-24,'chord':-24}),'folk':(folk,{'chord':-19}),'garden':(garden,{'chord':-18,'pad':-28,'bass':-31}),'uke':(uke,{'chord':-20,'drum':-31}),'chip':(chip,{'arp':-26,'lead':-22}),'bossa':(bossa,{'chord':-20,'drum':-34,'perc':-38}),'pop4':(pop4,{'arp':-24}),'east':(east,{'chord':-20,'arp':-27,'drum':-29}),'waltz':(waltz,{'kick':-36,'bass':-28,'perc':-35})}
LEVEL={'lead':-21,'chord':-21,'arp':-25,'bass':-26,'kick':-30,'drum':-32,'perc':-36,'pad':-31};LEVEL_R={'lead':.8,'chord':.4,'arp':.7,'pad':.5,'drum':.18,'perc':.1}
fn,ov=SONGS[SC['song']];fn()
END={'drift':lambda m:ep(m,4.5,1.0),'salon':lambda m:piano(m,4.5,.7)*.22,'lofi':lambda m:ep(m,4.5,1),'noir':lambda m:vib(m,4.5),'folk':lambda m:ks(m,4.5,4200,.4),'garden':lambda m:ks(m,4.8,5200,.5),'uke':lambda m:ks(m+12 if m<60 else m,2.5,6500,.15),'chip':lambda m:bell(m,2.6),'bossa':lambda m:ks(m,4,2100,.3),'pop4':lambda m:ep(m,4.5,1.2),'east':lambda m:ks(m,4.8,7500,.4),'waltz':lambda m:bell(m+12,4)}[SC['song']]
tf=SC['final']
for s in STEM.values(): # everything lands together: earlier notes let go at the last chord
    i=int(tf*SR);w=int(.25*SR);s[i:i+w]*=np.linspace(1,0,w)[:,None];s[i+w:]=0
CHD=[50,57,62,66,69,74] if SC['song']!='east' else [50,57,62,64,69,74,76,81]
sp_={'salon':.1,'chip':.07,'garden':.09,'east':.08,'waltz':.1}.get(SC['song'],.03)
for j,m in enumerate(CHD):P('chord',tf+j*sp_,END(m),.9,(j-3)*.15)
P('bass',tf,sbass(38,3.2),.35 if SC['song']=='salon' else 1);P('pad',tf,strings([57,62,66] if SC['song']!='east' else [57,62,69],4.4),.9)
def rmsw(x,w):
    c=np.cumsum(np.pad((x**2).mean(1),(w,0)));return np.sqrt(np.maximum(c[w:]-c[:-w],0)/w)
def lvl(x): # loud-passage level of a stem
    y=rmsw(x,9600)[::2400];y=y[y>1e-6];return np.percentile(y,85) if len(y) else 1
SM=np.zeros((N,2));SW=np.zeros((N,2));dk=np.ones(N)
for k in kicks:
    i=int(k*SR);d=tt(.3);d=d[:max(0,N-i)];dk[i:i+len(d)]=np.minimum(dk[i:i+len(d)],1-.35*np.exp(-d*11))
for n_,x in STEM.items():
    x=x*(10**(ov.get(n_,LEVEL[n_])/20)/lvl(x))
    if n_ in('bass','pad'):x*=dk[:,None]
    if n_=='pad':x=np.stack([filt(x[:,c],'low',3200) for c in(0,1)],1)
    SM+=x;SW+=x*LEVEL_R.get(n_,0)
