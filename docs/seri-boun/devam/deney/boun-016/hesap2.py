# -*- coding: utf-8 -*-
import sys, itertools, math, random
from collections import deque, Counter
sys.stdout.reconfigure(encoding='utf-8')
adj = {k:list(v) for k,v in {'a':'bc','b':'acd','c':'abe','d':'bef','e':'cdf','f':'de'}.items()}
nodes='abcdef'
def bfs(adj,s):
    d={s:0};p={s:None};q=deque([s])
    while q:
        u=q.popleft()
        for v in adj[u]:
            if v not in d: d[v]=d[u]+1;p[v]=u;q.append(v)
    return d,p
def dfs(adj,s):
    p={s:None};dep={s:0}
    def z(u):
        for v in adj[u]:
            if v not in p: p[v]=u;dep[v]=dep[u]+1;z(v)
    z(s); return dep,p
te=lambda p:frozenset(frozenset((v,p[v])) for v in p if p[v])
perms=[list(itertools.permutations(adj[u])) for u in nodes]
tot=0; dist=set(); btrees=Counter(); dtrees=Counter(); fdep=Counter(); hdep=Counter(); same=0
for comb in itertools.product(*perms):
    a2={u:list(c) for u,c in zip(nodes,comb)}
    d,p=bfs(a2,'a'); dist.add(tuple(sorted(d.items()))); btrees[te(p)]+=1
    dep,pd=dfs(a2,'a'); dtrees[te(pd)]+=1; fdep[dep['f']]+=1; hdep[max(dep.values())]+=1
    if te(p)==te(pd): same+=1
    tot+=1
print('liste sirasi sayisi',tot,'=',math.prod(len(p) for p in perms))
print('farkli uzaklik tablosu',len(dist),'farkli BFS agaci',len(btrees),'farkli DFS agaci',len(dtrees))
print('f nin DFS derinligi dagilimi',dict(fdep),'agac yuksekligi',dict(hdep),'BFS agaci=DFS agaci olan sira',same)
print('BFS agaclari',[sorted(''.join(sorted(e)) for e in t) for t in btrees])

# DFS agaci = BFS agaci  <=>  graf agac (yonsuz, bagli). n<=6 butun etiketli graflar, butun kokler; liste sirasi alfabetik + rastgele
def connected(n,A):
    seen={0};st=[0]
    while st:
        u=st.pop()
        for v in A[u]:
            if v not in seen: seen.add(v);st.append(v)
    return len(seen)==n
viol=0;chk=0;trees=0
for n in range(1,6):
    pairs=list(itertools.combinations(range(n),2))
    for mask in range(1<<len(pairs)):
        A={i:[] for i in range(n)}
        m=0
        for i,(u,v) in enumerate(pairs):
            if mask>>i&1: A[u].append(v);A[v].append(u);m+=1
        if not connected(n,A): continue
        for s in range(n):
            for t in range(3):
                B={u:random.sample(A[u],len(A[u])) for u in A}
                C={u:random.sample(A[u],len(A[u])) for u in A}
                te2=lambda p:frozenset(frozenset((v,p[v])) for v in p if p[v] is not None)
                eq=te2(bfs(B,s)[1])==te2(dfs(C,s)[1])
                istree=(m==n-1)
                chk+=1
                if eq!=istree: viol+=1
print('BFS agaci=DFS agaci <=> graf agac; denenen',chk,'ihlal',viol)
