import math, random, heapq
from fractions import Fraction as F
print("1) ek yuk (s=6 us)")
for q in (10000,1000,100): print(f"  q={q} us: s/(q+s)=%{100*6/(q+6):.4f}  s/q=%{100*6/q:.4f}  saniyede en cok {1e6/(q+6):.2f} anahtar (s'siz {1e6/q:.0f})")
print("   s=1 us, q=100 us: %", round(100/101,3), "| s=0.5 us:", round(50/100.5,3))
print("2) tavan: 99*10 =", 99*10, "ms; anahtarla", 99*10.006)
print("3) CFS dilimleri: 48/4 =",48/4,"; 48/10 =",48/10,"-> 6; tur 10*6 =",60)
print("4) nice: 3121/(3121+1024) =",3121/4145," -> 48 ms'nin", 48*3121/4145, "ms ;", 48*1024/4145, "| 335/445 =",335/445, "| 3121/1024 =",3121/1024,"335/110 =",335/110,"1.25^5 =",1.25**5, "->", 1.25**5/(1+1.25**5))
print("   nice 0 ile nice 5:", 1024/(1024+335))
print("5) agac: 2*log2(4001) =",2*math.log2(4001),"; log2(4000) =",math.log2(4000),"; tam dengeli yukseklik (dugum) =",math.floor(math.log2(4000))+1)
print("6) dilim araligi: ek yuk <= %1, s=6us: q >=",6*0.99/0.01,"us; 100 is, tepki <= 200 ms: q <=",200/99,"ms; anahtar dahil",200/99-0.006)
print("   ek yuk <= %1 ve 100 is, tepki <= 50 ms: q <=",50/99,"ms -> 594 us altinda, cozum yok")
print("7) MLFQ: ustte 10 ms dilim, %5 garanti: S <=",10/0.05,"ms")
print("8) CFS payi: vruntime olceksiz / olcekli")
for ad, w in (("olceksiz",(1,1)),("olcekli",(1024/3121,1.0))):
    vr=[0.0,0.0]; cal=[0.0,0.0]; dil=(48*3121/4145,48*1024/4145)
    for _ in range(200000):
        i = 0 if vr[0] <= vr[1] else 1; vr[i]+=dil[i]*w[i]; cal[i]+=dil[i]
    print(f"   {ad}: A payi %{100*cal[0]/sum(cal):.2f}")
print("9) Acgozlu cizelgeleyici, bagimsiz isler: T_P <= (T1-Tinf)/P + Tinf")
random.seed(1); enk=0
for _ in range(20000):
    P=random.randint(1,8); s=[random.randint(1,50) for _ in range(random.randint(1,20))]; h=[0]*P; heapq.heapify(h)
    for x in s: heapq.heappush(h, heapq.heappop(h)+x)
    TP=max(h); assert F(TP) <= F(sum(s)-max(s),P)+max(s) <= F(sum(s),P)+max(s); alt=max(F(sum(s),P),max(s)); enk=max(enk,F(TP)/alt)
print("   20000 girdide sinir tuttu; T_P / max(T1/P, Tinf) en cok", float(enk))
def oran(s): f=t=0; 
for s in ([100,10,10],[1000]+[1]*9,[10**6]+[1]*99):
    t=f=0
    for x in s: t+=x; f+=t
    t=g=0
    for x in sorted(s): t+=x; g+=t
    print(f"   tek islemci, FCFS/SJF ortalama donus orani, {len(s)} is ({s[0]}, {s[1]}...): {f/g:.3f}; ikisi de {sum(s)}'de biter")
print("10) G/C ortusmesi: A 5x10 ms (arada 10 ms disk), B 50 ms")
def gc(kip):
    t=0; A=5; Ahazir=0; B=50; disk=0; bos=0
    kosan=None; Akalan=10; son=0
    while A or B:
        if kip=="ortusmesiz":
            # A biter, sonra B
            if A:
                if Ahazir>t: t+=1; bos+=1; continue
                t+=10; A-=1
                if A: Ahazir=t+10; disk+=10
                continue
            t+=B; B=0; continue
        if kip=="onkesmeli":
            if A and Ahazir<=t:
                t+=1; Akalan-=1
                if Akalan==0: 
                    A-=1; Akalan=10
                    if A: Ahazir=t+10; disk+=10
                continue
            if B: B-=1; t+=1; continue
            t+=1; bos+=1; continue
        if kip=="onkesmesiz":
            if A and Ahazir<=t:
                t+=10; A-=1
                if A: Ahazir=t+10; disk+=10
                continue
            if B: t+=B; B=0; continue
            t+=1; bos+=1
    return t,bos,disk
for k in ("ortusmesiz","onkesmesiz","onkesmeli"):
    t,b,d=gc(k); print(f"   {k:<11} bitis {t} ms, islemci bos {b} ms, islemci doluluk %{100*(t-b)/t:.0f}, disk calisma {d} ms = %{100*d/t:.0f}")
print("11) STCF/SJF acligi: 100'luk is + her 10 birimde bir 10'luk is")
import collections
for n in (10,100,1000):
    # onceligi hep kisa olan alir; uzun is n kisa is bitince baslar
    print(f"   {n} kisa is gelirse uzun isin tepkisi {10*n}, donusu {10*n+100}")
print("12) PS - FCFS beklenen cift gecikmesi: rastgele sirada FCFS E[X], PS 2E[min]")
random.seed(5)
def dene(ad, f):
    N=400000; a=[f() for _ in range(N)]; b=[f() for _ in range(N)]; m=sum(a)/N; k=sum(min(x,y) for x,y in zip(a,b))/N
    print(f"   {ad:<34} E[X]={m:.3f}  2E[min]={2*k:.3f}  -> {'RR iyi' if 2*k<m*0.995 else ('esit' if abs(2*k-m)<0.01*m else 'FCFS iyi')}")
dene("hepsi esit (5)", lambda: 5.0); dene("duzgun (0,10)", lambda: random.uniform(0,10)); dene("ustel (ort 5)", lambda: random.expovariate(1/5)); dene("%90 1, %10 100", lambda: 100.0 if random.random()<0.1 else 1.0)
