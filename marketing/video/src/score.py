"""Generic score for the shorter films. usage: score.py film.json out.wav
film.json = {sfx:[...], score:{dur, bars:[style per 2.4s bar], final, tr, quiet:[[a,b,gain]], rise:[t]}}"""
import json,sys,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
J=json.load(open(sys.argv[1]));SC=J['score'];TR={'drift':3,'salon':2,'lofi':-3,'noir':1,'folk':-2,'garden':3,'uke':5,'chip':0,'bossa':-1,'pop4':2,'east':-2,'waltz':0}.get(SC.get('song'),0);SR=48000;DUR=SC['dur'];N=int(SR*(DUR+3));BAR=SC.get('bar',2.4);B=BAR/4;rng=np.random.default_rng(11)
def tt(d):return np.arange(int(d*SR))/SR
def filt(x,k,f,o=2):return sosfilt(butter(o,np.array(f)/(SR/2),k,output='sos'),x)
def nz(d):return rng.standard_normal(int(d*SR))
def bus():return np.zeros((N,2))
def put(b,t,x,g=1,p=0):
    i=int(t*SR)
    if i<0 or i>=N:return
    x=x[:N-i];a=(p+1)*np.pi/4
    b[i:i+len(x),0]+=x*g*np.cos(a)*1.3;b[i:i+len(x),1]+=x*g*np.sin(a)*1.3
f=lambda m:440*2**((m-69+TR)/12)
def env(t,a,d):return np.minimum(1,t/a)*np.exp(-t/d)
def fade(x,s=.01):
    n=int(s*SR);x=x.copy();x[-n:]*=np.linspace(1,0,n);return x
def piano(m,d=2.6,v=1):
    t=tt(d);h=f(m);o=np.zeros_like(t)
    for k,a in enumerate([1,.42,.2,.1,.05,.025],1):
        o+=a*v**(k*.35)*np.sin(2*np.pi*h*k*(1+.00035*k*k)*t+k)*np.exp(-t*(1.1+.55*k)*(h/260)**.35)
    o+=.05*filt(nz(d),'low',900)*np.exp(-t*60)
    return fade(o*np.minimum(1,t/.004),.2)
def mar(m,d=.9):
    t=tt(d);h=f(m);return fade(np.sin(2*np.pi*h*t)*np.exp(-t*7)+.35*np.sin(2*np.pi*h*3.98*t)*np.exp(-t*26)+.08*np.sin(2*np.pi*h*9.2*t)*np.exp(-t*60),.1)*np.minimum(1,tt(d)/.0015)
def bell(m,d=2.2):
    t=tt(d);h=f(m);return fade(sum(a*np.sin(2*np.pi*h*r*t)*np.exp(-t*k) for r,a,k in[(1,1,2.4),(2.01,.45,3.6),(3.02,.2,6),(5.4,.12,11)]),.3)*np.minimum(1,t/.002)
def pad(ms,d):
    t=tt(d);o=np.zeros((len(t),2))
    for m in ms:
        for c,det in((0,-.06),(1,.06),(0,.02),(1,-.03)):
            w=f(m+det);ph=rng.random()*6;o[:,c]+=sum(np.sin(2*np.pi*w*k*t+ph*k)/k**1.7 for k in range(1,7))
    e=np.minimum(1,t/.5)*np.minimum(1,(d-t)/.6).clip(0);return o*e[:,None]*(.85+.15*np.sin(2*np.pi*.22*t))[:,None]
def bass(m,d):
    t=tt(d);h=f(m);return fade((np.sin(2*np.pi*h*t)+.32*np.sin(4*np.pi*h*t)+.1*np.sin(6*np.pi*h*t))*np.minimum(1,t/.008)*np.exp(-t*1.1),.05)
def kick():
    t=tt(.38);return fade(np.sin(2*np.pi*(46*t+ (110/38)*(1-np.exp(-38*t))))*np.exp(-t*10)+.12*filt(nz(.38),'high',2500)*np.exp(-t*240),.05)
def snap():
    t=tt(.22);x=filt(nz(.22),'band',[1100,5200]);return fade(x*(np.exp(-t*38)+.7*np.exp(-abs(t-.011)*420)),.03)*.6
def shk(l=.05):
    t=tt(l*2.4);return fade(filt(nz(l*2.4),'high',7200)*np.minimum(1,t/.008)*np.exp(-t/l*1.6),.01)*.3
