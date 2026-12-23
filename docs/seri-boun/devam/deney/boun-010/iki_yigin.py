import random
from collections import deque
class IkiYigin:
    def __init__(s, bozuk=False): s.g=[]; s.c=[]; s.is_=0; s.bozuk=bozuk; s.enk=0
    def ekle(s,x): s.g.append(x); s.is_+=1
    def al(s):
        t=s.is_
        if s.bozuk or not s.c:
            while s.g: s.c.append(s.g.pop()); s.is_+=2
        if not s.c: raise IndexError("bos kuyruk")
        x=s.c.pop(); s.is_+=1
        s.enk=max(s.enk,s.is_-t)
        return x
# metindeki izleme
for b in (False,True):
    q=IkiYigin(b); q.ekle(1); q.ekle(2); a=q.al(); q.ekle(3); 
    print("bozuk" if b else "dogru","ilk alma",a,"cikis",q.c,"giris",q.g,"ikinci alma",q.al())
# rastgele karsilastirma + 4n siniri
random.seed(3); enb=0
for t in range(400):
    q=IkiYigin(); d=deque(); n=0
    for i in range(2000):
        if random.random()<0.55 or not d:
            q.ekle(i); d.append(i); n+=1
        else:
            assert q.al()==d.popleft()
        enb=max(enb,q.is_/n)
        assert q.is_<=4*n
print("FIFO ile ayni, toplam is<=4n; en yuksek is/n",enb)
q=IkiYigin()
N=1000
for i in range(N): q.ekle(i)
q.al(); print("1000 eklemeden sonra ilk almanin tek basina isi:",q.enk)
try:
    IkiYigin().al()
except IndexError as e: print("iki yigin da bosken alma ->",e)
