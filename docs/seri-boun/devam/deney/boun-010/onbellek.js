// Ayni n ogeyi sirayla gezmek ile dagilmis dugumleri "sonraki" ile kovalamak
function karistir(n){ const p=new Int32Array(n); for(let i=0;i<n;i++)p[i]=i; let s=12345; for(let i=n-1;i>0;i--){ s=(Math.imul(s,1103515245)+12345)>>>0; const j=s%(i+1); const t=p[i];p[i]=p[j];p[j]=t;} return p; }
function dizi(a){ let t=0; for(let i=0;i<a.length;i++) t=(t+a[i])|0; return t; }
function liste(v,nx,bas){ let t=0,i=bas; while(i>=0){ t=(t+v[i])|0; i=nx[i]; } return t; }
for(const n of [10000,1000000,10000000]){
  const v=new Int32Array(n); for(let i=0;i<n;i++) v[i]=i&1023;
  const p=karistir(n); const nx=new Int32Array(n); for(let i=0;i<n-1;i++) nx[p[i]]=p[i+1]; nx[p[n-1]]=-1;
  const sirali=new Int32Array(n); for(let i=0;i<n-1;i++) sirali[i]=i+1; sirali[n-1]=-1;
  dizi(v); liste(v,nx,p[0]); liste(v,sirali,0);
  const olc=(f)=>{ let en=1e9; for(let k=0;k<5;k++){ const t=process.hrtime.bigint(); f(); const d=Number(process.hrtime.bigint()-t)/n; if(d<en) en=d;} return en; };
  const a=olc(()=>dizi(v)), b=olc(()=>liste(v,sirali,0)), c=olc(()=>liste(v,nx,p[0]));
  console.log(`n=${n}: dizi ${a.toFixed(2)} ns/oge, sirali yerlesmis liste ${b.toFixed(2)}, dagilmis liste ${c.toFixed(2)} ns/oge, oran ${(c/a).toFixed(1)}`);
}
