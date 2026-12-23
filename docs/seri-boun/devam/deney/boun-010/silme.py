import sys
sys.stdout.reconfigure(encoding='utf-8')
class D:
    def __init__(s,x,n=None): s.x=x; s.next=n
def kur(xs):
    b=None
    for x in reversed(xs): b=D(x,b)
    return b
def yaz(b):
    o=[]
    while b: o.append(b.x); b=b.next
    return o
# 1) onceki dugum bilinmeden sabit zamanda oge silme: sonrakini kopyala, atla
b=kur([1,2,3,4]); d2=b.next; d3=d2.next   # disaridan 3'un dugumunu de tutan biri var
d2.x=d2.next.x; d2.next=d2.next.next
print("2'nin dugumu verildi, onceki yok ->",yaz(b),"| disaridaki 'd3' hala listede mi:", any(True for _ in [0]) and (lambda c: c)(None) is not None)
c=b; icinde=False
while c:
    if c is d3: icinde=True
    c=c.next
print("d3 dugumu listede mi:",icinde,"(3 ogesi artik d2 dugumunde)")
# 2) son dugumde islemez
son=b
while son.next: son=son.next
try:
    son.x=son.next.x
except AttributeError as e: print("son dugumde ->",type(e).__name__, "kopyalanacak sonraki yok")
# 3) basa ekleme: atama sirasi
b=kur([1,2,3]); y=D(0); y.next=b; b=y; print("dogru sira (once next, sonra bas):",yaz(b))
b=kur([1,2,3]); y=D(0); b=y; y.next=None; print("once bas yazilirsa eski listenin adresi kaybolur:",yaz(b))
# 4) dizide sira onemsizse silme: son ogeyi bosluga tasi
a=list("ABCDEF"); i=1; a[i]=a[-1]; a.pop(); print("B silindi, sira korunmadi:",a)
# 5) dizide ortaya ekleme: dolu 8 hucre
a=["x%d"%k for k in range(8)]; i=4
print("8 dolu hucre, indis 4'e ekleme icin kayacak ogeler:",a[i:],"-> x7 icin 9. hucre (adres",1000+8*4,") gerekir")
