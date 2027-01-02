# 塗鴉短片的配樂和音效，全部用算的，沒有撥弦、沒有取樣：python3 score_doodle.py out.wav
import numpy as np,sys,wave
R=48000;D=13.4;rng=np.random.default_rng(7);L=np.zeros((int(R*(D+2)),2))
f=lambda m:440*2**((m-69)/12)
def put(t,x,g=1,p=0):
    i=int(t*R);x=x[:len(L)-i];L[i:i+len(x),0]+=x*g*np.sqrt((1-p)/2)*1.2;L[i:i+len(x),1]+=x*g*np.sqrt((1+p)/2)*1.2
T=lambda d:np.arange(int(d*R))/R
def env(t,d,a=.012,r=.05):return np.clip(t/a,0,1)*np.clip((d-t)/r,0,1)
def tone(fr,d,h,a=.012,r=.05,vib=0,vr=5.5):
    t=T(d);fr=np.broadcast_to(fr,t.shape)*(1+vib*np.sin(2*np.pi*vr*t)*np.clip(t/.12,0,1));ph=2*np.pi*np.cumsum(fr)/R
    return sum(v*np.sin(k*ph) for k,v in h.items())*env(t,d,a,r)
def lp(x,c):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(X/(1+(q/c)**4),len(x))
def tuba(m,d=.24):t=T(d);return tone(f(m)*(1-.05*np.exp(-t*60)),d,{1:1,2:.55,3:.3,4:.14,5:.06},.02,.08)*.42
def clar(m,d):return tone(f(m),d,{1:1,3:.32,5:.12,7:.04},.02,.05,.006)*.2
def kazoo(m0,m1,d,vib=.02):t=T(d);return lp(tone(f(m0+(m1-m0)*(t/d)**1.5),d,{1:.6,2:.7,3:.6,4:.45,5:.3,6:.15},.03,.09,vib,7),3200)*.16
def pah(ms,d=.13):return sum(tone(f(m),d,{1:1,2:.3,3:.12},.012,.06) for m in ms)*.07
def thud(w):
    t=T(.5);b=np.sin(2*np.pi*np.cumsum(48+(150-w*30)*np.exp(-t*26))/R)*np.exp(-t*(11-3*w));n=lp(rng.normal(size=len(t)),900+500*(1-w))*np.exp(-t*45);return (b*.75+n*.8)*(.55+.4*w)
def squeak(m,d=.2):t=T(d);return tone(f(m)*(1+.35*np.exp(-((t-d*.3)/(d*.22))**2)-.25*t/d),d,{1:1,2:.4,3:.15},.01,.08,.03,24)*.16
def whistle(a,b,d,vib=.012):t=T(d);return tone(f(a+(b-a)*(t/d)),d,{1:1,2:.06},.03,.06,vib,8)*.17
def boing():t=T(.85);return tone(f(45+9*t/.85)*(1+.22*np.sin(2*np.pi*(13-5*t)*t)*np.exp(-t*2.2)),.85,{1:1,2:.6,3:.3,5:.12},.004,.3)*np.exp(-t*3)*.4
def tink(m,g=.2,d=1):t=T(d);return (np.sin(2*np.pi*f(m)*t)+.4*np.sin(2*np.pi*f(m)*2.76*t)*np.exp(-t*9))*np.exp(-t*6)*g*np.clip(t/.002,0,1)
def pop():t=T(.12);return np.sin(2*np.pi*np.cumsum(300+900*t/.12)/R)*np.exp(-t*30)*.5
def paper(d=.22,c=2600):t=T(d);x=lp(rng.normal(size=len(t)),c);x-=lp(x,500);return x*np.sin(np.pi*t/d)**2*.35
# 開場：低音號走路 + 傻傻的單簧管
for i,(a,b) in enumerate([(41,(65,69,72)),(36,(64,67,70)),(41,(65,69,72))]):
    put(i*.52,tuba(a),.95);put(i*.52+.26,pah(b),1,.25)
for t,m,d in[(0,77,.12),(.13,76,.12),(.26,77,.2),(.52,81,.2),(.78,79,.2),(1.04,76,.12),(1.17,77,.3)]:put(t,clar(m,d),1,-.2)
put(1.42,whistle(98,80,.32),.7)
# 一疊一疊砸：越來越快，音越來越低，Pip 越叫越扁
SL=[1.75,2.75,3.4,3.85,4.2,4.45,4.65,4.82]
for i,t in enumerate(SL):
    put(t,thud(min(1,.25+i*.12)),.95,(-1)**i*.15);put(t+.03,squeak(91-i*3.2,.24-.012*i),.95);put(t+.02,tuba(41-i,.2),.55)
    if i>=1:put(t-.24,whistle(96-i*2,84-i*2,.2),.3,(-1)**i*.4)
for t,ms in[(2.27,(65,68,72)),(3.07,(64,67,70))]:put(t-.26,tuba(36),.6);put(t,pah(ms),.8)
# 尷尬的安靜：蟋蟀、眨眼
for t0 in(5.2,5.8,6.35):
    for k in range(3):put(t0+k*.055,tone(4200,.035,{1:1},.008,.015)*.045,1,.5)
for i,t in enumerate((5.1,5.22,5.34)):put(t,tink(72-i,.07,.3))
put(6.75,tink(96,.3,1.2),1,.1)
# 倒下來
put(7.0,kazoo(50,62,.52,.05),.75)
for i in range(9):put(7.52+i*.052+rng.random()*.02,thud(.2+.7*rng.random()),.42,rng.uniform(-.6,.6))
for i in range(8):put(7.7+i*.055,paper(.22,1300),.3,rng.uniform(-.6,.6))
put(7.78+.62,thud(.4),.5)
# 白旗：嗚～嗚～
put(8.16,whistle(74,86,.2),.55);put(8.42,kazoo(63,62,.2),.8);put(8.66,kazoo(61,56,.42,.035),.8)
# 點一下，論文變輕
put(9.1,pop(),.9);[put(9.16+i*.06,tink(m,.15),1,-.2+i*.15) for i,m in enumerate((77,81,84,89))]
put(9.72,whistle(72,101,.8),.75);[put(9.75+i*.09,paper(.25,1300),.22,(-1)**i*.5) for i in range(5)]
put(9.95,boing(),1)
# 收尾：同一首走路歌，結束在被打斷
for i,(a,b) in enumerate([(41,(65,69,72)),(36,(64,67,70)),(41,(65,69,72)),(36,(64,67,70))]):
    put(10.7+i*.52,tuba(a),.95);put(10.96+i*.52,pah(b),1,.25)
for t,m,d in[(0,77,.12),(.13,76,.12),(.26,77,.2),(.52,81,.2),(.78,84,.2),(1.04,86,.12),(1.17,84,.12),(1.3,81,.2),(1.56,79,.2),(1.82,76,.2)]:put(10.7+t,clar(m,d),1,-.2)
put(12.78,whistle(103,79,.57,.004),.8)
L=L[:int(R*D)];e=np.zeros_like(L)
for d,g in((.031,.12),(.053,.09),(.079,.06)):k=int(d*R);e[k:]+=L[:-k,::-1]*g
L=np.tanh((L+e)*1.25)*.8;n=int(.012*R);L[-n:]*=np.linspace(1,0,n)[:,None]
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((L*32767).astype('<i2').tobytes())
