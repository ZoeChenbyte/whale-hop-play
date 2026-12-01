# 鲸鲸跳一跳 · 本地版向抖音兴趣卡工程迁移清单

目标迁移工程：`/Users/bytedance/Documents/Douyin Select/little-whale-hop-771269`
当前状态：**本地版已构建并验收通过，等待用户确认后执行迁移。**

---

## 一、待上传的新美术素材（`assets/art/` → `upload-assets/`）

1. **12 张游戏资源（待放入 `upload-assets/` 并通过 `interest-card-cli push` + `reply` 换取永久 HTTPS 地址）**：
   - 世界封面（3:4，640×854 WebP）：`world-road.webp`, `world-candy.webp`, `world-city.webp`, `world-sky.webp`（同步覆盖 `src/assets/` 同名文件作同源兜底）
   - 3D 远景环幕（16:9，1024×576 WebP）：`sky-road.webp`, `sky-candy.webp`, `sky-city.webp`, `sky-sky.webp`
   - 平台 PBR 表面贴图（1:1，512×512 WebP）：`tex-road-ice.webp`, `tex-candy-dunhuang.webp`, `tex-city-archive.webp`, `tex-sky-diy.webp`
2. **1 张 Feed 宿主背景横图（按 `douyin-interest-card-cli/references/card-background.md` 四步由平台合成 9:16）**：
   - `feed-antarctic-hero-16x9.jpg`（2560×1440 JPG，上传后写入 `feed/feed-card.json` 的 `CardBackgroundUrl` 与 `PrimaryColor`）

---

## 二、1:1 代码与配置迁移映射表

| 本地已验证文件 | 迁移目标位置（双端同步） | 说明 |
| --- | --- | --- |
| `src/whale-original/levels.js` | `src/lib/whale-original/levels.js`<br>`opencard/src/lib/whale-original/levels.js` | 已删除原第 1 关（`meadow`/早餐），ID 重排 `1–4` |
| `src/whale-original/engine.js` | `src/lib/whale-original/engine.js`<br>`opencard/src/lib/whale-original/engine.js` | 含南极涌浪/里程碑/纵身一跃、敦煌构件/交棒、零号无框之门/孢子、实验室滑板/流星 |
| `src/whale-original/progress.js` | `src/lib/whale-original/progress.js`<br>`opencard/src/lib/whale-original/progress.js` | `ACTIVE_IDS=[1,2,3,4]`，`version:2` 自动迁移旧 `version:1`（`2..5 -> 1..4`） |
| `src/whale-original/worlds.js` | `src/lib/whale-original/worlds.js`<br>`opencard/src/lib/whale-original/worlds.js` | 删除 `meadow`，更新四关调色板与作者推荐 |
| `src/whale-original/models.js` | `src/lib/whale-original/models.js`<br>`opencard/src/lib/whale-original/models.js` | 移除早餐 GLTF，保留 `user-props.glb` / `voxel-whale.glb` |
| `src/whale-original/resources.js` | `src/lib/whale-original/resources.ts`<br>`opencard/src/lib/whale-original/resources.ts` | 将 `./assets/art/*` 替换为平台上传返回的永久 HTTPS，`./assets/base/*` 对齐既有平台 CDN |
| `src/whale-original/scene.js` | `src/lib/whale-original/scene.js`<br>`opencard/src/lib/whale-original/scene.js` | 移除 `meadow`/早餐，已接入 4 张 16:9 环幕、4 张 1:1 贴图与 4 关高光 3D 演出 |
| `src/whale-original/visual.js` | `src/lib/whale-original/visual.js`<br>`opencard/src/lib/whale-original/visual.js` | 移除 `meadow`/`eggImpact`，改用 `activeWorld` 驱动塔与实验室 |
| 落地页 / 卡面壳同步 | `src/lib/hud-assets.ts`, `src/lib/card-assets.ts`,<br>`src/pages/index/{index.tsx,web-ui.tsx}`,<br>`opencard/src/pages/index/index.tsx`,<br>`feed/feed-card.json` | 清除 `meadow`/早餐残留文件，更新 `ACTIVE_LEVEL_IDS = [1,2,3,4]`、`DEFAULT_LEVEL_ID = 1`、`PageIndex = pages/index/index?levelId=1` |

---

## 三、Interest Card 规范逐项核对

- [x] Three.js 版本锁定 `0.160.1`，零 r187 独有 API，已验证 WebGL 1/2 兼容。
- [x] `src/whale-original/*` 零 DOM 依赖，仅通过 DI `host` 与 `THREE` 交互。
- [x] OpenCard 核心输入只依赖离散 `start/end/cancel` + 12px 滑幅取消，不依赖 `touchmove` 或 `OrbitControls`。
- [x] 保留原版小鲸鱼主角形象、`loading-profile.webp` 侧面跳、建筑关体素方块鲸鱼。
- [x] 12 张新图片均已压缩至 22KB–127KB WebP，总计 < 930KB，不引入 Meshopt 新 GLB。
