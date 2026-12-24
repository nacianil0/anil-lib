"""Sınamayı geçen yazıları yazım kopyasından bu depoya alır: metin, şekil, özet, karmalar, özet onayı,
durum kaydı, HANDOFF notları. Yinelemek zararsızdır.

Kullanım: python -X utf8 tools/series/ozet-akisi/al.py ai:1-4,6 boun:3
"""
import datetime, json, os, re, shutil, subprocess, sys
from yollar import AKIS, KOK, KOPYA, SERILER, no, raporlar

BUGUN = datetime.date.today().isoformat()
BOLUM = "## Özet geçişinde üzerine yazılan notlar ve değişen başlıklar"
ACIKLAMA = "Tam metinlerin 2026-12-23'te başlayan elden geçirilmesinde (`docs/seri-ortak/DURUM.md`) kaybolan bilgi burada durur."


def ac(yol):
    return open(yol, encoding="utf-8", newline="").read().replace("\r\n", "\n")


def yaz(yol, metin):
    os.makedirs(os.path.dirname(yol), exist_ok=True)
    open(yol, "w", encoding="utf-8", newline="\n").write(metin)


def calistir(*komut):
    r = subprocess.run(komut, cwd=KOK, capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        print("HATA", " ".join(komut), "\n", (r.stdout + r.stderr)[-2500:])
        sys.exit(1)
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
    metin = "\n".join(s for s in metin.split("\n") if not s.startswith(imza)).rstrip("\n")
    ara = "\n\n" if metin.endswith(ACIKLAMA) else "\n"
    yaz(yol, metin + ara + "".join(f"{imza}{s}\n" for s in satirlar))


isler = []
for grup in sys.argv[1:]:
    seri, sayilar = grup.split(":")
    for parca in sayilar.split(","):
        ilk, _, son = parca.partition("-")
        isler += [(seri, n) for n in range(int(ilk), int(son or ilk) + 1)]
if not isler:
    sys.exit(__doc__)

kayit, alinan = {}, {}
for seri, sira in isler:
    icerik = f"content/{SERILER[seri]['icerik']}"
    yazi = next(a for a in json.load(open(f"{KOK}/{icerik}/catalog.json", encoding="utf-8"))["articles"] if a["readingOrder"] == sira)
    slug, yol, rapor = yazi["slug"], yazi["path"], raporlar(seri)[sira]
    kapi = subprocess.run(["node", f"{KOPYA}/tools/series/ozet-akisi/denetle.cjs", seri, str(sira), "--hizli"], capture_output=True, text=True, encoding="utf-8")
    if kapi.returncode:
        print(f"HATA {no(seri, sira)}: yazım kopyasındaki yazı kapıdan geçmiyor\n", (kapi.stdout + kapi.stderr)[-1500:])
        sys.exit(1)
    eski = subprocess.run(["git", "show", f"HEAD:{yol}"], cwd=KOK, capture_output=True, check=True).stdout.decode("utf-8").replace("\r\n", "\n")
    ebas, egov = eski.split("\n---\n", 1)
    bas, gov = ac(f"{KOPYA}/{yol}").split("\n---\n", 1)

    # Revizyon tarihi yayın günüdür; not aynıysa eski tarih kalır.
    enot, ynot, etarih = alan(ebas, "revision_note"), alan(bas, "revision_note"), alan(ebas, "revised_at")
    if alan(bas, "revised_at"):
        bas = re.sub(r"^revised_at:.*$", f'revised_at: "{etarih if etarih and enot == ynot else BUGUN}"', bas, flags=re.M)
    ytarih = alan(bas, "revised_at")
    for ad in ("article_id", "slug", "title", "reading_order", "category"):
        if alan(bas, ad) != alan(ebas, ad):
            print(f"UYARI {no(seri, sira)}: {ad} değişti: {alan(ebas, ad)} → {alan(bas, ad)}")

    yaz(f"{KOK}/{yol}", bas + "\n---\n" + gov)
    sekil = sekilleri_al(f"{KOPYA}/{icerik}/assets/{slug}", f"{KOK}/{icerik}/assets/{slug}")
    ozet = ac(f"{KOPYA}/{icerik}/ozetler/{slug}.md")
    yaz(f"{KOK}/{icerik}/ozetler/{slug}.md", ozet)

    satirlar, gitti, geldi = [], [b for b in basliklar(egov) if b not in basliklar(gov)], [b for b in basliklar(gov) if b not in basliklar(egov)]
    if enot and ynot != enot:
        satirlar.append(f"üzerine yazılan eski not ({etarih}): {enot}")
    if gitti:
        satirlar.append("kalkan ya da adı değişen başlıklar: " + " · ".join(gitti) + (" → yenileri: " + " · ".join(geldi) if geldi else ""))
    if satirlar:
        handoff_yaz(seri, sira, satirlar)

    yerinde, notu = egov.strip() == gov.strip(), re.split(r"\s+\d[.] düzeltme tur", tek_satir(rapor.get("not")))[0]
    revizyon = f"revizyon {ytarih}" if ytarih and ytarih != etarih else "revizyon yok"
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
print(calistir("node", "tools/series/ozet-durum.cjs", "--write")[-700:])
for seri in alinan:
    if os.path.exists(f"{KOK}/docs/{SERILER[seri]['belge']}/DEVAM.md"):
        print(calistir(sys.executable, "-X", "utf8", f"{AKIS}/devam.py", seri, "--write"))
