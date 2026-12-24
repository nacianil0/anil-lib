"""Sınamayı geçen yazıları yazım kopyasından bu depoya alır: metin, şekil, özet, karmalar, özet onayı,
durum kaydı, HANDOFF notları.

Kullanım: python -X utf8 tools/series/ozet-akisi/al.py ai:1-4,6 boun:3 [--uzerine-yaz]
Alınamayan yazı nedeniyle söylenir ve atlanır, ötekiler alınır, komut hata koduyla biter. Nedenler:
kapıdan geçmiyor; denetçi ile okurun `denetim.py` ile yazdığı onay yok ya da başka bir hâle ait; depodaki
yazı son alımdan (ilk alımda kopyanın açılmasından) sonra değişmiş. Yalnız sonuncusu `--uzerine-yaz` ile geçilir.
Durum kaydı dosyalarla uzlaşmazsa alım yine tamamlanır; uyuşmazlık söylenir, komut hata koduyla biter.
"""
import datetime, json, os, re, shutil, subprocess, sys
from denetim import PARCALAR, committeki_karmalar, karmalar, onay_engeli
from yollar import AKIS, CALISMA, KOK, KOPYA, SERILER, TABAN, no, oku, raporlar

BUGUN = datetime.date.today().isoformat()
BOLUM = "## Özet geçişinde üzerine yazılan notlar ve değişen başlıklar"
ESKI_NOT = "üzerine yazılan eski not"
ACIKLAMA = "Tam metinlerin 2026-12-23'te başlayan elden geçirilmesinde (`docs/seri-ortak/DURUM.md`) kaybolan bilgi burada durur."


def ac(yol):
    return open(yol, encoding="utf-8", newline="").read().replace("\r\n", "\n")


def yaz(yol, metin):
    os.makedirs(os.path.dirname(yol), exist_ok=True)
    open(yol, "w", encoding="utf-8", newline="\n").write(metin)


