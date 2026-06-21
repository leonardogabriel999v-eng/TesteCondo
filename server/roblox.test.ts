import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock DB and Discord helpers
vi.mock("./db", () => ({
  listGames: vi.fn().mockResolvedValue([
    { id: 1, name: "Fun Combat", description: "Test game", tag: "ACTION", banner: null, active: 1, createdAt: new Date() },
  ]),
  insertToken: vi.fn().mockResolvedValue(undefined),
  insertVisit: vi.fn().mockResolvedValue(undefined),
}));

vi.mock("./discord", () => ({
  getGeoInfo: vi.fn().mockResolvedValue({ ip: "1.2.3.4", country: "Brazil", city: "São Paulo", isp: "Test ISP" }),
  sendDiscordLog: vi.fn().mockResolvedValue(undefined),
}));

// Mock nanoid to return a predictable value
vi.mock("nanoid", () => ({
  nanoid: vi.fn().mockReturnValue("test-token-abc123"),
}));

function makeCtx(): TrpcContext {
  return {
    user: null,
    req: {
      headers: { "x-forwarded-for": "1.2.3.4" },
      socket: { remoteAddress: "1.2.3.4" },
      protocol: "https",
    } as unknown as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("games.list", () => {
  it("returns list of games", async () => {
    const caller = appRouter.createCaller(makeCtx());
    const result = await caller.games.list();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0]).toHaveProperty("name");
  });
});

describe("tokens.generate", () => {
  it("generates a token for a game", async () => {
    const caller = appRouter.createCaller(makeCtx());
    const result = await caller.tokens.generate({ gameId: 1, gameName: "Fun Combat" });
    expect(result).toHaveProperty("token");
    expect(typeof result.token).toBe("string");
    expect(result.token.length).toBeGreaterThan(0);
  });
});

describe("visits.track", () => {
  it("tracks a visit and returns ok", async () => {
    const caller = appRouter.createCaller(makeCtx());
    const result = await caller.visits.track({
      gameId: 1,
      gameName: "Fun Combat",
      token: "test-token-abc123",
      userAgent: "Mozilla/5.0",
    });
    expect(result).toEqual({ ok: true });
  });
});

describe("auth.logout", () => {
  it("clears cookie and returns success", async () => {
    const cleared: string[] = [];
    const ctx: TrpcContext = {
      user: null,
      req: { protocol: "https", headers: {} } as TrpcContext["req"],
      res: { clearCookie: (name: string) => cleared.push(name) } as unknown as TrpcContext["res"],
    };
    const caller = appRouter.createCaller(ctx);
    const result = await caller.auth.logout();
    expect(result).toEqual({ success: true });
  });
});
