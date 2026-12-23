# Tek islemci cizelgeleme benzetimi (birim zaman adimli). isler: (ad, gelis, sure)
from fractions import Fraction as F
import random, math, itertools
from collections import deque

def olc(isler, bitis, ilk):
    n = len(isler)
    d = [bitis[a]-g for a, g, s in isler]
    t = [ilk[a]-g for a, g, s in isler]
    b = [bitis[a]-g-s for a, g, s in isler]
    return dict(donus=F(sum(d), n), tepki=F(sum(t), n), bekleme=F(sum(b), n), bitis=bitis, ilk=ilk)

def fcfs(isler):
    t = 0; bitis = {}; ilk = {}
    for a, g, s in sorted(isler, key=lambda x: x[1]):   # kararli: listedeki sira esitlikte korunur
        t = max(t, g); ilk[a] = t; t += s; bitis[a] = t
    return olc(isler, bitis, ilk)

def sjf(isler):
    t = 0; bitis = {}; ilk = {}; kalan = list(isler)
    while kalan:
        h = [x for x in kalan if x[1] <= t]
        if not h: t = min(x[1] for x in kalan); continue
        x = min(h, key=lambda x: x[2]); kalan.remove(x)
        ilk[x[0]] = t; t += x[2]; bitis[x[0]] = t
    return olc(isler, bitis, ilk)

def stcf(isler):
    k = {a: s for a, g, s in isler}; g_ = {a: g for a, g, s in isler}
    t = 0; bitis = {}; ilk = {}
    while k:
        h = [a for a in k if g_[a] <= t]
        if not h: t += 1; continue
        a = min(h, key=lambda a: k[a]); ilk.setdefault(a, t); k[a] -= 1; t += 1
        if k[a] == 0: del k[a]; bitis[a] = t
    return olc(isler, bitis, ilk)

def rr(isler, q=1):
    sira = sorted(isler, key=lambda x: x[1]); k = {a: s for a, g, s in isler}
    kuyruk = deque(); t = 0; i = 0; bitis = {}; ilk = {}; cizelge = []
    while len(bitis) < len(isler):
        while i < len(sira) and sira[i][1] <= t: kuyruk.append(sira[i][0]); i += 1
        if not kuyruk: t = sira[i][1]; continue
        a = kuyruk.popleft(); ilk.setdefault(a, t); d = min(q, k[a])
        cizelge.append((a, t, t+d)); t += d; k[a] -= d
        while i < len(sira) and sira[i][1] <= t: kuyruk.append(sira[i][0]); i += 1
        if k[a] == 0: bitis[a] = t
        else: kuyruk.append(a)
    r = olc(isler, bitis, ilk); r["cizelge"] = cizelge; return r

def ps(isler):
    "Islemci paylasimi (dilim -> 0); hepsi t=0'da gelir. Kesirli, tam."
    s = sorted((F(x[2]), x[0]) for x in isler); n = len(s); t = F(0); once = F(0); bitis = {}
    for i, (u, a) in enumerate(s):
        t += (u-once)*(n-i); once = u; bitis[a] = t
    return sum(bitis.values())/n, bitis

def yaz(ad, r): print(f"  {ad:<14} donus={float(r['donus']):8.3f} tepki={float(r['tepki']):7.3f} bekleme={float(r['bekleme']):7.3f} bitis={ {k: float(v) for k, v in r['bitis'].items()} }")

