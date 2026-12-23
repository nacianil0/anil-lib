# Dairesel tampon: iki indisle dolu/bos ayrimi
class DT:
    def __init__(s,m): s.a=[None]*m; s.m=m; s.bas=0; s.son=0
    def ekle(s,x): s.a[s.son]=x; s.son=(s.son+1)%s.m
    def al(s): x=s.a[s.bas]; s.bas=(s.bas+1)%s.m; return x
t=DT(4)
print("bos: bas,son =",t.bas,t.son)
for x in "ABCD": t.ekle(x)
print("4 ekleme sonrasi (dolu): bas,son =",t.bas,t.son,"-> bosla ayni")
t=DT(4)
for x in "ABC": t.ekle(x)
print("A,B,C eklendi",t.a,"bas",t.bas,"son",t.son)
print("al",t.al(),"al",t.al(),"bas",t.bas)
t.ekle("D"); t.ekle("E"); print("D,E eklendi",t.a,"bas",t.bas,"son",t.son)
print("sirayla al:",t.al(),t.al(),t.al(),"bas",t.bas,"son",t.son)
