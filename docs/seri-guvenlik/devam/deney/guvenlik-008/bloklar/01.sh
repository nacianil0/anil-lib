# Nerede: boş bir geçici klasör; Git Bash, macOS ya da Linux kabuğu · Önkoşul: Git 2.43 ya da sonrası
# Değişen durum: yalnızca bu klasör: origin.git (bare depo), a ve b klonları · Veri kaybı riski: yok
# Doğrulama: grafik, birleştirme yazısının sonundaki fatura-kdv-oran dalını gösterir
cd "$(mktemp -d)"
: > bos.gitconfig                      # kendi Git ayarların deneye karışmasın
export GIT_CONFIG_GLOBAL="$PWD/bos.gitconfig" GIT_CONFIG_NOSYSTEM=1
olarak() {  # olarak <kişi> <tarih> <git komutu…>: yazılan commit'ler her makinede aynı kimliği alsın
  k=$1 t=$2; shift 2
  GIT_AUTHOR_NAME="$k" GIT_AUTHOR_EMAIL="$k@example.test" GIT_AUTHOR_DATE="$t" \
  GIT_COMMITTER_NAME="$k" GIT_COMMITTER_EMAIL="$k@example.test" GIT_COMMITTER_DATE="$t" git "$@"
}
kaydet() { olarak "$1" "$2" commit -q -m "$3"; }
yaz() { f=$1; shift; mkdir -p "$(dirname "$f")"; printf '%s\n' "$@" > "$f"; git add "$f"; }
git init -q --bare -b main --object-format=sha1 origin.git
git clone -q origin.git b 2>/dev/null && cd b
yaz import/xml.ts 'export const parseOptions = {};'
kaydet gelistirici-b 2026-10-12T10:00:00+03:00 "içe aktarma: XML uç noktası"
yaz import/xml.ts 'export const parseOptions = { noent: true };'
kaydet gelistirici-b 2026-10-15T14:20:00+03:00 "içe aktarma: müşteri varlıkları için noent"
yaz VERSION '1.4.0-rc.1' && kaydet gelistirici-b 2026-10-19T09:00:00+03:00 "sürüm: 1.4.0 adayı"
git push -q origin main && cd ..
git clone -q origin.git a && cd a && git switch -q -c feature/fatura-pdf
yaz fatura/pdf.ts 'export const template = "fatura-v1";'
kaydet gelistirici-a 2026-10-19T16:45:00+03:00 "fatura: PDF şablonu"
cd ../b && yaz import/xml.ts 'export const parseOptions = {};' 'export const rejectDoctype = true;'
kaydet gelistirici-b 2026-10-20T11:30:00+03:00 "içe aktarma: DOCTYPE taşıyan belgeyi reddet"
git push -q origin main && cd ../a
git switch -q main && git pull -q && git push -q -u origin feature/fatura-pdf
cd ../b && yaz VERSION '1.4.0-rc.2' && kaydet gelistirici-b 2026-10-21T09:15:00+03:00 "sürüm: 1.4.0 adayı 2"
git push -q origin main && cd ../a
yaz docs/fatura.md '# Fatura' && kaydet gelistirici-a 2026-10-21T10:05:00+03:00 "belge: fatura notu"
git fetch -q && olarak gelistirici-a 2026-10-21T10:30:00+03:00 rebase -q origin/main && git push -q
git switch -q feature/fatura-pdf
yaz fatura/pdf.ts 'export const template = "fatura-v1";' 'export const kdv = "toplam";'
kaydet gelistirici-a 2026-10-21T10:40:00+03:00 "fatura: KDV satırı"
olarak gelistirici-a 2026-10-21T11:10:00+03:00 merge -q --no-edit origin/main && git push -q
git switch -q main && git merge -q --squash feature/fatura-pdf > /dev/null
kaydet gelistirici-a 2026-10-21T14:00:00+03:00 "fatura: PDF şablonu ve KDV satırı" && git push -q
git switch -q feature/fatura-pdf
yaz fatura/pdf.ts 'export const template = "fatura-v1";' 'export const kdv = "oran-bazinda";'
kaydet gelistirici-a 2026-10-21T14:30:00+03:00 "fatura: KDV'yi oran bazında göster" && git push -q
git switch -q -c feature/fatura-kdv-oran
olarak gelistirici-a 2026-10-21T15:00:00+03:00 rebase -q --onto origin/main 3bfd1a1
git push -q -u origin feature/fatura-kdv-oran
git log --oneline --graph --decorate -3
