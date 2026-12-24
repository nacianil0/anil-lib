import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { requestReaderSync, requestSeriesReset } from "./sync-client";
import { seriesResetRequestSchema } from "./series-reset";

const fetchMock = vi.fn();

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

const answer = (body: unknown) => new Response(JSON.stringify(body), { status: 200 });
const sent = () => {
  const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
  return { headers: new Headers(init.headers), body: JSON.parse(String(init.body)) as unknown };
};

describe("whose reading a request carries", () => {
  it("is said when syncing, outside the body an older server reads", async () => {
    fetchMock.mockResolvedValue(
      answer({
        cursor: 0,
        acknowledged: [],
        errors: [],
        changes: { progress: [], savedPlaces: [], highlights: [] },
        serverTime: "2026-12-01T10:00:00.000Z",
      }),
    );
    const request = { cursor: 0, resetVersion: null, operations: [] };
    await requestReaderSync(request, "r:account");
    expect(sent().headers.get("x-reader-workspace")).toBe("r:account");
    expect(sent().body).toEqual(request);
  });

  it("is said when resetting, in a request an older server still accepts", async () => {
    fetchMock.mockResolvedValue(
      answer({ reset: { seriesId: "ai", resetVersion: 1, articleIds: [] }, progress: 0 }),
    );
    await requestSeriesReset("ai", "r:account");
    expect(sent().headers.get("x-reader-workspace")).toBe("r:account");
    // Its schema refuses any field it does not know.
    expect(seriesResetRequestSchema.safeParse(sent().body).success).toBe(true);
  });
});
