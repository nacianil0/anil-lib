import { describe, expect, it } from "vitest";
import { canRead, type AccessRole } from "@/lib/auth/access";
import {
  accessSentence,
  accountSeriesText,
  joinNames,
  openSeriesText,
  readableSeries,
  SERIES_SHELF,
  seriesAt,
  seriesForPath,
} from "./series-shelf";

const names = (role: AccessRole | null) => readableSeries(role).map((entry) => entry.name);

describe("the series an account may read, in words", () => {
  it("follows the access rules, never a list of its own", () => {
    for (const role of ["owner", "user", "reader", null] as const) {
      expect(names(role)).toEqual(
        SERIES_SHELF.filter((entry) => canRead(role, entry.collection)).map((entry) => entry.name),
      );
    }
    expect(names("reader")).not.toContain("Mülakat Aynası");
  });

  it("joins names the way a sentence does", () => {
    expect(joinNames(["A"])).toBe("A");
    expect(joinNames(["A", "B"])).toBe("A ve B");
    expect(joinNames(["A", "B", "C"])).toBe("A, B ve C");
  });

  it("says what each role may read, not what it has read", () => {
    expect(accessSentence("reader")).toBe(
      "Bu hesapla Yapay Zekâ, Güven Sınırı ve Darboğaz serilerini okuyabilirsin.",
    );
    expect(accessSentence("user")).toBe("Bu hesapla bütün serileri okuyabilirsin.");
    expect(accessSentence("owner")).toBe("Bu hesapla bütün serileri ve arşivi okuyabilirsin.");
  });

  it("names what an account adds and what is open without one", () => {
    expect(accountSeriesText()).toBe("Güven Sınırı ve Darboğaz serilerini");
    expect(openSeriesText()).toBe("Yapay Zekâ serisini");
  });

  it("finds the series an address belongs to", () => {
    expect(seriesForPath("/guvenlik")?.collection).toBe("guvenlik");
    expect(seriesForPath("/guvenlik/bir-yazi?gorunum=ozet")?.collection).toBe("guvenlik");
    expect(seriesForPath("/guvenlikler")).toBeNull();
    expect(seriesForPath("/hesap")).toBeNull();
    expect(seriesAt("/boun").name).toBe("Mülakat Aynası");
  });
});
