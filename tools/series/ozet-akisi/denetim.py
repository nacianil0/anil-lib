"""Bağımsız denetimin kararı: denetçi ve yalnız özeti gören okur, kararını bu komutla kaydeder.

Kullanım: python -X utf8 denetim.py <seri> <sıra> denetci <onay|duzelt> <yüksek ve orta bulgu sayısı> <model>
          python -X utf8 denetim.py <seri> <sıra> okur <yeter|eksik> <model>
Kayıt `yazim/<seri>-<NNN>-denetim.json` dosyasındadır ve o anda yazım kopyasında duran gövdenin,
özetin ve şekillerin karmasını taşır; `al.py` yalnız bu hâliyle onaylanmış yazıyı alır. Bulgularıyla
çelişen ya da beklenen modelden gelmeyen karar da yazılır, ama geçersizdir ve komut hata koduyla biter.
"""
import hashlib, json, os, subprocess, sys, time
from yollar import CALISMA, KOPYA, MODEL, SERILER, no, oku

KARARLAR = {"denetci": ("onay", "duzelt"), "okur": ("yeter", "eksik")}
PARCALAR = {"govde": "tam metin", "ozet": "özet", "sekil": "şekil"}
# Okura yalnız özetin gövdesi gösterilir; terim listesi değişince onun kararı düşmez.
OKURUN_GORDUGU = {"ozet_govdesi": "özet"}
# Bu satırları alımda araçlar yazar; içerik aynıyken değişmeleri düzeltme sayılmaz.
ARAC_ALANLARI = ("content_hash:", "source_hash:", "approved_at:", "revised_at:")


def karma(ham):
    if ham is None:
        return None
    bas, ayrac, govde = ham.decode("utf-8").replace("\r\n", "\n").partition("\n---\n")
    satirlar = [s for s in bas.split("\n") if not s.startswith(ARAC_ALANLARI)]
    return "sha256:" + hashlib.sha256(("\n".join(satirlar) + ayrac + govde.strip()).encode()).hexdigest()


def govde_karmasi(ham):
    return None if ham is None else karma(ham.replace(b"\r\n", b"\n").partition(b"\n---\n")[2])


def _karmalar(ac, listele, seri, yazi):
    icerik, slug = f"content/{SERILER[seri]['icerik']}", yazi["slug"]
    sekil = hashlib.sha256()
    for ad in sorted(listele(f"{icerik}/assets/{slug}")):
        ham = ac(f"{icerik}/assets/{slug}/{ad}").replace(b"\r\n", b"\n")
        sekil.update(f"{ad}\n{hashlib.sha256(ham).hexdigest()}\n".encode())
    ozet = ac(f"{icerik}/ozetler/{slug}.md")
    return {
        "govde": karma(ac(yazi["path"])),
        "ozet": karma(ozet),
        "ozet_govdesi": govde_karmasi(ozet),
        "sekil": "sha256:" + sekil.hexdigest(),
    }


def karmalar(kok, seri, yazi):
    """Yazının `kok` altındaki dosyalarının karması; olmayan dosya None."""

    def ac(yol):
        if not os.path.exists(f"{kok}/{yol}"):
            return None
        with open(f"{kok}/{yol}", "rb") as dosya:
            return dosya.read()

    return _karmalar(ac, lambda yol: os.listdir(f"{kok}/{yol}") if os.path.isdir(f"{kok}/{yol}") else [], seri, yazi)


def committeki_karmalar(kok, ref, seri, yazi):
    def git(*komut):
        r = subprocess.run(["git", "-C", kok, *komut], capture_output=True)
        return None if r.returncode else r.stdout

    def listele(yol):
        return [y.rsplit("/", 1)[-1] for y in (git("ls-tree", "--name-only", "-z", ref, f"{yol}/") or b"").decode("utf-8").split("\0") if y]

    return _karmalar(lambda yol: git("show", f"{ref}:{yol}"), listele, seri, yazi)


def _yol(seri, sira):
    return f"{CALISMA}/yazim/{no(seri, sira)}-denetim.json"


