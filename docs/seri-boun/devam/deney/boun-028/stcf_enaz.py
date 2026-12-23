# STCF tek islemcide, serbest gelisle, onkesme bedelsizken toplam donusu en kucukler mi? Kaba kuvvet (DP).
import random, functools
from cizelge import stcf, sjf, fcfs, rr
def enaz(w):
    g=[x[1] for x in w]; n=len(w)
    @functools.lru_cache(None)
    def f(t,k):
        if not any(k): return 0
        h=[i for i in range(n) if k[i] and g[i]<=t]
        if not h: return f(t+1,k)
        en=10**9
        for i in h:
            y=list(k); y[i]-=1; en=min(en,(t+1-g[i] if y[i]==0 else 0)+f(t+1,tuple(y)))
        return en
    return f(0,tuple(x[2] for x in w))
random.seed(7); fark_sjf=0
for _ in range(1500):
    n=random.randint(2,4); w=[(str(i),random.randint(0,6),random.randint(1,5)) for i in range(n)]
    e=enaz(w); assert e==stcf(w)["donus"]*n,(w,e,stcf(w)); fark_sjf+= sjf(w)["donus"]*n>e
print("1500 girdide STCF toplami = kaba kuvvet en kucugu; onkesmesiz SJF",fark_sjf,"girdide daha kotu")
# onkesmenin bedeli varsa: her baglam anahtari c; A=11 kalan, B=10 gelir
for c in (0,1,2):
    # t=0 A(20) baslar, t=9'da B(10) gelir. STCF: A kalan 11 > 10, onkes.
    # onkesen: 9..9+c anahtar, B biter 19+c, anahtar, A biter 30+2c ; onkesmeyen: A biter 20, anahtar, B biter 30+c
    on=((19+c-9)+(30+2*c))/2; yok=(20+(30+c-9))/2; print(f"  anahtar {c}: onkesen ort {on}, bekleyen ort {yok}")
# hatirlatma: tepki suresi SJF'de sureye bagli
print("SJF tepki (100,10,10):", [float(sjf([('A',0,100),('B',0,10),('C',0,10)])[k]) for k in ('tepki','donus','bekleme')], "FCFS", [float(fcfs([('A',0,100),('B',0,10),('C',0,10)])[k]) for k in ('tepki','donus','bekleme')])
