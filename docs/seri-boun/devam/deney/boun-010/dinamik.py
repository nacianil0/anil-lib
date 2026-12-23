# Dinamik dizi: yazidaki her sayinin yeniden hesabi
from fractions import Fraction

class DD:
    def __init__(s, cap=1, shrink=None, shrink_to=2):
        s.cap=cap; s.n=0; s.copies=0; s.resizes=[]; s.shrink=shrink; s.shrink_to=shrink_to
    def resize(s,c):
        s.copies+=s.n; s.resizes.append((s.cap,c,s.n)); s.cap=c
    def push(s):
        if s.n==s.cap: s.resize(2*s.cap)
        s.n+=1
    def pop(s):
        s.n-=1
        if s.shrink and s.cap>1 and Fraction(s.n,s.cap)<=s.shrink:
            s.resize(max(1,s.cap//s.shrink_to))

# 1) bin ekleme
d=DD()
for _ in range(1000): d.push()
print("n=1000 yeniden tahsis kapasiteleri:",[r[0] for r in d.resizes],"kopya:",d.copies,"son kapasite:",d.cap,"islem basina:",(1000+d.copies)/1000)
# 2) birer birer buyutme
print("birer birer: n=1000 kopya:",sum(range(1,1000)), " n(n-1)/2 =",1000*999//2)
# 3) oran 16, 17
for N in (1,2,3,4,5,8,9,16,17,32,33,513,1000,1025):
    d=DD()
    for _ in range(N): d.push()
    print(N,"kopya",d.copies,"toplam",N+d.copies,"oran",round((N+d.copies)/N,4))
# 4) her n icin < 2n kopya ve < 3 oran, en yuksek oran
d=DD(); enb=0; yer=0; sinir=True
for N in range(1,2_000_001):
    d.push()
    if d.copies>=2*N: sinir=False
    o=(N+d.copies)/N
    if o>enb: enb=o; yer=N
print("2.000.000'a kadar kopya<2n:",sinir,"en yuksek oran",enb,"n=",yer)
# kopya <= 2n-3 mu (n>=2)?
d=DD(); ok=True; esit=[]
for N in range(1,100001):
    d.push()
    if N>=2:
        if d.copies>2*N-3: ok=False
        if d.copies==2*N-3: esit.append(N)
print("kopya<=2n-3 (n>=2):",ok,"esitlik ilk:",esit[:8])
# 5) tek tek maliyetler (sekil 2)
d=DD(); c=[]
for _ in range(17):
    k=d.copies; d.push(); c.append(1+d.copies-k)
print("ilk 17 ekleme maliyeti:",c,"ilk 16 toplam",sum(c[:16]),"17 toplam",sum(c))