K,SN=kick(),snap()
CH=[(38,[57,61,64,66]),(35,[57,61,62,66]),(43,[59,62,66,69]),(45,[57,59,62,64])] # Dmaj9 Bm9 Gmaj9 A7sus
ARP=[[62,69,74,78,76,74,69,66],[62,66,73,74,78,74,73,66],[62,67,71,74,78,74,71,69],[64,69,71,74,76,74,71,69]]
mus,drm,wet,bs,pd=bus(),bus(),bus(),bus(),bus()
kicks=[]
def beat(t,lvl,half=False):
    pat=[0,1.5,2] if not half else [0,2.5]
    for q in pat: put(drm,t+q*B,K,.62*lvl);kicks.append(t+q*B)
    for q in([1,3] if not half else [2]):
        put(drm,t+q*B,SN,.40*lvl,.08);put(wet,t+q*B,SN,.10*lvl)
    for i in range(16):
        a=[1,.35,.62,.4][i%4];put(drm,t+i*B/4+(.018 if i%2 else 0),shk(.035+.03*(i%4==2)),.42*a*lvl,.35 if i%2 else -.25)
def comp(t,c,v,rh):
    for q,g in rh:
        for j,m in enumerate(CH[c][1]):
            x=piano(m,2.0);put(mus,t+q*B+j*.012,x,.10*v*g,(j-1.5)*.25);put(wet,t+q*B,x,.045*v*g)
def arp(t,c,v,st=0,n=16,oc=0):
    for i in range(st,n):
        m=ARP[c][i%8]+oc;x=mar(m);g=[1,.55,.75,.6][i%4]
        put(mus,t+i*B/4,x,.13*v*g,.5*np.sin(i*1.7));put(wet,t+i*B/4,x,.07*v*g)
def mel(t,ns,v=1,ins=bell):
    for q,m in ns:
        x=ins(m);put(mus,t+q*B,x,.115*v,.12);put(wet,t+q*B,x,.10*v)
def pads(t,c,d,v): 
    x=pad([m for m in CH[c][1]],d);i=int(t*SR);x=x[:N-i];pd[i:i+len(x)]+=x*.022*v
def bas(t,c,rh,v=1):
    for q,l,o in rh: put(bs,t+q*B,bass(CH[c][0]+o,l*B),.30*v)
HOOK=[[(0,78),(1.5,76),(2,74),(3,69)],[(0,73),(.5,74),(1.5,78),(2.5,76)],[(0,74),(1.5,71),(2,74),(3,78)],[(0,76),(1.5,74),(2.5,71),(3.25,73)]]
R1=[(0,1),(1.5,.7),(2.5,.8)];BR=[(0,1.4,0),(1.5,.5,12),(2,1.2,0),(3.5,.5,7)];DR=[(i*.5,.45,12 if i%4==3 else 0) for i in range(8)]
SONG=SC.get('song')
if SONG: exec(open(__file__.replace('score.py','songs.py')).read())
else:
    MB=[(0,62),(.5,69),(1,74),(1.5,69),(2,78),(2.5,74),(3,69),(3.5,66)]
    for b,sty in enumerate(SC['bars']):
        t=b*BAR;c=b%4;oc=0
        if sty=='sil': continue
        if sty=='sparse':
            pads(t,c,2.7,.8);mel(t,[HOOK[c][0],HOOK[c][2]],.9,lambda m:piano(m-12,3.2)*1.5);put(bs,t,bass(CH[c][0],1.8),.18)
        elif sty=='box': # music box, no drums
            pads(t,c,2.7,.55)
            for i_,m in enumerate(ARP[c]): x=bell(m+12,1.6);put(mus,t+i_*B/2,x,.055*(1 if i_%2==0 else .7),.4*np.sin(i_*2));put(wet,t+i_*B/2,x,.06)
        elif sty=='night':
            pads(t,c,2.7,1);put(bs,t,bass(CH[c][0],2),.26);comp(t,c,.7,[(0,1),(2.5,.5)])
            for i_ in range(4): put(drm,t+i_*B,shk(.03),.3,.3)
        elif sty=='break': pads(t,c,2.7,1.5);put(bs,t,bass(CH[c][0],2.2),.32);mel(t,HOOK[c],.8)
        elif sty=='half': beat(t,.75,True);bas(t,c,[(0,2.3,0),(2.5,1.3,7)],.9);pads(t,c,2.6,1.1);comp(t,c,1,[(0,1),(3,.5)]);arp(t,c,.45)
        elif sty=='groove': beat(t,.9);bas(t,c,BR);pads(t,c,2.6,.95);comp(t,c,.9,R1);arp(t,c,.6)
        elif sty=='hook': beat(t,1);bas(t,c,BR);pads(t,c,2.6,1);comp(t,c,1,R1);mel(t,HOOK[c],1);arp(t,c,.5)
        elif sty=='full': beat(t,1.1);bas(t,c,DR,.95);pads(t,c,2.6,1.3);arp(t,c,1);comp(t,c,1.2,R1);mel(t,HOOK[c],1)
        elif sty=='arp': pads(t,c,2.7,1);bas(t,c,[(0,3.6,0)],.7);arp(t,c,.9)
        elif sty=='arpk': pads(t,c,2.7,1.1);bas(t,c,BR,.8);arp(t,c,1);beat(t,.55,True)
