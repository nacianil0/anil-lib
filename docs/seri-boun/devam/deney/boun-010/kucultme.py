import random
from fractions import Fraction
from dinamik_sinif import DD
# yarida kucultme: 8 kapasite, dolu; ekle-sil donusumu
d=DD(shrink=Fraction(1,2)); 
for _ in range(8): d.push()
print("basta n,cap:",d.n,d.cap)
k0=d.copies; iz=[]
for i in range(6):
    k=d.copies
    (d.push if i%2==0 else d.pop)()
    iz.append(("ekle" if i%2==0 else "sil", "kopya",d.copies-k,"n",d.n,"cap",d.cap))
print("yarida kucultme izi:"); [print("  ",x) for x in iz]
# ayni donusum, buyuk n
for n in (8,1024,2**16):
    for esik,ad in ((Fraction(1,2),"1/2"),(Fraction(1,4),"1/4")):
        d=DD(shrink=esik)
        for _ in range(n): d.push()
        k=d.copies; m=2000
        for i in range(m): (d.push if i%2==0 else d.pop)()
        print("n",n,"esik",ad,"2000 donusumlu islemde kopya",d.copies-k,"islem basina",(d.copies-k)/m)
# ceyrekte kucultme: en kotu rastgele + dusmanca dizi, toplam maliyet / islem sayisi
enk=0
random.seed(1)
for t in range(300):
    d=DD(shrink=Fraction(1,4)); m=0
    p=random.random()
    for i in range(3000):
        if d.n==0 or random.random()<p: d.push()
        else: d.pop()
        m+=1
        o=(m+d.copies)/m
        if o>enk: enk=o
        if i%200==0: p=random.random()
print("ceyrek esik, rastgele: en yuksek (islem+kopya)/islem",round(enk,4))
# bos hucre ust sinirlari
d=DD()  # yalniz ekleme
for _ in range(200000): d.push()
print("yalniz ekleme: en buyuk bos/n",float(d.maxboskat),"yer(n,cap)",d.yer)
d=DD(shrink=Fraction(1,4))
for _ in range(2**15+1): d.push()
while d.n>1: d.pop()
print("ceyrekte kucultme: en buyuk bos/n",float(d.maxboskat),"yer(n,cap)",d.yer)
# kucultmesiz: hepsini sil
d=DD()
for _ in range(1025): d.push()
while d.n>1: d.pop()
print("hic kucultme yok, 1025 ekle 1024 sil: n",d.n,"cap",d.cap,"bos",d.cap-d.n)
# yeniden boyutlandirmadan sonra bir sonrakine kac ucuz islem gerekir (ceyrek esik)
for cap in (16,64,1024):
    n=cap//2   # kuculttukten ya da (yaklasik) buyuttukten sonra
    print("cap",cap,"n",n,"buyumeye ekleme:",cap-n+1,"kuculmeye silme:",n-cap//4)
