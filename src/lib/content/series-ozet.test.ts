// @vitest-environment node
import { spawnSync } from "node:child_process";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { SERIES_IDS, type SeriesId } from "@/lib/reader-data/series-reset";

/**
 * Yayındaki içeriğin denetimleri `pnpm test` ile de koşar: özeti eksik, eskimiş ya da kopya olan
 * bir yazı, kısa tanıtımı iki yerde farklı olan bir yazı ya da bozuk bir gövde testten geçmez.
 * Kuralların kendisi `series-tools.test.ts` içinde sınanır.
 */
const TOOLS = path.join(process.cwd(), "tools", "series");

// Her adım ayrı bir komuttur; yüklü bir makinede birkaçı varsayılan süreye sığmaz.
vi.setConfig({ testTimeout: 90_000, hookTimeout: 90_000 });

/** Bütün yazılarının özeti yazılmış seriler; bir serinin son özeti onaylanınca buraya girer. */
const COMPLETE: readonly SeriesId[] = ["ai", "boun", "guvenlik", "darbogaz"];

function run(tool: string, ...args: string[]) {
  const result = spawnSync(process.execPath, [path.join(TOOLS, tool), ...args], {
    encoding: "utf8",
  });
  return { code: result.status, out: `${result.stdout}${result.stderr}` };
}

describe.each(SERIES_IDS)("%s serisinin yayındaki içeriği", (seriesId) => {
  it("her yazıya ait, özgün ve güncel bir öğretici özet taşır", () => {
    const partial = COMPLETE.includes(seriesId) ? [] : ["--eksik-serbest"];
    const result = run("check-series-ozet.cjs", `--series=${seriesId}`, ...partial);
    expect(result.code, result.out).toBe(0);
  });

  it("gövdesiyle hash'i, kısa tanıtımının iki kopyası aynıdır", () => {
    const result = run("sync-series-hashes.cjs", `--series=${seriesId}`);
    expect(result.code, result.out).toBe(0);
  });

  it("bütünlük denetiminden geçer", () => {
    const result = run("check-series-content.cjs", `--series=${seriesId}`);
    expect(result.code, result.out).toBe(0);
  });
});
