import sys,time
from collections import deque
sys.stdout.reconfigure(encoding='utf-8')
def kopya(n,buyut):
    cap=1; k=0; sz=0
    for i in range(n):
        if sz==cap:
            k+=sz; cap=buyut(cap)
        sz+=1
    return k
for n in (1000,100_000,1_000_000):
    print("n",n)
    for ad,f in (("x2",lambda c:2*c),("x1,5",lambda c:max(c+1,int(c*1.5))),("x1,125",lambda c:max(c+1,int(c*1.125))),("+100",lambda c:c+100),("+1",lambda c:c+1)):
        if ad=="+1" : k=n*(n-1)//2
        else: k=kopya(n,f)
        print("   ",ad,"kopya",k,"islem basina",round((n+k)/n,3))
# CPython list gercek buyume deseni
l=[]; onceki=sys.getsizeof(l); desen=[]
bos=sys.getsizeof([])
for i in range(200):
    l.append(None); s=sys.getsizeof(l)
    if s!=onceki: desen.append((s-bos)//8); onceki=s
print(sys.version.split()[0],"list kapasiteleri:",desen)
# kuyruk: list.pop(0) ile deque.popleft
for n in (50_000,100_000,200_000,400_000):
    a=list(range(n)); t=time.perf_counter()
    while a: a.pop(0)
    t1=time.perf_counter()-t
    d=deque(range(n)); t=time.perf_counter()
    while d: d.popleft()
    t2=time.perf_counter()-t
    print("n",n,"pop(0) toplam",round(t1,3),"sn; popleft toplam",round(t2,4),"sn")
