/**
 * D-Music Server — Entry Point (§2.2 Modularized)
 *
 * All route handlers are organized into domain-specific modules:
 *   routes-auth.ts       — /health, /signup
 *   routes-music.ts      — /likes, /annotations, /play, /comments, /songs
 *   routes-starpower.ts  — /starpower (CRUD, checkin, consume, leaderboard boost, shop)
 *   routes-user.ts       — /profile, /creators, /role, /preferences, /themes, /export, /error-report
 *   routes-community.ts  — /community, /shared-works, /works/fork, /copyright
 *   routes-ai.ts         — /ai/lyrics, /ai/compose
 *   routes-analytics.ts  — /leaderboard, /analytics, /listening-history, /recommendations, /smart-playlist
 *   routes-social.ts     — /achievements, /notifications, /timeline-comments, /fork-tree, /mheart
 *   routes-spacetime.ts  — /spacetime (capsules, messages, location)
 *   routes-challenge.ts  — /challenges (CRUD, submit, finalize, leaderboard)
 *   routes-live.ts       — /live (sessions, presence, danmaku)
 *   routes-albums.ts     — /albums (CRUD, tracks, artwork)
 *   routes-pki.ts        — /pki (certificate management, key exchange)
 *   routes-market.ts     — /market (store, purchase, inventory)
 *   routes-diagnostics.ts— /diagnostics (health checks, performance metrics)
 *   routes-upload.ts     — /upload (file upload, management)
 *
 * Shared utilities in server-utils.ts:
 *   - ROUTE_PREFIX, kv, requireAuth, wilsonScore, song index, shared work helpers
 */

import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

// §2.2 Route modules
import { registerAuthRoutes } from "./routes/routes-auth.ts";
import { registerMusicRoutes } from "./routes/routes-music.ts";
import { registerStarpowerRoutes } from "./routes/routes-starpower.ts";
import { registerUserRoutes } from "./routes/routes-user.ts";
import { registerCommunityRoutes } from "./routes/routes-community.ts";
import { registerAiRoutes } from "./routes/routes-ai.ts";
import { registerAnalyticsRoutes } from "./routes/routes-analytics.ts";
import { registerSocialRoutes } from "./routes/routes-social.ts";
import { registerSpacetimeRoutes } from "./routes/routes-spacetime.ts";
import { registerChallengeRoutes } from "./routes/routes-challenge.ts";
import { registerLiveSessionRoutes } from "./routes/routes-live.ts";
import { registerLiveStreamRoutes } from "./services/live-stream.ts";
import { registerLiveStreamRoutes as registerLivestreamRoomRoutes } from "./routes/routes-livestream.ts";
import { registerPlaylistRoutes } from "./routes/routes-playlist.ts";
import { registerFollowRoutes } from "./routes/routes-follow.ts";
import { registerAlbumRoutes } from "./routes/routes-albums.ts";
import { registerPkiRoutes } from "./routes/routes-pki.ts";
import { registerMarketRoutes } from "./routes/routes-market.ts";
import { registerDiagnosticsRoutes } from "./routes/routes-diagnostics.ts";
import { registerUploadRoutes } from "./routes/routes-upload.ts";

const app = new Hono();

app.use('*', logger(console.log));

// §8.5 — CORS configuration (domain whitelist for security hardening)
app.use(
  "/*",
  cors({
    origin: (origin: string) => {
      // 安全加固（W8）：无 Origin 属同源/服务端调用，CORS 本不适用——不再回退通配符放行
      if (!origin) return '';
      // Figma Make 预览域（后缀白名单，限定 https 子域）与本地开发
      // （2026-12 Supabase 清退：.supabase.co 允许项已移除——无账号无服务）
      if (
        origin.endsWith('.figma.site') ||
        origin.startsWith('http://localhost:')
      ) {
        return origin;
      }
      // 未识别来源：拒绝并审计（此前放行任意来源，Mimosa 标记 CORS 过度开放）
      console.log(`[CORS] Unrecognized origin: ${origin}`);
      return '';
    },
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// ==========================================
// Register all route modules
// ==========================================
registerAuthRoutes(app);
registerMusicRoutes(app);
registerStarpowerRoutes(app);
registerUserRoutes(app);
registerCommunityRoutes(app);
registerAiRoutes(app);
registerAnalyticsRoutes(app);
registerSocialRoutes(app);
registerSpacetimeRoutes(app);
registerChallengeRoutes(app);
registerLiveSessionRoutes(app);
registerLiveStreamRoutes(app);
registerLivestreamRoomRoutes(app);
registerPlaylistRoutes(app);
registerFollowRoutes(app);
registerAlbumRoutes(app);
registerPkiRoutes(app);
registerMarketRoutes(app);
registerDiagnosticsRoutes(app);
registerUploadRoutes(app);

Deno.serve(app.fetch);
