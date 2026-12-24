#!/bin/bash
# Bir yazı grubunun main'e gitmeden önceki denetimleri, yan yana; tarayıcı testleri ayrı: `pnpm build`, `pnpm test:e2e`.
# Kullanım: bash tools/series/ozet-akisi/kapi.sh
cd "$(dirname "$0")/../../.." || exit 1
mkdir -p artifacts/ozet-akisi
log=artifacts/ozet-akisi/kapi.txt
gecici=$(mktemp -d)
trap 'rm -rf "$gecici"' EXIT
adlar=()
# Denetimi başlatır; çıktısı ve sonucu, sırası gelince yazılmak üzere kendi dosyasında durur.
k() {
  local n=${#adlar[@]}
  adlar+=("$1")
  shift
  ("$@" > "$gecici/$n" 2>&1; echo $? > "$gecici/$n.sonuc") &
}
# "Timeout calling onTaskUpdate" yük altında çıkan bir bildirimdir; "Tests … passed" satırına bak.
k "vitest" npx vitest run --maxWorkers=6
k "tip" npx tsc --noEmit
k "eslint" npx eslint . --max-warnings=0
for s in ai boun guvenlik darbogaz; do
  k "$s karma" node tools/series/sync-series-hashes.cjs --series=$s
  k "$s içerik" node tools/series/check-series-content.cjs --series=$s
  k "$s özet" node tools/series/check-series-ozet.cjs --series=$s --eksik-serbest
  k "$s okur kayıtları" node tools/series/kayit-gecisi.cjs --series=$s --taban=c6948b1
done
for d in series series-boun series-guvenlik series-darbogaz; do k "$d şekil" node tools/series/check-series-svg.cjs content/$d/assets; done
k "durum kaydı" node tools/series/ozet-durum.cjs
k "arşiv dokunulmamış" bash -c 'test -z "$(git diff --name-only 3fdb138 -- content/articles content/catalog.json)"'
wait
hata=0
: > "$log"
for n in "${!adlar[@]}"; do
  sonuc=$(cat "$gecici/$n.sonuc" 2>/dev/null || echo "bitmedi")
  { printf '## %s (%s)\n' "${adlar[$n]}" "$sonuc"; cat "$gecici/$n"; echo; } >> "$log"
  if [ "$sonuc" = 0 ]; then
    echo "[tamam] ${adlar[$n]}"
  else
    hata=1
    echo "[HATA] ${adlar[$n]}"
    tail -25 "$gecici/$n"
  fi
done
sed 's/\x1b\[[0-9;]*m//g' "$log" | grep -aE "Test Files|  Tests |doğru yer|yanlış yer" | tail -20
exit $hata
