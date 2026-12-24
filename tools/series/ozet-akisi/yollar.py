"""Özet akışının yolları; `yollar.cjs` ile aynı kural. Ayar: artifacts/ozet-akisi/ayar.json."""
import json, os, re

KOK = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../..")).replace("\\", "/")
_VARSAYILAN = f"{KOK}/artifacts/ozet-akisi"
try:
    _ayar = json.load(open(f"{_VARSAYILAN}/ayar.json", encoding="utf-8"))
except (OSError, ValueError):
    _ayar = {}
CALISMA = _ayar.get("calisma", _VARSAYILAN).replace("\\", "/")
KOPYA = _ayar.get("kopya", os.path.join(os.path.dirname(KOK), ".anil-lib-yazim")).replace("\\", "/")
TABAN = "c6948b1"
# `yollar.cjs` ile aynı: akış yalnız bu modelin yanıtını, al.py yalnız onun denetimini kabul eder.
MODEL = "claude-opus-5-6"
SERILER = {
    "ai": {"icerik": "series", "belge": "seri", "ad": "AI"},
    "boun": {"icerik": "series-boun", "belge": "seri-boun", "ad": "BOUN"},
    "guvenlik": {"icerik": "series-guvenlik", "belge": "seri-guvenlik", "ad": "GS"},
    "darbogaz": {"icerik": "series-darbogaz", "belge": "seri-darbogaz", "ad": "DB"},
}
AKIS = f"{KOK}/tools/series/ozet-akisi"


def no(seri, sira):
    return f"{seri}-{int(sira):03d}"


def devam(seri):
    return f"{KOK}/docs/{SERILER[seri]['belge']}/devam"


def _ilk(*yollar):
    return next((y for y in yollar if os.path.exists(y)), None)


def oku(yol):
    return json.load(open(yol, encoding="utf-8")) if yol else None


def harita(seri, sira):
    return oku(_ilk(f"{CALISMA}/harita/{no(seri, sira)}.json", f"{devam(seri)}/harita/{no(seri, sira)}.json"))


def terimler(seri, sira):
    """(açması istenen terimler, {yaslanabileceği terim: açan yazı}); `yollar.cjs` ile aynı kural."""
    d = (oku(_ilk(f"{CALISMA}/terim/{seri}.json", f"{devam(seri)}/terimler.json")) or {"yazilar": {}})["yazilar"]
    kok = f"{KOPYA}/content/{SERILER[seri]['icerik']}"
    onceki = {}
    for y in sorted(oku(f"{kok}/catalog.json")["articles"], key=lambda a: a["readingOrder"]):
        if y["readingOrder"] >= int(sira):
            break
        ozet = f"{kok}/ozetler/{y['slug']}.md"
        satir = next((s for s in open(ozet, encoding="utf-8") if s.startswith("explains:")), "") if os.path.exists(ozet) else ""
        for terim in d.get(str(y["readingOrder"]), []) + (json.loads(satir[len("explains:") :]) if satir else []):
            onceki.setdefault(terim, y["readingOrder"])
    return d.get(str(sira), []), onceki


def raporlar(seri):
    """Serinin yazar raporları: {sıra: rapor}. Çalışma klasöründeki, depodakinin önüne geçer."""
    bulunan = {}
    for klasor in (f"{devam(seri)}/yazim", f"{CALISMA}/yazim"):
        if not os.path.isdir(klasor):
            continue
        for ad in sorted(os.listdir(klasor)):
            m = re.fullmatch(rf"{seri}-(\d+)\.json", ad)
            if m:
                bulunan[int(m[1])] = oku(f"{klasor}/{ad}")
    return bulunan


def klasor_ac(yol):
    os.makedirs(yol, exist_ok=True)
    return yol
