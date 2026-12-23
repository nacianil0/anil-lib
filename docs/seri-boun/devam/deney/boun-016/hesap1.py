# -*- coding: utf-8 -*-
import sys, itertools, math
from collections import deque
sys.stdout.reconfigure(encoding='utf-8')

adj = {'a':'bc','b':'acd','c':'abe','d':'bef','e':'cdf','f':'de'}
adj = {k:list(v) for k,v in adj.items()}
E = {frozenset((u,v)) for u in adj for v in adj[u]}
print('kenar', len(E), sorted(''.join(sorted(e)) for e in E))
print('simetrik', all(u in adj[v] for u in adj for v in adj[u]))
print('derece toplami', sum(len(v) for v in adj.values()))
nodes='abcdef'
M=[[1 if v in adj[u] else 0 for v in nodes] for u in nodes]
for u,r in zip(nodes,M): print(u,r)
print('dolu', sum(map(sum,M)), 'hucre', len(nodes)**2, 'kosegen', sum(M[i][i] for i in range(6)))

def bfs(adj,s):
    d={s:0};p={s:None};q=deque([s]);order=[];maxq=1
    while q:
        u=q.popleft();order.append(u)
        for v in adj[u]:
            if v not in d:
                d[v]=d[u]+1;p[v]=u;q.append(v)
        maxq=max(maxq,len(q))
    return d,p,order,maxq
def dfs(adj,s):
    p={s:None};dep={s:0};order=[];fin=[]
    def z(u):
        order.append(u)
        for v in adj[u]:
            if v not in p:
                p[v]=u;dep[v]=dep[u]+1;z(v)
        fin.append(u)
    z(s)
    return dep,p,order,fin
d,p,o,mq=bfs(adj,'a'); print('BFS d',d,'p',p,'sira',o,'maxq',mq)
dep,pd,od,fd=dfs(adj,'a'); print('DFS derinlik',dep,'p',pd,'sira',od,'bitis',fd)
te=lambda p:{frozenset((v,p[v])) for v in p if p[v]}
tb,td=te(p),te(pd)
f=lambda s:sorted(''.join(sorted(e)) for e in s)
print('BFS agac kenarlari',f(tb)); print('DFS agac kenarlari',f(td)); print('ortak',f(tb&td), len(tb&td),'/',len(tb))

# yigin surumleri
def stack_mark_on_push(adj,s,rev=False):
    p={s:None};dep={s:0};st=[s];order=[]
    while st:
        u=st.pop();order.append(u)
        for v in (reversed(adj[u]) if rev else adj[u]):
            if v not in p:
                p[v]=u;dep[v]=dep[u]+1;st.append(v)
    return dep,p,order
def stack_mark_on_pop(adj,s,rev=False):
    p={};dep={};st=[(None,s)];order=[];mx=1
    while st:
        mx=max(mx,len(st))
        q,u=st.pop()
        if u in p: continue
        p[u]=q;dep[u]=0 if q is None else dep[q]+1;order.append(u)
        for v in (reversed(adj[u]) if rev else adj[u]):
            if v not in p: st.append((u,v))
    return dep,p,order,mx
def stack_iter(adj,s):
    p={s:None};dep={s:0};order=[s];fin=[];st=[(s,iter(adj[s]))]
    while st:
        u,it=st[-1]
        for v in it:
            if v not in p:
                p[v]=u;dep[v]=dep[u]+1;order.append(v);st.append((v,iter(adj[v])));break
        else:
            fin.append(u);st.pop()
    return dep,p,order,fin
for rev in (False,True):
    dep1,p1,o1=stack_mark_on_push(adj,'a',rev)
    print('YIGIN, koyarken isaretle, ters=%s'%rev,'sira',o1,'derinlik',dep1,'agac',f(te(p1)))
for rev in (False,True):
    dep2,p2,o2,mx=stack_mark_on_pop(adj,'a',rev)
    print('YIGIN, alirken isaretle, ters=%s'%rev,'sira',o2,'derinlik',dep2,'agac',f(te(p2)),'max yigin',mx)
dep3,p3,o3,f3=stack_iter(adj,'a'); print('YIGIN, (dugum, siradaki komsu)','sira',o3,'derinlik',dep3,'bitis',f3, 'ozyinelemeyle ayni', (o3,f3,p3)==(od,fd,pd))

# DFS agaci ozelligi: yonsuz grafta agac disi her kenar ata-torun arasindadir
def anc(p,u,v):
    while v is not None:
        if v==u: return True
        v=p[v]
    return False
def dfs_like(adj,p):
    bad=[]
    for e in E:
        u,v=tuple(e)
        if not(anc(p,u,v) or anc(p,v,u)): bad.append(''.join(sorted(e)))
    return sorted(bad)
print('koyarken-isaretle agacinda ata-torun olmayan kenarlar',dfs_like(adj,stack_mark_on_push(adj,'a')[1]))
print('ters hali',dfs_like(adj,stack_mark_on_push(adj,'a',True)[1]))
print('ozyinelemeli DFS agacinda',dfs_like(adj,pd))
print('alirken-isaretle agacinda',dfs_like(adj,stack_mark_on_pop(adj,'a')[1]))
