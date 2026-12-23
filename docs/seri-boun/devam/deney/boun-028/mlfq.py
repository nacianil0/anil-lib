# MLFQ benzetimi, 1 ms adim. Duzey 2 ust, 0 alt. Dilim 10/20/40 ms; tahsis = carpan x dilim.
from collections import deque
DILIM = {2:10, 1:20, 0:40}
class Is:
    def __init__(s, ad, gelis, patlama=None, gc=0, toplam=None):
        s.ad, s.gelis, s.patlama, s.gc, s.toplam = ad, gelis, patlama, gc, toplam
        s.d = 2; s.kul = 0; s.cal = 0; s.pat = 0; s.dl = 0; s.uyan = None; s.hazir_an = None; s.tepki = []; s.dustu = []; s.iz = []
def kos(isler, T, S=None, kural="yeni", carpan=1):
    q = {0:deque(), 1:deque(), 2:deque()}; gelecek = sorted(isler, key=lambda x: x.gelis); i = 0; uyuyan = []; kosan = None; bos = 0
    for t in range(T):
        if S and t and t % S == 0:
            hep = list(q[2])+list(q[1])+list(q[0]); q = {0:deque(), 1:deque(), 2:deque(hep)}
            for x in isler: x.d = 2; x.kul = 0; x.dl = 0
        while i < len(gelecek) and gelecek[i].gelis <= t:
            x = gelecek[i]; x.hazir_an = t; q[2].append(x); i += 1
        for x in [u for u in uyuyan if u.uyan <= t]:
            uyuyan.remove(x); x.hazir_an = t; x.dl = 0; q[x.d].append(x)
        ust = max((k for k in q if q[k]), default=None)
        if kosan and ust is not None and ust > kosan.d: q[kosan.d].appendleft(kosan); kosan = None   # onkes
        if not kosan and ust is not None: kosan = q[ust].popleft()
        if not kosan: bos += 1; continue
        x = kosan
        if x.hazir_an is not None: x.tepki.append((t, t-x.hazir_an)); x.hazir_an = None
        x.cal += 1; x.pat += 1; x.dl += 1; x.kul += 1; x.iz.append((t, x.d))
        if x.toplam and x.cal >= x.toplam: x.bitti = t+1; kosan = None; continue
        gcye = x.patlama and x.pat >= x.patlama
        tuken = x.kul >= carpan*DILIM[x.d]
        if kural == "yeni":
            if tuken: 
                if x.d > 0: x.d -= 1; x.dustu.append((t+1, x.d))
                x.kul = 0
        else:                                   # eski 4a/4b: gonullu birakan ayni duzeyde kalir, sayac sifirlanir
            if gcye: x.kul = 0
            elif tuken:
                if x.d > 0: x.d -= 1; x.dustu.append((t+1, x.d))
                x.kul = 0
        if gcye: x.pat = 0; x.uyan = t+1+x.gc; uyuyan.append(x); kosan = None; continue
        if tuken or x.dl >= DILIM[x.d]: x.dl = 0; q[x.d].append(x); kosan = None
    return bos
def pay(x, a, b): return sum(1 for t, _ in x.iz if a <= t < b)/(b-a)
def ozet(x, a, b):
    r = [g for t, g in x.tepki if a <= t < b]; ust = sum(1 for t, d in x.iz if a <= t < b and d == 2); hep = sum(1 for t, d in x.iz if a <= t < b) or 1
    return f"pay %{100*pay(x,a,b):.1f}, tepki ort {sum(r)/max(1,len(r)):.1f} ms, en cok {max(r, default=0)} ms, ust kuyrukta %{100*ust/hep:.0f}"
print("A) 1 etkilesimli (1 ms islemci + 9 ms G/C) + 1 hep hesap yapan; tahsis = 1 dilim (10/20/40)")
for ad, kural, S in (("eski 4a/4b, S yok","eski",None),("yeni 4, S yok","yeni",None),("yeni 4, S=100","yeni",100),("yeni 4, S=1000","yeni",1000)):
    e, u = Is("E",0,1,9), Is("U",0); kos([e,u], 10000, S, kural)
    print(f"  {ad:<18} E: {ozet(e,2000,10000)} | dususler {e.dustu[:3]} || U: pay %{100*pay(u,2000,10000):.1f}, ust kuyrukta %{100*sum(1 for t,d in u.iz if t>=2000 and d==2)/max(1,sum(1 for t,d in u.iz if t>=2000)):.0f}")
print("B) 12 etkilesimli + 1 uzun: uzun is pay alir mi? (son 8 sn)")
for ad, kural, S in (("eski 4a/4b, S yok","eski",None),("yeni 4, S yok","yeni",None),("yeni 4, S=1000","yeni",1000)):
    E = [Is(f"E{i}",i%10,1,9) for i in range(12)]; u = Is("U",0); kos(E+[u], 10000, S, kural)
    print(f"  {ad:<18} U: pay %{100*pay(u,2000,10000):.2f} | E0: {ozet(E[0],2000,10000)}")
print("C) yeni kural 4, S yok, ama surekli yeni kisa is gelir (her 10 ms'de 10 ms'lik is): U aclikta mi?")
for S in (None, 1000):
    K = [Is(f"K{i}",10*i,toplam=10) for i in range(1000)]; u = Is("U",0); kos([u]+K, 10000, S, "yeni")
    print(f"  S={S}: U pay (2-10 sn) %{100*pay(u,2000,10000):.2f}; toplam calistigi {u.cal} ms")
print("D) Oynatma: 9.9/10 yerine 1 ms adimda tahsisin %90'i (9 ms) + 1 ms G/C, 1 duz hesapci")
for ad, kural in (("eski 4a/4b","eski"),("yeni 4","yeni")):
    o, u = Is("O",0,9,1), Is("U",0); kos([o,u], 10000, None, kural); print(f"  {ad:<11} oynatan pay %{100*pay(o,2000,10000):.1f}, duz is %{100*pay(u,2000,10000):.1f}")
print("E) S kuculunce: 1 etkilesimli + 10 uzun is; E'nin tepkisi")
for S in (20,50,100,200,500,1000,5000):
    e = Is("E",0,1,9); U = [Is(f"U{i}",0) for i in range(10)]; kos([e]+U, 20000, S, "yeni"); print(f"  S={S:<5} E: {ozet(e,2000,20000)} | uzunlarin toplam payi %{100*sum(pay(u,2000,20000) for u in U):.1f}")
