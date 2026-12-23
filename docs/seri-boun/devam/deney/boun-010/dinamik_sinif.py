from fractions import Fraction
class DD:
    def __init__(s, cap=1, shrink=None, shrink_to=2, grow=2):
        s.cap=cap; s.n=0; s.copies=0; s.resizes=[]; s.shrink=shrink; s.shrink_to=shrink_to; s.grow=grow; s.maxbos=0; s.maxboskat=0
    def resize(s,c):
        s.copies+=s.n; s.resizes.append((s.cap,c,s.n)); s.cap=c
    def izle(s):
        b=s.cap-s.n
        if s.n>0 and Fraction(b,s.n)>s.maxboskat: s.maxboskat=Fraction(b,s.n); s.yer=(s.n,s.cap)
    def push(s):
        if s.n==s.cap: s.resize(int(s.cap*s.grow) if int(s.cap*s.grow)>s.cap else s.cap+1)
        s.n+=1; s.izle()
    def pop(s):
        s.n-=1
        if s.shrink and s.cap>1 and Fraction(s.n,s.cap)<=s.shrink:
            s.resize(max(1,s.cap//s.shrink_to))
        s.izle()