def riser(t,d,g):
    x=nz(d);u=np.linspace(0,1,len(x));o=np.zeros_like(x)
    for lo,hi,c in((300,900,.15),(900,2500,.45),(2500,7000,.8)): o+=filt(x,'band',[lo,hi])*np.exp(-((u-c)/.28)**2)
    put(wet,t-d,o*u**2,g*.4);put(mus,t-d,o*u**2,g*.5)
for t in SC.get('rise',[]) if not SONG else []: riser(t,1.0,.14)
if not SONG:
    tf=SC.get('final')
    if tf is not None:
        for j,m in enumerate([38,50,57,62,66,69,74,78]):
            x=piano(m,5);put(mus,tf+j*.03,x,.15,(j-4)*.12);put(wet,tf+j*.03,x,.14)
        x=pad([50,57,62,66,69],4.6);i=int(tf*SR);x=x[:N-i];pd[i:i+len(x)]+=x*.03;put(bs,tf,bass(38,3.5),.36);mel(tf,[(1.7,81),(2.6,86)],.5)
# ---- sound effects ----
def sweep(d,f0,f1,shape):
    x=nz(d);u=np.linspace(0,1,len(x));o=np.zeros_like(x);n=7;c=np.geomspace(f0,f1,n)
    for k in range(n): o+=filt(x,'band',[c[k]*.72,min(c[k]*1.4,20000)])*np.exp(-((u-(k+.5)/n)/.13)**2)
    return fade(o*shape(u),.02)
arch=lambda u:np.sin(np.pi*u)**1.5
def key(s):
    d=.075;t=tt(d);r=np.random.default_rng(s);p=r.uniform(.9,1.12);a=filt(nz(d),'band',[1900*p,6800*p])*np.exp(-t*210);b=np.sin(2*np.pi*330*p*t)*np.exp(-t*95)*.35+filt(nz(d),'band',[600,1500])*np.exp(-t*120)*.6
    up=np.zeros_like(t);k=int(.042*SR);up[k:]=(filt(nz(d),'band',[2600,7500])*np.exp(-t*300))[:len(t)-k]*.28;return fade(a+b+up,.008)*.5
def sp():
    d=.1;t=tt(d);return fade(np.sin(2*np.pi*190*t)*np.exp(-t*60)*.6+filt(nz(d),'band',[500,2600])*np.exp(-t*110)*.8,.01)*.5
def pop():
    t=tt(.16);return fade(np.sin(2*np.pi*(380*t+2600*t*t))*np.exp(-t*30),.02)*.7
def page():
    d=.85;t=tt(d);u=t/d;x=sweep(d,900,5200,arch);fl=1+.55*np.sin(2*np.pi*(17*t+14*t*t));y=x*fl;k=int(.68*SR);th=filt(nz(.14),'low',700)*np.exp(-tt(.14)*42)*1.2;y[k:k+len(th)]+=th[:len(y)-k];return y*.9
def scr(d,lo,hi,rate):
    t=tt(d);m=.35+.65*np.abs(np.sin(np.pi*rate*t+.8*np.sin(5*t)));return fade(filt(nz(d),'band',[lo,hi])*m*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05),.02)
def boom():
    t=tt(1.7);return fade(np.sin(2*np.pi*(38*t+4*(1-np.exp(-14*t))))*np.exp(-t*2.6)+.15*filt(nz(1.7),'low',400)*np.exp(-t*9),.2)*.8
def land():
    t=tt(.4);return fade(np.sin(2*np.pi*(62*t+3*(1-np.exp(-30*t))))*np.exp(-t*12)+.4*filt(nz(.4),'low',1200)*np.exp(-t*45),.05)
def tapf():
    t=tt(.09);return fade(np.sin(2*np.pi*(900-3000*t)*t)*np.exp(-t*70)*.7+filt(nz(.09),'band',[1500,6000])*np.exp(-t*260)*.6,.01)
