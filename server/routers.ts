import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { listGames, insertVisit, insertToken } from "./db";
import { getGeoInfo, sendDiscordLog } from "./discord";
import { nanoid } from "nanoid";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ── Games ────────────────────────────────────────────────────────────────────
  games: router({
    list: publicProcedure.query(async () => {
      return listGames();
    }),
  }),

  // ── Tokens ───────────────────────────────────────────────────────────────────
  tokens: router({
    generate: publicProcedure
      .input(z.object({
        gameId: z.number(),
        gameName: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        const ip =
          (ctx.req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
          (ctx.req.socket as any)?.remoteAddress ||
          "unknown";
        const token = nanoid(32);
        await insertToken({ token, gameId: input.gameId, gameName: input.gameName, ip });
        return { token };
      }),
  }),

  // ── Visits ───────────────────────────────────────────────────────────────────
  visits: router({
    track: publicProcedure
      .input(z.object({
        gameId: z.number(),
        gameName: z.string(),
        token: z.string(),
        userAgent: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const ip =
          (ctx.req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
          (ctx.req.socket as any)?.remoteAddress ||
          "unknown";
        const geo = await getGeoInfo(ip);
        await insertVisit({
          ip: geo.ip, country: geo.country, city: geo.city, isp: geo.isp,
          gameId: input.gameId, gameName: input.gameName,
          token: input.token, userAgent: input.userAgent ?? null,
        });
        sendDiscordLog({
          ip: geo.ip, country: geo.country, city: geo.city, isp: geo.isp,
          gameName: input.gameName, token: input.token, userAgent: input.userAgent,
        }).catch(() => {});
        return { ok: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
