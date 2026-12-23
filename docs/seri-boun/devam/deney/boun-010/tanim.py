import sys
sys.stdout.reconfigure(encoding='utf-8')
# "k islemden olusan HERHANGI bir dizinin toplami <= k*T" iddiasi: dolu yapidan baslayan kisa diziler
for n in (8,16,1024,2**20):
    # n dolu kapasite; k ekleme
    for k in (1,2,3):
        cap=n; sz=n; top=0
        for _ in range(k):
            if sz==cap: top+=sz; cap*=2
            sz+=1; top+=1
        print("dolu",n,"k",k,"toplam",top,"islem basina",round(top/k,2), end=" | ")
    print()
# bos yapidan baslayinca
cap=1; sz=0; top=0; enk=0
for k in range(1,100001):
    if sz==cap: top+=sz; cap*=2
    sz+=1; top+=1; enk=max(enk,top/k)
print("bos yapidan: en yuksek islem basina",enk)
# parantez eslestirme izi
def dengeli(s):
    y=[]; es={')':'(',']':'['}; iz=[]
    for c in s:
        if c in '([': y.append(c); iz.append((c,"koy",''.join(y)))
        else:
            if not y or y[-1]!=es[c]: iz.append((c,"uyusmaz, tepe:",y[-1] if y else 'bos')); return False,iz
            y.pop(); iz.append((c,"al",''.join(y)))
    return not y,iz
for s in ("([])","([)]","(()"): print(s,dengeli(s))
print("sayac yontemi ([)] icin: her tur icin acilan=kapanan ->","([)]".count('(')=="([)]".count(')') and "([)]".count('[')=="([)]".count(']'))
