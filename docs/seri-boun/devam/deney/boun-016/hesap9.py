# Önerilen iki yığın tarifi, sözde kod ve ispat sorusu: rastgele graflarda sınama
import random, sys
sys.stdout.reconfigure(encoding="utf-8"); sys.setrecursionlimit(10000)
def ozyineli(L,s):
    P={s:None}; on=[]; bit=[]
    def d(u):
        on.append(u)
        for v in L[u]:
            if v not in P: P[v]=u; d(v)
        bit.append(u)
    d(s); return on,bit,P
def cift(L,s):                       # yığında (düğüm, sıradaki komşu)
    P={s:None}; on=[s]; bit=[]; Y=[(s,0)]
    while Y:
        u,i=Y.pop()
        while i<len(L[u]) and L[u][i] in P: i+=1
        if i==len(L[u]): bit.append(u)
        else:
            v=L[u][i]; Y.append((u,i+1)); P[v]=u; on.append(v); Y.append((v,0))
    return on,bit,P
def cikista(L,s):                    # işaret yığından alırken, komşular ters sırayla
    P={}; on=[]; Y=[(s,None)]
    while Y:
        u,p=Y.pop()
        if u in P: continue
        P[u]=p; on.append(u)
        for v in reversed(L[u]):
            if v not in P: Y.append((v,u))
    return on,P
def giriste(L,s):                    # kuyruğu yığınla değiştir, görünce işaretle
    P={s:None}; on=[]; Y=[s]
    while Y:
        u=Y.pop(); on.append(u)
        for v in L[u]:
            if v not in P: P[v]=u; Y.append(v)
    return on,P
random.seed(16); say=0; fark=0; N=20000
for _ in range(N):
    n=random.randint(2,9); L={i:[] for i in range(n)}
    for a in range(n):
        for b in range(a):
            if random.random()<.4: L[a].append(b); L[b].append(a)
    for x in L.values(): random.shuffle(x)
    on,bit,P=ozyineli(L,0)
    assert cift(L,0)==(on,bit,P); assert cikista(L,0)==(on,P); say+=1
    fark+= giriste(L,0)[1]!=P
print("iki tarif özyinelemeyle aynı:",say,"/",N,"| görünce işaretleyen yığının ağacı farklı:",fark)
G={"a":"bc","b":"acd","c":"abe","d":"bef","e":"cdf","f":"de"}; G={k:list(v) for k,v in G.items()}
print("özyineli",ozyineli(G,"a")[:2]); print("görünce işaret",giriste(G,"a"))
# döngüsüz yönlü grafta girişi olmayan düğüm; girişi olmayan düğüm yoksa döngü
def donguvar(n,E):
    r={i:0 for i in range(n)}
    for a,b in E: r[b]+=1
    k=[i for i in r if r[i]==0]; c=0
    while k:
        u=k.pop(); c+=1
        for a,b in E:
            if a==u:
                r[b]-=1
                if r[b]==0:k.append(b)
    return c<n
kotu=0; dag=0
for _ in range(20000):
    n=random.randint(1,7); E=[(a,b) for a in range(n) for b in range(n) if a!=b and random.random()<.2]
    if not donguvar(n,E):
        dag+=1; kotu+= all(any(b==i for _,b in E) for i in range(n))
print("döngüsüz",dag,"| girişsiz düğümü olmayan döngüsüz graf:",kotu)
print("yoğunluk 1000/400000:",400000/(1000*999/2),"| matris bayt",1000*1000/8,"| liste bayt",(2*400000)*4, "+ liste başları", 1000*4)
