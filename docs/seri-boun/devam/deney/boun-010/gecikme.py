import sys,time,statistics as st,gc
sys.stdout.reconfigure(encoding='utf-8')
gc.disable()
for deneme in range(3):
    N=3_000_000; sure=[0.0]*N; buyudu=bytearray(N); l=[]; pc=time.perf_counter; gs=sys.getsizeof
    onceki=gs(l)
    for i in range(N):
        t=pc(); l.append(None); d=pc()-t
        sure[i]=d; s=gs(l)
        if s!=onceki: buyudu[i]=1; onceki=s
    sira=sorted(range(N),key=lambda i:-sure[i])[:6]
    print("ortanca ns %.0f | en uzun: "%(st.median(sure)*1e9),[(i+1,round(sure[i]*1e3,2),"buyutme" if buyudu[i] else "-") for i in sira],"| buyutme sayisi",sum(buyudu))
