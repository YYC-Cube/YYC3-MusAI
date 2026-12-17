// YYC³ music-utils — 基础工具层（cn / API 传输 / 会话 / 本地模式 / 音频上下文 / 加密 / 偏好 / 性能注册表 / AI 端点）
//
// 历史注记（2026-12 Supabase 清退）：'./supabase' 惰性 GoTrue 客户端已移除——
// 项目无 Supabase 账号，主链路自 W8-P0 起即走 apiClient 栈（VITE_API_BASE + session JWT）。
export * from './cn';
export {
  API_BASE,
  ApiError,
  apiFetch,
  apiFetchStrict,
  LOCAL_MODE,
  isAbortError,
  createAbortError,
  throwIfAborted,
} from './apiClient';
export * from './session';
export * from './api';
export * from './localMode';
export * from './audioContext';
export * from './crypto';
export * from './preferences';
export * from './canvasPerfRegistry';
export * from './aiEndpoints';
// monitoring.js 通过子路径引入：import { ... } from '@yyc3/music-utils/monitoring'
