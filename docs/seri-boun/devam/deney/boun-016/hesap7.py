import random, sys
from collections import deque
random.seed(1607)
def bfs(g,s):
    d={s:0}; q=deque([s])
    while q:
        u=q.popleft()
        for v in g[u]:
            if v not in d: d[v]=d[u]+1; q.append(v)
    return d
def dfs(g,s):
    d={s:0}
    def z(u):
        for v in g[u]:
            if v not in d: d[v]=d[u]+1; z(v)
    z(s); return d
# 1) yönsüz bağlı grafta: DFS derinlikleri == BFS uzaklıkları  <=>  graf ağaç
den=ihl=esit=0
for _ in range(20000):
    n=random.randint(2,8); g={i:[] for i in range(n)}; m=0
    for i in range(1,n):
        j=random.randrange(i); g[i].append(j); g[j].append(i); m+=1
    for i in range(n):
        for j in range(i):
            if j not in g[i] and random.random()<random.choice([0,0,.2,.5]):
                g[i].append(j); g[j].append(i); m+=1
    for i in g: random.shuffle(g[i])
    a=dfs(g,0)==bfs(g,0); agac=(m==n-1)
    den+=1; esit+=a; ihl+=(a!=agac)
print("yonsuz: denenen",den,"DFS agaci en kisa yollar agaci",esit,"ihlal (<=> agac)",ihl)
# yönsüzde tek düğüm: döngülü grafta en az bir düğüm derinliği uzaklığından büyük, ama hepsi değil
A={'a':'bc','b':'acd','c':'abe','d':'bef','e':'cdf','f':'de'}
print("yazidaki graf DFS derinlik",dfs(A,'a'),"BFS uzaklik",bfs(A,'a'))
B={'a':'bc','b':'dac','c':'abe','d':'fbe','e':'cdf','f':'de'}
print("baska liste sirasi (b:d,a,c  d:f,b,e) DFS",dfs(B,'a'))
# 2) yönlüde kesin değil
Y={'s':'ba','a':'b','b':''}
print("yonlu s->b,s->a,a->b: DFS",dfs(Y,'s'),"BFS",bfs(Y,'s'))
# 3) yazıdaki tarif, başlangıç işaretlenmeden: görülmüş = P'de kaydı olan
P={}; cagri=[]
def ziyaret(u):
    cagri.append(u)
    for v in A[u]:
        if v not in P:
            P[v]=u; ziyaret(v)
ziyaret('a'); print("baslangic isaretsiz: P",P,"cagri",cagri)
x='f'; iz=[x]
while len(iz)<12 and x in P: x=P[x]; iz.append(x)
print("f'den geri yurume",iz)
P.clear(); cagri.clear(); P['a']=None; ziyaret('a'); print("P[a]=yok ile",P,"cagri",cagri)
# 4) kuyruk / en geniş katman örneğinin tanımı
def genis(k):
    # kök 0; k çocuk; ilk çocuğun k... 
    pass