if __name__ == "__main__":
    print("1) A=100, B=C=10, hepsi t=0")
    W = [("A",0,100),("B",0,10),("C",0,10)]
    yaz("FCFS", fcfs(W)); yaz("SJF", sjf(W)); yaz("STCF", stcf(W))
    for q in (1,2,5,10,20,50,100): yaz(f"RR q={q}", rr(W,q))
    p = ps(W); print("  PS (dilim->0)  donus=", float(p[0]), {k: float(v) for k,v in p[1].items()})
    print("2) A t=0 100, B,C t=10 10'ar")
    W2 = [("A",0,100),("B",10,10),("C",10,10)]
    yaz("FCFS", fcfs(W2)); yaz("SJF", sjf(W2)); yaz("STCF", stcf(W2)); yaz("RR q=1", rr(W2,1)); yaz("RR q=10", rr(W2,10))
    print("3) 5/5/5, t=0")
    W3 = [("A",0,5),("B",0,5),("C",0,5)]
    yaz("FCFS", fcfs(W3)); yaz("SJF", sjf(W3))
    for q in (1,2,5): yaz(f"RR q={q}", rr(W3,q))
    p = ps(W3); print("  PS donus=", float(p[0]))
    print("4) Kitabin 24/3/3 ornegi (Silberschatz slaytlari), t=0")
    W4 = [("P1",0,24),("P2",0,3),("P3",0,3)]
    yaz("FCFS", fcfs(W4)); yaz("SJF", sjf(W4)); yaz("RR q=4", rr(W4,4)); yaz("RR q=1", rr(W4,1))
    print("   ters sira (P2,P3,P1):"); yaz("FCFS", fcfs([W4[1],W4[2],W4[0]]))
    print("5) Kisa isler onde iken RR FCFS'e karsi: 10,10,100")
    W5 = [("B",0,10),("C",0,10),("A",0,100)]
    yaz("FCFS", fcfs(W5)); yaz("RR q=1", rr(W5,1))
    print("6) RR / SJF orani: rastgele, tek islemci, ayni gelis")
    random.seed(28); enb = 0; kotu = None; fk = ek = 0; N = 20000
    for _ in range(N):
        n = random.randint(2,8); s = [random.randint(1,60) for _ in range(n)]
        w = [(str(i),0,x) for i,x in enumerate(s)]
        o = ps(w)[0]/sjf(w)["donus"]; sinir = 2-F(2,n+1); assert o <= sinir, (s,o,sinir)
        if o/sinir > enb: enb = o/sinir; kotu = (s, float(o), float(sinir))
        a, b = ps(w)[0], fcfs(w)["donus"]
        fk += a < b; ek += a > b
    print("   sinir hic asilmadi; en yakin:", kotu, f"| PS<FCFS {fk/N:.1%}, PS>FCFS {ek/N:.1%}")
    for n in (2,3,5,10,100): print(f"   n={n} esit is: PS/SJF={float(ps([(str(i),0,7) for i in range(n)])[0]/sjf([(str(i),0,7) for i in range(n)])['donus']):.4f}  2-2/(n+1)={2-2/(n+1):.4f}")
    print("7) RR (birim dilim) SJF'yi gecemez; ve RR q=1 <= PS: rastgele")
    kotu = 0
    for _ in range(3000):
        n = random.randint(2,6); w = [(str(i),0,random.randint(1,20)) for i in range(n)]
        r = rr(w,1)["donus"]; assert r >= sjf(w)["donus"]; assert r <= ps(w)[0]
    print("   dogru (3000 girdi)")
    print("8) Cift basina gecikme toplami (dilim -> 0):")
    for ad, s in (("100/10/10",[100,10,10]),("5/5/5",[5,5,5]),("24/3/3",[24,3,3])):
        T = sum(s); n = len(s); c = list(itertools.combinations(s,2))
        f = sum(a for a,b in c); m = sum(min(a,b) for a,b in c)
        print(f"   {ad}: sureler {T}; FCFS cift={f} -> {(T+f)/n:.3f}; SJF cift={m} -> {(T+m)/n:.3f}; RR cift={2*m} -> {(T+2*m)/n:.3f}")
    print("9) SJF en iyi mi: butun siralar (n<=6), onkesmesiz")
    for _ in range(400):
        n = random.randint(2,6); s = [random.randint(1,30) for _ in range(n)]
        en = min(sum(itertools.accumulate(p)) for p in itertools.permutations(s)); assert F(en,n) == sjf([(str(i),0,x) for i,x in enumerate(s)])["donus"]
    print("   dogru (400 girdi)")
