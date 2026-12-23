# -*- coding: utf-8 -*-
import sys, itertools, math
from collections import deque
sys.stdout.reconfigure(encoding='utf-8')
G={u:[] for u in 'abcdefg'}
edges=[('a','c'),('a','d'),('b','d'),('c','e'),('d','e'),('d','f'),('e','g'),('f','g')]
for u,v in edges: G[u].append(v)
def full_dfs(G,order=None,log=False):
    seen=set();fin=[];start=[];par={}
    def z(u):
        seen.add(u);start.append(u)
        for v in G[u]:
            if v not in seen: par[v]=u;z(v)
        fin.append(u)
    roots=[]
    for u in (order or list(G)):
        if u not in seen: roots.append(u);par[u]=None;z(u)
    return start,fin,roots,par
st,fin,roots,par=full_dfs(G);rev=fin[::-1]
pos={u:i for i,u in enumerate(rev)}
print('ziyaret',st,'bitis',fin,'ters',rev,'kokler',roots)
print('kenar denetimi',[(u+'->'+v,pos[u]+1,pos[v]+1,pos[u]<pos[v]) for u,v in edges])
G2={u:list(v) for u,v in G.items()};G2['g'].append('a')
st2,fin2,_,_=full_dfs(G2);rev2=fin2[::-1];pos2={u:i for i,u in enumerate(rev2)}
print('g->a eklenince bitis',fin2,'ters',rev2,'ihlal',[(u,v) for u in G2 for v in G2[u] if pos2[u]>pos2[v]])
# butun topolojik siralamalar
cnt=0;ex=[]
for p in itertools.permutations('abcdefg'):
    q={u:i for i,u in enumerate(p)}
    if all(q[u]<q[v] for u,v in edges): cnt+=1;ex.append(''.join(p))
print('topolojik siralama sayisi',cnt,ex)
# on sira (ziyaret sirasi) topolojik mi? ters ziyaret?
q={u:i for i,u in enumerate(st)};print('ziyaret (on) sirasi topolojik mi',all(q[u]<q[v] for u,v in edges),[(u,v) for u,v in edges if q[u]>q[v]])
# ters graf, duz DFS on sirasi vb.
# Kahn
indeg={u:0 for u in G}
for u,v in edges: indeg[v]+=1
print('giren derece',indeg)
dq=deque([u for u in G if indeg[u]==0]);out=[]
while dq:
    u=dq.popleft();out.append(u)
    for v in G[u]:
        indeg[v]-=1
        if indeg[v]==0:dq.append(v)
print('Kahn',out)
q={u:i for i,u in enumerate(out)};print('Kahn dogru mu',all(q[u]<q[v] for u,v in edges))
indeg={u:0 for u in G2}
for u in G2:
    for v in G2[u]: indeg[v]+=1
dq=deque([u for u in G2 if indeg[u]==0]);out=[]
while dq:
    u=dq.popleft();out.append(u)
    for v in G2[u]:
        indeg[v]-=1
        if indeg[v]==0:dq.append(v)
print('Kahn g->a ile',out,'kalan',[u for u in G2 if u not in out])
# yigin + koyarken isaretle ile elde edilen siranin tersi (yaygin yanlis)
def stack_push(G,order):
    seen=set();popo=[]
    for s in order:
        if s in seen: continue
        seen.add(s);S=[s]
        while S:
            u=S.pop();popo.append(u)
            for v in G[u]:
                if v not in seen: seen.add(v);S.append(v)
    return popo
po=stack_push(G,list(G));q={u:i for i,u in enumerate(po)}
print('yigin, koyarken isaretle; cikis sirasi',po,'topolojik mi',all(q[u]<q[v] for u,v in edges),[(u,v) for u,v in edges if q[u]>q[v]])
# yalniz a'dan baslayan DFS yeterli mi
print("yalniz a'dan:",full_dfs({k:v for k,v in G.items()},order=['a'])[0])
# baska baslangic sirasi
for order in ('abcdefg','gfedcba','bacdefg','dabcefg'):
    f=full_dfs(G,order=list(order))[1][::-1];q={u:i for i,u in enumerate(f)}
    print('baslangic',order,'ters bitis',''.join(f),all(q[u]<q[v] for u,v in edges))
okk=all((lambda f:all(f.index(u)<f.index(v) for u,v in edges))(full_dfs(G,order=list(o))[1][::-1]) for o in itertools.permutations('abcdefg'))
print('5040 baslangic sirasinin hepsinde dogru',okk)

# Kosaraju: ikinci gecisin sirasi neden onemli
H={'x':['y'],'y':[]};HR={'x':[],'y':['x']}
_,fH,_,_=full_dfs(H)
def comps(R,order):
    seen=set();res=[]
    for s in order:
        if s in seen: continue
        S=[s];seen.add(s);c=[]
        while S:
            u=S.pop();c.append(u)
            for v in R[u]:
                if v not in seen: seen.add(v);S.append(v)
        res.append(sorted(c))
    return res
print('x->y: bitis',fH,'ters bitisle',comps(HR,fH[::-1]),'gelisiguzel (y once)',comps(HR,['y','x']))
# ayni DAG uzerinde
R={u:[] for u in G}
for u,v in edges: R[v].append(u)
print('yazidaki DAG, dogru sira',comps(R,rev),'| ters graf, g once',comps(R,list('gfedcba')))
# 2 dugumlu yonlu dongu
C={'x':['y'],'y':['x']};s,f,_,_=full_dfs(C);r=f[::-1];ps={u:i for i,u in enumerate(r)}
print('iki dugumlu yonlu dongu: ters bitis',r,'ihlal',[(u,v) for u in C for v in C[u] if ps[u]>ps[v]])