def calistir(*komut, surdur=False):
    r = subprocess.run(komut, cwd=KOK, capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        print("HATA", " ".join(komut), "\n", (r.stdout + r.stderr)[-2500:])
        if not surdur:
            sys.exit(1)
        dusen.append(os.path.basename(next(k for k in komut if k.endswith((".cjs", ".py")))))
        return ""
    return (r.stdout + r.stderr).strip()


def alan(bas, ad):
    m = re.search(rf"^{ad}:\s*(.+)$", bas, re.M)
    return m[1].strip().strip('"') if m else None


def tek_satir(metin):
    return re.sub(r"\s+", " ", str(metin or "")).strip()


def basliklar(govde):
    return [b for b in re.findall(r"(?m)^#{2,3} .+$", re.sub(r"```[\s\S]*?```", "", govde)) if "Sırada ne var" not in b]


def kelime(metin):
    return len(re.sub(r"```[\s\S]*?```", "", metin).split())


def model_adi(kimlik):
    m = re.match(r"claude-(\w+)-(\d+)(?:-(\d+))?$", str(kimlik or ""))
    return f"{m[1].capitalize()} {m[2]}" + (f".{m[3]}" if m[3] else "") if m else "bilinmiyor"


def sekilleri_al(kaynak, hedef):
    var = lambda k: set(os.listdir(k)) if os.path.isdir(k) else set()
    yeni, eski, degisen = var(kaynak), var(hedef), []
    for ad in sorted(yeni):
        os.makedirs(hedef, exist_ok=True)
        if not ad.endswith(".svg"):
            shutil.copyfile(f"{kaynak}/{ad}", f"{hedef}/{ad}")
            continue
        metin = ac(f"{kaynak}/{ad}")
        if ad not in eski or ac(f"{hedef}/{ad}") != metin:
            degisen.append(("~" if ad in eski else "+") + ad)
            yaz(f"{hedef}/{ad}", metin)
    for ad in sorted(eski - yeni):
        degisen.append("-" + ad)
        os.remove(f"{hedef}/{ad}")
    return degisen


def handoff_yaz(seri, sira, satirlar):
    yol = f"{KOK}/docs/{SERILER[seri]['belge']}/HANDOFF.md"
    metin = ac(yol).rstrip("\n")
    if BOLUM not in metin:
        metin += f"\n\n{BOLUM}\n\n{ACIKLAMA}\n"
    imza = f"- **{SERILER[seri]['ad']} {sira}** · "
    # Yinelenen alımda eski not depoda artık yoktur; önceki alımın yazdığı satır korunur.
    eskiler = [s[len(imza) :] for s in metin.split("\n") if s.startswith(imza + ESKI_NOT)]
    satirlar = eskiler + [s for s in satirlar if s not in eskiler]
    metin = "\n".join(s for s in metin.split("\n") if not s.startswith(imza)).rstrip("\n")
    ara = "\n\n" if metin.endswith(ACIKLAMA) else "\n"
    yaz(yol, metin + ara + "".join(f"{imza}{s}\n" for s in satirlar))


def alinan_yolu(seri, sira):
    return f"{CALISMA}/alinan/{no(seri, sira)}.json"


def depoda_duzeltilen(seri, sira, yazi, yeni):
    """Depoda olup ne son alımda, ne kopyanın açıldığı commit'te, ne de kopyada bulunan parçalar."""
    yol = alinan_yolu(seri, sira)
    son = oku(yol) if os.path.exists(yol) else {}
    simdi, ilk = karmalar(KOK, seri, yazi), committeki_karmalar(KOPYA, "HEAD", seri, yazi)
    return [ad for p, ad in PARCALAR.items() if simdi[p] not in (son.get(p), ilk[p], yeni[p])]


def eski_hali(yol):
    """Elden geçirmeden önceki metin; o commit'te olmayan yazıda depodaki son commit."""
    for ref in (TABAN, "HEAD"):
        r = subprocess.run(["git", "show", f"{ref}:{yol}"], cwd=KOK, capture_output=True)
        if not r.returncode:
            return r.stdout.decode("utf-8").replace("\r\n", "\n")
    return None


UZERINE_YAZ = "--uzerine-yaz" in sys.argv
isler = []
for grup in (a for a in sys.argv[1:] if a != "--uzerine-yaz"):
    seri, sayilar = grup.split(":")
    for parca in sayilar.split(","):
        ilk, _, son = parca.partition("-")
        isler += [(seri, n) for n in range(int(ilk), int(son or ilk) + 1)]
if not isler:
    sys.exit(__doc__)

kayit, alinan, atlanan, dusen = {}, {}, [], []


def atla(seri, sira, slug, neden):
    atlanan.append(no(seri, sira))
    print(f"ATLANDI {no(seri, sira)} · {slug}: {neden}")


for seri, sira in isler:
    icerik = f"content/{SERILER[seri]['icerik']}"
    yazi = next(a for a in json.load(open(f"{KOK}/{icerik}/catalog.json", encoding="utf-8"))["articles"] if a["readingOrder"] == sira)
    slug, yol, rapor = yazi["slug"], yazi["path"], raporlar(seri).get(sira)
    if not rapor:
        atla(seri, sira, slug, "yazarın raporu yok")
        continue
    kapi = subprocess.run(["node", f"{KOPYA}/tools/series/ozet-akisi/denetle.cjs", seri, str(sira), "--hizli"], capture_output=True, text=True, encoding="utf-8")
    if kapi.returncode:
        atla(seri, sira, slug, "yazım kopyasındaki yazı kapıdan geçmiyor\n" + (kapi.stdout + kapi.stderr)[-1500:])
        continue
    yeni = karmalar(KOPYA, seri, yazi)
    engel = onay_engeli(seri, sira, yeni)
    if engel:
        atla(seri, sira, slug, engel)
        continue
    degisen = [] if UZERINE_YAZ else depoda_duzeltilen(seri, sira, yazi, yeni)
    if degisen:
        atla(seri, sira, slug, f"depoda sonradan değişmiş: {', '.join(degisen)}. Düzeltmeyi yazım kopyasına taşı, yeniden denetlet, sonra yalnız bu yazıyı --uzerine-yaz ile al")
        continue
    eski = eski_hali(yol)
    if not eski:
        atla(seri, sira, slug, "yazı depoda hiç commit'lenmemiş")
        continue
    ebas, egov = eski.split("\n---\n", 1)
    dbas = ac(f"{KOK}/{yol}").split("\n---\n", 1)[0]
    bas, gov = ac(f"{KOPYA}/{yol}").split("\n---\n", 1)

    # Revizyon tarihi yayın günüdür; not, depodaki ya da elden geçirmeden önceki notla aynıysa onun tarihi kalır.
    ynot, notlar = alan(bas, "revision_note"), {}
    for b in (dbas, ebas):
        if alan(b, "revision_note"):
            notlar.setdefault(alan(b, "revision_note"), alan(b, "revised_at"))
    if alan(bas, "revised_at"):
        bas = re.sub(r"^revised_at:.*$", f'revised_at: "{notlar.get(ynot) or BUGUN}"', bas, flags=re.M)
    ytarih = alan(bas, "revised_at")
    for ad in ("article_id", "slug", "title", "reading_order", "category"):
        if alan(bas, ad) != alan(dbas, ad):
            print(f"UYARI {no(seri, sira)}: {ad} değişti: {alan(dbas, ad)} → {alan(bas, ad)}")

    yaz(f"{KOK}/{yol}", bas + "\n---\n" + gov)
    sekil = sekilleri_al(f"{KOPYA}/{icerik}/assets/{slug}", f"{KOK}/{icerik}/assets/{slug}")
    ozet = ac(f"{KOPYA}/{icerik}/ozetler/{slug}.md")
    yaz(f"{KOK}/{icerik}/ozetler/{slug}.md", ozet)
    yaz(alinan_yolu(seri, sira), json.dumps(yeni, indent=2) + "\n")

    satirlar, gitti, geldi = [], [b for b in basliklar(egov) if b not in basliklar(gov)], [b for b in basliklar(gov) if b not in basliklar(egov)]
    satirlar += [f"{ESKI_NOT} ({tarih}): {eski_not}" for eski_not, tarih in notlar.items() if eski_not != ynot]
    if gitti:
        satirlar.append("kalkan ya da adı değişen başlıklar: " + " · ".join(gitti) + (" → yenileri: " + " · ".join(geldi) if geldi else ""))
    if satirlar:
        handoff_yaz(seri, sira, satirlar)

    yerinde, notu = egov.strip() == gov.strip(), re.split(r"\s+\d[.] düzeltme tur", tek_satir(rapor.get("not")))[0]
    revizyon = f"revizyon {ytarih}" if ytarih else "revizyon yok"
    durum = ["okundu", f"tam metin {'yerinde' if yerinde else 'düzenlendi'}", "özet yazıldı", "anlam denetlendi", "kapı geçti", revizyon]
    kayit[(seri, sira)] = "\n".join([
        f"### {SERILER[seri]['ad']} {sira} · {slug}", "",
        f"- Fikir: {tek_satir(rapor['fikir'])}", f"- Geçersiz kılan: {tek_satir(rapor['gecersiz_kilan'])}",
        "- Durum: " + " · ".join(durum), f"- Yazan: {model_adi(rapor.get('model'))}", f"- Not: {notu}",
    ])
    alinan.setdefault(seri, []).append(slug)
    print(f"{no(seri, sira)}: {kelime(egov)} → {kelime(gov)} kelime · özet {kelime(ozet.split(chr(10) + '---' + chr(10), 1)[1])} · şekil {sekil or 'aynı'} · {revizyon} · {model_adi(rapor.get('model'))}")

for seri, sluglar in alinan.items():
    print(calistir("node", "tools/series/sync-series-hashes.cjs", f"--series={seri}", "--write").split("\n")[-1])
    print(calistir("node", "tools/series/ozet-onayla.cjs", f"--series={seri}", *sluglar, "--write").split("\n")[-1])

if alinan:
    # Durum kaydı: alınanlar yeni, ötekiler olduğu gibi.
    yol = f"{KOK}/docs/seri-ortak/DURUM.md"
    metin, serisi = ac(yol), {s["ad"]: k for k, s in SERILER.items()}
    a, b = metin.index("## Yazılar\n") + len("## Yazılar\n"), metin.index("## Hangi terim hangi özette açıklandı")
    for blok in re.split(r"(?m)^(?=### )", metin[a:b]):
        m = re.match(rf"### ({'|'.join(serisi)}) (\d+) · ", blok)
        if m:
            kayit.setdefault((serisi[m[1]], int(m[2])), blok.strip())
    sirala = sorted(kayit, key=lambda k: (list(SERILER).index(k[0]), k[1]))
    yaz(yol, metin[:a] + "\n" + "".join(kayit[k] + "\n\n" for k in sirala) + metin[b:])
    # Yazılar alındı; kayıttaki eski bir uyuşmazlık kalan adımları durdurmaz.
    print(calistir("node", "tools/series/ozet-durum.cjs", "--write", surdur=True)[-700:])
    for seri in alinan:
        if os.path.exists(f"{KOK}/docs/{SERILER[seri]['belge']}/DEVAM.md"):
            print(calistir(sys.executable, "-X", "utf8", f"{AKIS}/devam.py", seri, "--write", surdur=True))

sonuc = [f"{len(atlanan)} yazı alınmadı: {', '.join(atlanan)}"] if atlanan else []
if dusen:
    sonuc.append(f"Alınan yazılar depoda, ama düşen adım var (yukarıda HATA): {', '.join(dusen)}")
if sonuc:
    sys.exit("\n".join(sonuc))
