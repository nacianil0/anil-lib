#!/bin/bash
# Bir yazı grubunun main'e gitmeden önceki denetimleri; tarayıcı testleri ayrı: `pnpm build`, `pnpm test:e2e`.
# Kullanım: bash tools/series/ozet-akisi/kapi.sh
cd "$(dirname "$0")/../../.." || exit 1
mkdir -p artifacts/ozet-akisi
log=artifacts/ozet-akisi/kapi.txt
: > "$log"
hata=0
k() {
  local ad="$1" cikti sonuc
  shift
  cikti="$("$@" 2>&1)"
  sonuc=$?
  printf '## %s (%s)\n%s\n' "$ad" "$sonuc" "$cikti" >> "$log"
  if [ $sonuc -eq 0 ]; then
    echo "[tamam] $ad"
  else
    hata=1
    echo "[HATA] $ad"
    echo "$cikti" | tail -25
  fi
}
for s in ai boun guvenlik darbogaz; do
  k "$s karma" node tools/series/sync-series-hashes.cjs --series=$s
  k "$s içerik" node tools/series/check-series-content.cjs --series=$s
  k "$s özet" node tools/series/check-series-ozet.cjs --series=$s --eksik-serbest
  k "$s okur kayıtları" node tools/series/kayit-gecisi.cjs --series=$s --taban=3fdb138
done
for d in series series-boun series-guvenlik series-darbogaz; do k "$d şekil" node tools/series/check-series-svg.cjs content/$d/assets; done
k "durum kaydı" node tools/series/ozet-durum.cjs
k "arşiv dokunulmamış" bash -c 'test -z "$(git diff --name-only 3fdb138 -- content/articles content/catalog.json)"'
k "tip" npx tsc --noEmit
k "eslint" npx eslint . --max-warnings=0
# "Timeout calling onTaskUpdate" yük altında çıkan bir bildirimdir; "Tests … passed" satırına bak.
k "vitest" npx vitest run --maxWorkers=6
sed 's/\x1b\[[0-9;]*m//g' "$log" | grep -aE "Test Files|  Tests |doğru yer|yanlış yer" | tail -20
exit $hata
