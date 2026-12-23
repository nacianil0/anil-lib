import re,html,sys
sys.stdout.reconfigure(encoding="utf-8")
f=sys.argv[1]; a=int(sys.argv[2]) if len(sys.argv)>2 else 0; b=int(sys.argv[3]) if len(sys.argv)>3 else 8000
s=open(f,encoding='utf-8',errors='replace').read()
t=re.sub(r'(?s)<(script|style).*?</\1>','',s)
x=html.unescape(re.sub(r'\s+',' ',re.sub(r'(?s)<[^>]+>',' ',t)))
print(len(x)); print(x[a:b])
if '--links' in sys.argv:
    print('-----LINKS')
    for h,y in re.findall(r'(?s)<a[^>]*href="([^"]+)"[^>]*>(.*?)</a>',t):
        y=re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',y)).strip()
        print(h,'|',html.unescape(y))