def gecersizlik(rol, k):
    """Akışın geri çevirdiği karar burada da geçmez (`kalip.txt`: iste, tutarli); geçerliyse None."""
    if k.get("model") != MODEL:
        return f"beklenen modelden değil: {k.get('model')}, beklenen {MODEL}"
    if rol == "denetci" and (k["karar"] == "onay") != (k.get("bulgu") == 0):
        return f"bulgularıyla çelişiyor: {k['karar']}, {k.get('bulgu')} yüksek ya da orta bulgu"
    return None


def onay_engeli(seri, sira, simdi):
    """Yazının alınmasını engelleyen neden; onaylıysa None. `simdi`: kopyadaki dosyaların karması."""
    yol = _yol(seri, sira)
    if not os.path.exists(yol):
        return f"denetim kaydı yok ({os.path.basename(yol)}); yazı bağımsız denetimden geçmedi"
    kayit = oku(yol)
    for rol, kimin, bakilan in (("denetci", "denetçinin", PARCALAR), ("okur", "yalnız özeti gören okurun", OKURUN_GORDUGU)):
        k = kayit.get(rol)
        if not k:
            return f"{kimin} kararı yok"
        neden = gecersizlik(rol, k)
        if neden:
            return f"{kimin} kararı {neden}"
        if k["karar"] != KARARLAR[rol][0]:
            return f"{kimin} kararı \"{k['karar']}\""
        degisen = [ad for p, ad in bakilan.items() if k.get(p) != simdi[p]]
        if degisen:
            return f"{kimin} kararından sonra değişmiş: {', '.join(degisen)}; yeniden denetlensin"
    return None


def kaydet(seri, sira, rol, karar):
    """`karar`: {"karar", "model"} ve denetçide "bulgu"."""
    katalog = oku(f"{KOPYA}/content/{SERILER[seri]['icerik']}/catalog.json")["articles"]
    yazi = next((y for y in katalog if y["readingOrder"] == sira), None)
    if not yazi:
        sys.exit(f"{seri} {sira} katalogda yok")
    yol = _yol(seri, sira)
    os.makedirs(os.path.dirname(yol), exist_ok=True)
    # Denetçi ile okur yan yana çalışır; kilit olmazsa biri ötekinin kararını siler.
    kilit = f"{yol}.kilit"
    for _ in range(100):
        try:
            os.close(os.open(kilit, os.O_CREAT | os.O_EXCL))
            break
        except OSError:
            time.sleep(0.1)
    else:
        sys.exit(f"Kayıt kilitli kaldı; başka bir komut yazmıyorsa sil: {kilit}")
    try:
        kayit = oku(yol) if os.path.exists(yol) else {}
        kayit[rol] = {**karar, **karmalar(KOPYA, seri, yazi)}
        with open(f"{yol}.yeni", "w", encoding="utf-8", newline="\n") as dosya:
            dosya.write(json.dumps(kayit, ensure_ascii=False, indent=2) + "\n")
        os.replace(f"{yol}.yeni", yol)
    finally:
        os.remove(kilit)
    # Geçersiz karar da yazılır: yazılmasa önceki onay geçerli kalırdı.
    neden = gecersizlik(rol, karar)
    if neden:
        sys.exit(f"GEÇERSİZ KARAR {no(seri, sira)} {rol}: {neden}; yazı bununla depoya alınmaz")
    print(f"kaydedildi: {no(seri, sira)} {rol} {karar['karar']}")


if __name__ == "__main__":
    a = sys.argv[1:]
    rol = a[2] if len(a) > 2 else None
    alanlar = {"denetci": ("karar", "bulgu", "model"), "okur": ("karar", "model")}.get(rol, ())
    karar = dict(zip(alanlar, a[3:]))
    if not alanlar or len(a) != 3 + len(alanlar) or a[0] not in SERILER or not a[1].isdigit():
        sys.exit(__doc__)
    if karar["karar"] not in KARARLAR[rol] or not karar.get("bulgu", "0").isdigit():
        sys.exit(__doc__)
    if "bulgu" in karar:
        karar["bulgu"] = int(karar["bulgu"])
    kaydet(a[0], int(a[1]), rol, karar)
