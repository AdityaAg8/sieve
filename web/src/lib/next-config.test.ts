import { afterEach, describe, expect, it, vi } from "vitest";

async function env(nodeEnv: string, mock: string, base?: string) {
  vi.resetModules();
  vi.stubEnv("NODE_ENV", nodeEnv);
  vi.stubEnv("NEXT_PUBLIC_API_MOCK", mock);
  vi.stubEnv("NEXT_PUBLIC_API_BASE", base);
  vi.stubEnv("NEXT_PUBLIC_DEMO_SCAN_ID", undefined);
  return (await import("../../next.config")).default.env ?? {};
}

describe("next.config env defaults", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("points `next dev` at the local API and the seeded sample scan", async () => {
    expect(await env("development", "0")).toMatchObject({
      NEXT_PUBLIC_API_BASE: "http://localhost:8000",
      NEXT_PUBLIC_DEMO_SCAN_ID: "00000000-0000-0000-0000-000000005eed",
    });
  });

  it("lets the environment win", async () => {
    const values = await env("development", "0", "http://api.example");
    expect(values.NEXT_PUBLIC_API_BASE).toBe("http://api.example");
  });

  it.each([
    ["production", "0"],
    ["development", "1"],
  ])("adds nothing under NODE_ENV=%s, mock=%s", async (nodeEnv, mock) => {
    expect(await env(nodeEnv, mock)).toEqual({ NEXT_PUBLIC_API_MOCK: mock });
  });
});
