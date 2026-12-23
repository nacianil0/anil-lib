import random, re, io
from collections import deque
random.seed(1608)
INF=10**9
def bfs(g,s):
    d={s:0}; q=deque([s])
    while q:
        u=q.popleft()
        for v in g[u]:
            if v not in d: d[v]=d[u]+1; q.append(v)
    return d
# 1) BFS etiketi = bağımsız hesaplanan uzaklık (Floyd-Warshall)
den=ihl=0
for _ in range(3000):
    n=random.randint(1,9); p=random.choice([.1,.25,.5]); g={i:[] for i in range(n)}
    D=[[0 if i==j else INF for j in range(n)] for i in range(n)]
    for i in range(n):
        for j in range(i):
            if random.random()<p: g[i].append(j); g[j].append(i); D[i][j]=D[j][i]=1
    for k in range(n):
        for i in range(n):
            for j in range(n): D[i][j]=min(D[i][j],D[i][k]+D[k][j])
    d=bfs(g,0)
    for v in range(n):
        den+=1; ihl+=(d.get(v,INF)!=min(D[0][v],INF))
print("BFS etiketi / bagimsiz uzaklik: dugum",den,"ihlal",ihl)
# 2) A^2, yazının grafı
A={'a':'bc','b':'acd','c':'abe','d':'bef','e':'cdf','f':'de'}; K='abcdef'
M=[[int(v in A[u]) for v in K] for u in K]
M2=[[sum(M[i][k]*M[k][j] for k in range(6)) for j in range(6)] for i in range(6)]
print("A^2 (b,e) =",M2[1][4],"(a,a) =",M2[0][0], "yuruyus", [f"b-{k}-e" for k in K if k in A['b'] and 'e' in A[k]])
# 3) sayımlar
P="<depo>/content/series-boun/articles/data-structures/graf-temsilleri-bfs-ve-dfs.md"
t=io.open(P,encoding="utf-8").read()
govde=t.split("---",2)[2]; ana=govde.split("## Kaynakça")[0]
print("Θ govde (kaynakça dahil)",govde.count("Θ"),"kaynakça haric",ana.count("Θ"),"tum dosya",t.count("Θ"))
print("erişilebil* ana metin",len(re.findall("erişilebil",ana)),"ilk satir",next(i for i,s in enumerate(t.split("\n"),1) if "erişilebil" in s))
for k in ["connected component","reachability","cycle detection","topological sort","topological order","postorder","kod","görüldü","işaret"]:
    print(k,[i for i,s in enumerate(t.split("\n"),1) if k in s])
s=re.search(r'summary: "(.*?)"\n',t).group(1); print("summary sozcuk",len(s.split()))
print("çizge", t.count("çizge")+t.count("Çizge"))
