# -*- coding: utf-8 -*-
# Ek denetimler: önerilen sözde kod, silme maliyeti, yalıtık düğüm maliyeti, döngüyü çalışırken yakalama, tahtadaki alternatif seçimler
import sys, random, itertools
from collections import deque
sys.stdout.reconfigure(encoding='utf-8')
random.seed(16)

adj={'a':'bc','b':'acd','c':'abe','d':'bef','e':'cdf','f':'de'}
adj={k:list(v) for k,v in adj.items()}

# 1) Önerilen BFS sözde kodu (kuyruğa koyarken uzaklık yazılır): tablo olarak iz
uz={'a':0}; eb={'a':None}; k=deque(['a'])
print('adim | acilan | kuyruga giren | kuyruk')
adim=0
while k:
    u=k.popleft(); adim+=1; yeni=[]
    for v in adj[u]:
        if v not in uz: uz[v]=uz[u]+1; eb[v]=u; k.append(v); yeni.append(v)
    print(adim,'|',u,'|',','.join(yeni) or '-','|',','.join(f'{x}({uz[x]})' for x in k) or 'bos')
print(uz, eb)
yol=[];x='f'
while x: yol.append(x); x=eb[x]
print('f yolu', '→'.join(reversed(yol)))

# 2) Yönsüz kenar silmenin maliyeti: yaprak - merkez
n=1_000_000
merkez=list(range(1,n)); 
print('yildiz grafta 1 ile merkez arasindaki kenari sil: 1. listede en cok 1, merkez listesinde en cok', len(merkez), 'bakis')

# 3) Her aramada bütün uzaklıkları sonsuza kuran BFS ile tam dolaşma: yalıtık n düğüm
for n in (10,1000,100000):
    print('n',n,'her aramada yeniden kurma', n*n, '| bir kez kurma', n)

# 4) Döngüyü çalışırken yakalama (açık düğüm denetimi) ve yönsüz grafta ebeveyn tuzağı
def dongu_yonlu(g):
    durum={v:0 for v in g}; eb={}
    def z(u):
        durum[u]=1
        for v in g[u]:
            if durum[v]==1:
                y=[v,u]; x=u
                while x!=v: x=eb[x]; y.append(x)
                return list(reversed(y))
            if durum[v]==0:
                eb[v]=u; r=z(v)
                if r: return r
        durum[u]=2
    for s in g:
        if durum[s]==0:
            r=z(s)
            if r: return r
dag={'a':'cd','b':'d','c':'e','d':'ef','e':'g','f':'g','g':''}
dag={k:list(v) for k,v in dag.items()}
print('DAG', dongu_yonlu(dag))
d2={k:list(v) for k,v in dag.items()}; d2['g']=['a']
print('g→a eklenince bulunan dongu', dongu_yonlu(d2))
# yalnız "görülmüş mü" diye bakan yanlış denetim: DAG'da yanlış alarm
def yanlis(g):
    g2=set(); alarm=[]
    def z(u):
        g2.add(u)
        for v in g[u]:
            if v in g2: alarm.append((u,v))
            else: z(v)
    for s in g:
        if s not in g2: z(s)
    return alarm
print('yalniz isarete bakmak DAG icin yanlis alarm:', yanlis(dag))

# 5) Rastgele yönlü graflarda: ters bitiş sırasında ihlal var <=> döngü var <=> giriş derecesi yöntemi düğüm bırakıyor
def ters_bitis(g):
    gor=set(); bit=[]
    def z(u):
        gor.add(u)
        for v in g[u]:
            if v not in gor: z(v)
        bit.append(u)
    for s in g:
        if s not in gor: z(s)
    return bit[::-1]
def kahn(g):
    gd={v:0 for v in g}
    for u in g:
        for v in g[u]: gd[v]+=1
    q=deque(v for v in g if gd[v]==0); o=[]
    while q:
        u=q.popleft(); o.append(u)
        for v in g[u]:
            gd[v]-=1
            if gd[v]==0: q.append(v)
    return o
uyum=0; dongulu=0; T=20000
for _ in range(T):
    n=random.randint(2,7); p=random.choice([.1,.2,.3,.4])
    g={i:[j for j in range(n) if j!=i and random.random()<p] for i in range(n)}
    o=ters_bitis(g); poz={v:i for i,v in enumerate(o)}
    ihlal=any(poz[u]>poz[v] for u in g for v in g[u])
    kd=dongu_yonlu(g) is not None
    kh=len(kahn(g))<n
    # kaba kuvvet: erişilebilirlikle döngü
    er={u:set(g[u]) for u in g}
    for k_ in g:
        for u in g:
            if k_ in er[u]: er[u]|=er[k_]
    kk=any(u in er[u] for u in g)
    assert ihlal==kd==kh==kk
    uyum+=1; dongulu+=kk
print('rastgele yonlu graf', T, 'dongulu', dongulu, 'dort yontem ayni sonuc', uyum)

# 6) Kahn'ın yazıdaki graf üzerindeki izi
gd={v:0 for v in dag}
for u in dag:
    for v in dag[u]: gd[v]+=1
q=deque(v for v in dag if gd[v]==0); print('baslangic giris dereceleri',gd,'kuyruk',list(q))
while q:
    u=q.popleft()
    for v in dag[u]:
        gd[v]-=1
        if gd[v]==0: q.append(v)
    print('cikan',u,'dereceler',gd,'kuyruk',list(q))

# 7) Gezi bir bileşeni tam bulur: rastgele yönsüz graflarda her aramanın kümesi = bağlı bileşen (kaba kuvvet)
def tam(g):
    gor=set(); par=[]
    for s in g:
        if s in gor: continue
        k=deque([s]); gor.add(s); b=[s]
        while k:
            u=k.popleft()
            for v in g[u]:
                if v not in gor: gor.add(v); b.append(v); k.append(v)
        par.append(frozenset(b))
    return set(par)
ok=0
for _ in range(5000):
    n=random.randint(1,8); p=random.choice([.05,.15,.3])
    g={i:[] for i in range(n)}
    for i in range(n):
        for j in range(i+1,n):
            if random.random()<p: g[i].append(j); g[j].append(i)
    er={u:{u}|set(g[u]) for u in g}
    for k_ in g:
        for u in g:
            if k_ in er[u]: er[u]|=er[k_]
    assert tam(g)=={frozenset(er[u]) for u in g}; ok+=1
print('bilesen denetimi', ok)
# 8) yarım matris
V=10**6; print('ust ucgen GB', V*(V-1)/2/8/1e9)
