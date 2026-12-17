/**
 * file: sync-assets.js
 * description: 品牌资产治理校验 · yyc3-musai 全局全端 logo 唯一源存在性校验
 * author: YYC³ Team
 * version: v2.0.0
 * created: 2026-11-07
 * updated: 2026-12-18
 * status: active
 * tags: [script],[asset],[admin]
 *
 * dependencies: Node.js fs（>=16.7）
 * notes: 2026-12 品牌收敛——旧 D-Music-icons/D-MusAI.png 已退役，
 *        全局全端 logo 唯一源 = apps/m98-admin/public/yyc3-musai/（平台图标树 + logo.svg），
 *        文档图资 = apps/m98-admin/public/yyc3-family.png / yyc3-musai.png（README 顶图/中图）。
 *        本脚本不再做根 assets 复制，退化为 predev/prebuild 前的存在性守卫。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const targetRoot = path.resolve(currentDir, '..', 'public');

// 唯一源清单：缺失即告警（不阻塞构建——构建产物不硬依赖全部条目）
const REQUIRED = [
  'yyc3-musai/logo.svg',
  'yyc3-family.png',
  'yyc3-musai.png',
];

let missing = 0;

for (const entry of REQUIRED) {
  const target = path.join(targetRoot, entry);
  if (!fs.existsSync(target)) {
    console.warn(`[admin-assets] 缺失品牌资产: ${entry}`);
    missing += 1;
  }
}

if (missing > 0) {
  console.warn(`[admin-assets] 品牌资产校验：${missing} 项缺失（请从 yyc3-musai 全局 logo 包补齐）`);
} else {
  console.log('[admin-assets] 品牌资产校验通过（yyc3-musai 唯一源完整）');
}
