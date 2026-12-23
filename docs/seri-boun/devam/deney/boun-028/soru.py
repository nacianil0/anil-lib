from cizelge import fcfs, sjf, stcf, rr, yaz
def esit_var(w):
    # STCF/SJF secim aninda esitlik var mi (kaba denetim): kalanlari adim adim izle
    k={a:s for a,g,s in w}; g_={a:g for a,g,s in w}; t=0; es=[]
    while k:
        h=sorted((k[a],a) for a in k if g_[a]<=t)
        if not h: t+=1; continue
        if len(h)>1 and h[0][0]==h[1][0]: es.append((t,h[:2]))
        a=h[0][1]; k[a]-=1; t+=1
        if k[a]==0: del k[a]
    return es
for w in ([("A",0,6),("B",1,3),("C",2,8),("D",3,1)], [("A",0,9),("B",1,4),("C",2,7),("D",4,2)], [("A",0,8),("B",1,5),("C",3,2)]):
    print(w, "esitlik:", esit_var(w)[:3])
    yaz("FCFS",fcfs(w)); yaz("SJF",sjf(w)); yaz("STCF",stcf(w))
    for q in (1,2,3): 
        r=rr(w,q); yaz(f"RR q={q}",r)
    r=rr(w,2); print("   RR2:", " ".join(f"{a}{s}-{e}" for a,s,e in r["cizelge"]))