def chime(k=0): return bell([86,90,93][k%3],1.2)*.42+bell([90,93,98][k%3],1.2)*.18
fxB=bus();ci=pi_=0;PL=[62,66,69,71,74,76,78,81,83,86,88,90]
G={'key':.30,'space':.34,'tap':.5,'pop':.34,'page':.19,'whoosh':.2,'whooshup':.2,'whooshdown':.2,'boom':.55,'land':.6,'brush':.13,'swish':.20,'marker':.10,'pencil':.085,'tick':.13,'chime':.36,'pluck':.36,'pluckhi':.46,'card':.26,'cardflip':.34,'hit':.40,'send':.26,'final':.4}
for n,(t,k,g,p) in enumerate(J['sfx']):
    if k=='key':x=key(n)
    elif k=='space':x=sp()
    elif k=='tap':x=tapf()
    elif k=='pop':x=pop()
    elif k=='page':x=page()
    elif k=='whoosh':x=sweep(.62,350,3600,arch)
    elif k=='whooshup':x=sweep(.75,250,6000,lambda u:np.sin(np.pi*u**1.4)**1.5)
    elif k=='whooshdown':x=sweep(.7,5000,260,arch)
    elif k=='boom':x=boom()
    elif k=='land':x=land()
    elif k=='brush':x=scr(.42,1400,6500,9)
    elif k=='marker':x=scr(.55,900,4200,5)
    elif k=='pencil':x=scr(.65,2200,9000,13)
    elif k=='swish':x=sweep(.3,900,6500,arch)
    elif k=='card':x=sweep(.16,1800,7000,arch)*1.3
    elif k=='cardflip':x=sweep(.34,1200,6000,arch)*1.2
    elif k=='tick':x=mar(93,.25)
    elif k=='chime':x=chime(ci);ci+=1
    elif k in('pluck','pluckhi'):x=mar(PL[pi_%12] if k=='pluck' else [81,86,90][pi_%3],1.1);pi_+=1
    elif k=='hit':x=np.pad(land(),(0,int(.1*SR)))+np.pad(sweep(.25,3000,9000,lambda u:(1-u)**3),(0,int(.25*SR)))[:int(.5*SR)]*.4
    elif k=='send':x=sweep(.35,700,4000,arch)*.7+np.pad(pop(),(0,int(.35*SR)-int(.16*SR)))[:int(.35*SR)]
    elif k=='final':x=bell(86,3)*.5+bell(90,3)*.3+bell(93,3)*.25
    put(fxB,t,x,G[k]*g,p)
    if k in('chime','pluck','pluckhi','pop','final','tick','land','boom'):put(wet,t,x,G[k]*g*.35,p)
# ---- mix ----
duck=np.ones(N)
for k in kicks:
    i=int(k*SR);d=tt(.32);duck[i:i+len(d)]=np.minimum(duck[i:i+len(d)],1-.45*np.exp(-d*11))
for b in(pd,bs):b*=duck[:,None]
for c in(0,1):pd[:,c]=filt(pd[:,c],'low',2400)
L=2.4;t=tt(L);ir=np.stack([filt(nz(L),'band',[220,6500])*np.exp(-t*2.9) for _ in(0,1)],1);ir[:int(.012*SR)]=0;ir/=np.sqrt((ir**2).sum(0))
rev=np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)
music=mus*1.2+bs*.74+pd*1.0+drm*.8+rev*.75
if SONG:
    swr=np.stack([fftconvolve(SW[:,c],ir[:,c])[:N] for c in(0,1)],1)
    tune=SM+swr*.55;tune=.3*tune+.7*np.stack([filt(tune[:,c],'low',5200) for c in(0,1)],1);tune*=.14/np.percentile(rmsw(tune,19200)[::4800],80);music=music+tune
# music steps back a little while typing carries the picture
g=np.ones(N)
for a,b_,v in SC.get('quiet',[]):
    i,j=int(a*SR),int(b_*SR);g[i:j]=v
w=int(.12*SR);g=np.convolve(np.pad(g,(w,w),'edge'),np.ones(w)/w,'same')[w:-w]
mix=music*g[:,None]*.78+fxB*1.05
mix=np.stack([filt(mix[:,c],'high',28) for c in(0,1)],1)
n=int(DUR*SR);mix=mix[:n];mix[-int(.9*SR):]*=np.linspace(1,0,int(.9*SR))[:,None]**1.5
mix/=np.percentile(np.abs(mix),99.9)/.72;mix=np.tanh(mix*1.05);mix*=.93/np.abs(mix).max()
wavfile.write(sys.argv[2],SR,(mix*32767).astype('int16'))
