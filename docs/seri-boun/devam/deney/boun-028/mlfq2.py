import io, contextlib
with contextlib.redirect_stdout(io.StringIO()): from mlfq import Is, kos
from cizelge import rr, fcfs, stcf
def don(isler, T=2000, S=None):
    kos(isler, T, S, "yeni"); r={x.ad:(x.bitti-x.gelis) for x in isler}; return r, sum(r.values())/len(r)
print("1) A(100),B(10),C(10) hepsi t=0, dilim=tahsis 10/20/40:", don([Is("A",0,toplam=100),Is("B",0,toplam=10),Is("C",0,toplam=10)]))
print("2) A t=0, B,C t=10:", don([Is("A",0,toplam=100),Is("B",10,toplam=10),Is("C",10,toplam=10)]))
print("3) kisa isler 30'luk, t=10:", don([Is("A",0,toplam=100),Is("B",10,toplam=30),Is("C",10,toplam=30)]), "STCF", float(stcf([("A",0,100),("B",10,30),("C",10,30)])["donus"]))
U=[(f"U{i}",0,100) for i in range(3)]+[("K",200,10)]
r=rr(U,10); print("4) uc uzun (100) + t=200'de 10'luk kisa: RR q=10 kisa donus", r["bitis"]["K"]-200, "ort", float(r["donus"]))
print("   MLFQ:", don([Is(a,g,toplam=s) for a,g,s in U]))
print("   FCFS kisa", fcfs(U)["bitis"]["K"]-200, " STCF kisa", stcf(U)["bitis"]["K"]-200)
