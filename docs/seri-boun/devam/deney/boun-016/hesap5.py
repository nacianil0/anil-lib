# -*- coding: utf-8 -*-
import sys, itertools, math, random, time
from collections import deque
sys.stdout.reconfigure(encoding='utf-8')
print(sys.version)
# 1) isaret ne zaman konur: kuyruga koyarken / cikarirken
def bfs_push(A,s):
    seen={s};q=deque([s]);enq=1;mx=1
    while q:
        u=q.popleft()
        for v in A[u]:
            if v not in seen: seen.add(v);q.append(v);enq+=1
        mx=max(mx,len(q))
    return enq,mx
def bfs_pop(A,s):
    seen=set();q=deque([s]);enq=1;mx=1;scan=0
    while q:
        u=q.popleft()
        if u in seen: continue
        seen.add(u)
        for v in A[u]:
            scan+=1
            if v not in seen: q.append(v);enq+=1
        mx=max(mx,len(q))
    return enq,mx
def bfs_pop_noguard(A,s,limit=10**6):
    # cikarirken isaretle ama cikan dugumun isaretli olup olmadigina bakma
    seen=set();q=deque([s]);deq=0
    while q and deq<limit:
        u=q.popleft();deq+=1;seen.add(u)
        for v in A[u]:
            if v not in seen: q.append(v)
    return deq
