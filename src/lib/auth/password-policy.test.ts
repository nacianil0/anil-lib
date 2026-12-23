import { describe, expect, it } from "vitest";
import {
  newPasswordProblem,
  passwordLength,
  passwordProgress,
  READER_MIN_PASSWORD_LENGTH,
} from "./password-policy";

describe("newPasswordProblem", () => {
  it("accepts a long passphrase with spaces and Turkish letters, without composition rules", () => {
    expect(newPasswordProblem("çay demlenirken okunan makale", "okur")).toBeNull();
    expect(newPasswordProblem("a".repeat(5) + "bcdefghijklmn", "okur")).toBeNull();
  });

  it(`refuses anything shorter than ${READER_MIN_PASSWORD_LENGTH} characters`, () => {
    expect(newPasswordProblem("kısa bir parola", "okur")).toBeNull(); // exactly 15
    expect(newPasswordProblem("kısa bir parol", "okur")).toMatch(/en az 15/);
  });

  it("counts characters as people see them", () => {
    expect(passwordLength("ğüşiöç")).toBe(6);
    expect(passwordLength("😀😀")).toBe(2);
  });

  it("allows long passphrases but caps them", () => {
    expect(newPasswordProblem("kelime ".repeat(28).trim(), "okur")).toBeNull();
    expect(newPasswordProblem("a b ".repeat(60), "okur")).toMatch(/en fazla 200/);
  });

  it("refuses repeated characters, common long values and the username", () => {
    expect(newPasswordProblem("aaaaaaaaaaaaaaaaaaaa", "okur")).toMatch(/tekrar/);
    expect(newPasswordProblem("abababababababababab", "okur")).toMatch(/tekrar/);
    expect(newPasswordProblem("123456789012345", "okur")).toMatch(/sızıntı/);
    expect(newPasswordProblem("Password Password", "okur")).toMatch(/sızıntı/);
    expect(newPasswordProblem("benim adım meraklıokur ve böyle", "meraklıokur")).toMatch(
      /kullanıcı adını/,
    );
  });
});

describe("passwordProgress", () => {
  it("counts up to the shortest length, with the suffix the number takes", () => {
    expect(passwordProgress("", "okur")).toBeNull();
    const said = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(
      (length) => passwordProgress("çay demlenirken".slice(0, length), "okur")!.text,
    );
    expect(said).toEqual([
      "15 karakterin 1'i",
      "15 karakterin 2'si",
      "15 karakterin 3'ü",
      "15 karakterin 4'ü",
      "15 karakterin 5'i",
      "15 karakterin 6'sı",
      "15 karakterin 7'si",
      "15 karakterin 8'i",
      "15 karakterin 9'u",
      "15 karakterin 10'u",
      "15 karakterin 11'i",
      "15 karakterin 12'si",
      "15 karakterin 13'ü",
      "15 karakterin 14'ü",
    ]);
  });

  it("says the length is enough, and names what else is wrong as soon as it is", () => {
    expect(passwordProgress("çay demlenirken okunan makale", "okur")).toEqual({
      text: "Uzunluk tamam",
      state: "ok",
    });
    // The name is a problem before the password is long enough.
    expect(passwordProgress("meraklı", "meraklı")).toEqual({
      text: "Parola kullanıcı adını içermemeli.",
      state: "problem",
    });
    expect(passwordProgress("aaaaaaaaaaaaaaaaaaaa", "okur")?.state).toBe("problem");
    // A name still being typed is not yet a name.
    expect(passwordProgress("ok işte", "ok")?.state).toBe("short");
  });
});
