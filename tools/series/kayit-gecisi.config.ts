import { fileURLToPath } from "node:url";
import base from "../../vitest.config";

/** `kayit-gecisi.cjs` bunu kullanır; `pnpm test` bu dosyaları görmez. */
export default {
  ...base,
  root: fileURLToPath(new URL("../..", import.meta.url)),
  test: { ...base.test, include: ["tools/series/kayit-gecisi.run.ts"] },
};