adj = {k:list(v) for k,v in {'a':'bc','b':'acd','c':'abe','d':'bef','e':'cdf','f':'de'}.items()}
print('yazidaki graf: koyarken',bfs_push(adj,'a'),'cikarirken',bfs_pop(adj,'a'),'cikarirken+denetimsiz cikis sayisi',bfs_pop_noguard(adj,'a'))
for n in (10,100,1000):
    K={i:[j for j in range(n) if j!=i] for i in range(n)}
    print('K',n,'koyarken (konan, en uzun kuyruk)',bfs_push(K,0),'cikarirken',bfs_pop(K,0),'kenar',n*(n-1)//2)
# katmanli tam graf: denetimsiz surum patlar mi
def layered(k,w):
    A={};L=[[ (i,j) for j in range(w)] for i in range(k)]
    A['s']=list(L[0])
    for i in range(k):
        for x in L[i]: A[x]=list(L[i+1]) if i+1<k else []
    return A
for k in (3,6,9): print('katman',k,'x3: koyarken',bfs_push(layered(k,3),'s')[0],'cikarirken-denetimsiz',bfs_pop_noguard(layered(k,3),'s'),'cikarirken-denetimli konan',bfs_pop(layered(k,3),'s')[0])

# 2) en uzun kuyruk ile en genis katman
def bfs_layers(A,s):
    d={s:0};q=deque([s]);mx=1
    while q:
        u=q.popleft()
        for v in A[u]:
            if v not in d: d[v]=d[u]+1;q.append(v)
        mx=max(mx,len(q))
    from collections import Counter
    return mx,max(Counter(d.values()).values())
T={'r':['x1','x2','x3'],'x1':['r','y1','y2','y3'],'x2':['r'],'x3':['r'],'y1':['x1'],'y2':['x1'],'y3':['x1']}
print('kucuk agac: en uzun kuyruk, en genis katman',bfs_layers(T,'r'))
def star2(k):
    A={'r':[f'x{i}' for i in range(k)]}
    for i in range(k): A[f'x{i}']=['r']
    A['x0']+= [f'y{i}' for i in range(k)]
    for i in range(k): A[f'y{i}']=['x0']
    return A
for k in (3,10,1000): print('k',k,bfs_layers(star2(k),'r'))

# 3) isaret unutulursa: tek kenarli yonsuz graf
two={'u':['v'],'v':['u']}
def nomark_bfs(A,s,limit):
    q=deque([s]);c=0
    while q and c<limit:
        u=q.popleft();c+=1;q.extend(A[u])
    return c,len(q)
print('tek kenar, isaretsiz BFS 1000 adimda bitti mi',nomark_bfs(two,'u',1000))
def nomark_dfs(A,s):
    n=[0]
    def z(u):
        n[0]+=1
        for v in A[u]: z(v)
    try: z(s);return ('bitti',n[0])
    except RecursionError: return ('RecursionError',n[0])
print('tek kenar, isaretsiz ozyinelemeli DFS',nomark_dfs(two,'u'))
# yonlu dongusuz grafta isaretsiz: elmas zinciri
def diamond(k):
    A={}
    for i in range(k): A[f'n{i}']=[f'l{i}',f'r{i}'];A[f'l{i}']=[f'n{i+1}'];A[f'r{i}']=[f'n{i+1}']
    A[f'n{k}']=[]
    return A
for k in (1,5,10,18):
    A=diamond(k);print('elmas zinciri k',k,'dugum',len(A),'kenar',sum(map(len,A.values())),'isaretsiz ziyaret',nomark_dfs(A,'n0'), '3*2^k... ')
# 4) ozyineleme derinligi
def path(n): return {i:[j for j in (i-1,i+1) if 0<=j<n] for i in range(n)}
def rdfs(A,s):
    seen=set()
    def z(u):
        seen.add(u)
        for v in A[u]:
            if v not in seen: z(v)
    z(s);return len(seen)
print('varsayilan sinir',sys.getrecursionlimit())
for n in (900,1000,2000):
    try: print('zincir',n,rdfs(path(n),0))
    except RecursionError as e: print('zincir',n,'RecursionError',e)
def idfs(A,s):
    seen={s};st=[(s,iter(A[s]))];mx=1
    while st:
        u,it=st[-1]
        for v in it:
            if v not in seen: seen.add(v);st.append((v,iter(A[v])));mx=max(mx,len(st));break
        else: st.pop()
    return len(seen),mx
print('zincir 1e6, acik yigin',idfs(path(10**6),0))
print('zincir 1e6, BFS en uzun kuyruk',bfs_push(path(10**6),0))
# 5) agirlikli karsi ornek
W={'s':{'a':10,'b':1},'b':{'a':1},'a':{}}
print('kenar sayisiyla a:',bfs_push({u:list(W[u]) for u in W},'s'),'dogrudan 10; s-b-a',W['s']['b']+W['b']['a'])
# 6) kuyrukta en cok iki ardisik katman, katman i hepsi i+1 den once: rastgele grafta denetle
bad=0;chk=0
for _ in range(3000):
    n=random.randint(1,12);A={i:[] for i in range(n)}
    for u,v in itertools.combinations(range(n),2):
        if random.random()<0.25: A[u].append(v);A[v].append(u)
    d={0:0};q=deque([0]);last=0
    while q:
        ds=[d[x] for x in q]
        chk+=1
        if ds!=sorted(ds) or ds[-1]-ds[0]>1: bad+=1
        u=q.popleft()
        if d[u]<last: bad+=1
        last=d[u]
        for v in A[u]:
            if v not in d: d[v]=d[u]+1;q.append(v)
print('kuyruk degismezi denetimi',chk,'ihlal',bad)
# 7) "sondan bir onceki dugum i-1 uzaklikta": yol uzunlugu i ama en kisa degilse yanlis
P=['a','b','c','e','d','f'];from functools import reduce
d={'a':0,'b':1,'c':1,'d':2,'e':2,'f':3}
print('a..f 5 uzunluklu yol',P,'sondan bir onceki',P[-2],'uzakligi',d[P[-2]],'yol uzunlugu-1 =',len(P)-2)
# 8) yanlis "ispat": tek adimlik arama
def onestep(A,s): return {s}|set(A[s])
seen=set();parts=[]
for u in adj:
    if u not in seen: c=onestep(adj,u)-seen;parts.append(sorted(c));seen|=c
print('tek adimlik aramayla "bilesenler"',parts,'(graf bagli, tek bilesen olmali)')
