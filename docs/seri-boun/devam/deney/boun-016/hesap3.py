# -*- coding: utf-8 -*-
import sys, math
sys.stdout.reconfigure(encoding='utf-8')
V=10**6;E=10**7
print('ortalama derece',2*E/V)
print('matris hucre',V*V,'bit->bayt',V*V/8,'GB(10^9)',V*V/8/1e9,'GiB',V*V/8/2**30)
print('bayt hucre: TB',V*V/1e12)
gir=V+2*E;print('liste girdi',gir)
for b in (4,8): print(f'{b} bayt girdi -> MB',gir*b/1e6,'oran (bit matris / liste)',V*V/8/(gir*b))
print('ust sinir C(V,2)',V*(V-1)//2,'yogunluk',E/(V*(V-1)/2),'dolu hucre orani',2*E/(V*V))
print('dolasma orani',V*V/gir)
print('1e9 islem/s: matris sn',V*V/1e9,'dk',V*V/1e9/60,'liste sn',gir/1e9)
# bit matris hangi yogunlukta listeyi yer olarak gecer? V^2/8 < 4*(V+2E)
for V in (10**3,10**4,10**6):
    # 4-bayt girdi: V^2/8 = 4V+8E -> E=(V^2/8-4V)/8
    Eb=(V*V/8-4*V)/8; print('V',V,'esik E',Eb,'yogunluk esigi',Eb/(V*(V-1)/2),'ort derece',2*Eb/V)
# her dugume yol sakla: zincirde toplam
n=6;print('zincirde yollarin toplam uzunlugu n(n-1)/2:',[ (n,n*(n-1)//2) for n in (10,1000,10**6)])
