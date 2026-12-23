# Gelisler zamana yayilinca round-robin (dilim->0) ile STCF'nin ortalama donus orani 2'yi asar mi?
import random
def ps(w):
    w=sorted(w,key=lambda x:x[0]); n=len(w); t=0.0; i=0; k={}; top=0.0
    while i<n or k:
        if not k: t=max(t,w[i][0]); k[i]=float(w[i][1]); i+=1; continue
        m=len(k); j=min(k,key=lambda a:k[a]); dt=k[j]*m
        if i<n and w[i][0]<=t+dt:
            d=(w[i][0]-t)/m; t=w[i][0]
            for a in k: k[a]-=d
            for a in [a for a in k if k[a]<=1e-9]: top+=t-w[a][0]; del k[a]
            k[i]=float(w[i][1]); i+=1
        else:
            t+=dt; d=k[j]
            for a in k: k[a]-=d
            for a in [a for a in k if k[a]<=1e-9]: top+=t-w[a][0]; del k[a]
    return top/n
def srpt(w):
    w=sorted(w,key=lambda x:x[0]); n=len(w); t=0.0; i=0; k={}; top=0.0
    while i<n or k:
        if not k: t=max(t,w[i][0])
        while i<n and w[i][0]<=t+1e-12: k[i]=float(w[i][1]); i+=1
        j=min(k,key=lambda a:k[a]); s=w[i][0] if i<n else float("inf"); d=min(k[j],s-t); t+=d; k[j]-=d
        if k[j]<=1e-9: top+=t-w[j][0]; del k[j]
    return top/n
for K,T in ((1,10),(1,100),(1,1000),(1,3000),(3,1000)):
    w=[(0,1.0)]*K+[(float(i),1.0) for i in range(T)]          # t=0'da K+1 birimlik is, sonra her birimde bir birimlik is
    a,b=ps(w),srpt(w); print(f"  t=0'da {K+1} is + her birimde 1 birimlik is, toplam {len(w)}: RR {a:.3f}  STCF {b:.3f}  oran {a/b:.2f}")
random.seed(3); en=0
for _ in range(60000):
    n=random.randint(2,8); w=[(random.randint(0,8),random.randint(1,8)) for _ in range(n)]; o=ps(w)/srpt(w)
    if o>en: en=o; k=w
print("  rastgele, kucuk: en buyuk oran",round(en,3),sorted(k))
