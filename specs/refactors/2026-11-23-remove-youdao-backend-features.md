# 移除有道后端依赖功能（离线化/独立品牌）设计文档

## 1. 概述

### 1.1 问题/动机

当前客户端（GardyWork）由上游产品改造而来，其多个功能点强依赖网易有道的后端服务
（`*.youdao.com`、`api-overmind.youdao.com`、`rlogs.youdao.com` 等）。产品定位为定制化、
可离线安装的独立客户端，需要：

1. 不再跳转 / 访问任何有道域名的链接。
2. 不再出现「网易有道」「NetEase Youdao」等品牌文案。
3. 依赖有道后端的功能点暂时移除，后续再按新需求开发替换实现。

### 1.2 目标

- 客户端可离线安装运行，核心的「本地/用户自配模型」对话链路不依赖有道后端。
- 移除以有道后端为数据来源的功能点，并保留清晰的替换方向记录，供后续开发参考。

### 1.3 范围界定

仅移除「依赖有道后端」的功能点。以下能力**保留**：

- 本地工作目录、会话、记忆、技能（本地）、MCP（用户自配服务器）、定时任务。
- 用户自配的第三方模型供应商（含 Youdao Zhiyun 作为可选模型供应商，属第三方接入，非本
  应用自有后端）。

## 2. 现状分析（待移除功能点清单）

### 2.1 登录 / 账号体系

- **当前实现**：`src/renderer/services/auth.ts`、`src/main/libs/authSessionManager.ts`、
  `authLocalCallbackServer.ts`、`browserCredentials/`，通过 `lobsterai-server.youdao.com`
  做登录态交换/刷新（`getServerApiBaseUrl`）。
- **现状**：首次登录门禁已注释（自动进入游客模式），但 auth 服务、登录态校验、`X-LobsterAI-*`
  账号头仍存在。
- **替换方向**：无账号/纯本地模式；若未来需要账号，走自建后端。

### 2.2 积分 / 套餐 / 订阅

- **当前实现**：`SubscriptionTrialCampaign.tsx`、`StartupCreditCampaign`、`DailyCheckInActivity`、
  充值链接 `https://gardywork.youdao.com/portal#/pricing`（`src/main/i18n.ts`）、portal 任务页
  （`getPortalTasksUrl`）。
- **替换方向**：移除积分/套餐/每日积分礼 UI 与充值跳转；未来如需计费，接自建计费。

### 2.3 专家库（原专家广场）

- **当前实现**：`src/renderer/components/experts/ExpertPlazaView.tsx` 通过
  `getExpertStoreUrl`（`api-overmind.youdao.com/.../expert-store`）拉取专家目录。
- **现状**：本次已把「专家广场」改名为「专家库」，并把「套件」并入；但数据源仍是有道后端。
- **替换方向**：专家目录改为本地内置（打包进客户端），或接自建目录服务。

### 2.4 套件市场 / 技能市场

- **当前实现**：`KitsManager`（`getKitStoreUrl`）、技能市场（`getSkillStoreUrl`）。
- **替换方向**：本地内置套件/技能；在线市场走自建后端或第三方源。

### 2.5 应用更新检查

- **当前实现**：`getUpdateCheckUrl` / `getManualUpdateCheckUrl`（`api-overmind.youdao.com`）、
  `getFallbackDownloadUrl`（`lobsterai.youdao.com/#/download-list`）、`appUpdateCoordinator`。
- **替换方向**：移除自动更新检查；后续接自建更新源。

### 2.6 埋点 / 遥测 / 日志上报

- **当前实现**：`src/shared/analytics/constants.ts`（`LogReporterEndpoint.YoudaoAnalyzer` =
  `https://rlogs.youdao.com/rlog.php`）、`src/main/libs/mainLogReporter.ts`、
  `sanitizeForLog.ts`、`dshAnalytics.ts`、usage analytics 系列。
- **替换方向**：默认关闭全部遥测上报；后续如需，接自建或合规第三方。

### 2.7 图片 / PPT 示例素材

- **当前实现**：`getImageCreationExamplesUrl`、`getPptCreationExamplesUrl`
  （`api-overmind.youdao.com/.../image-creation-examples`、`.../ppt-creation-examples`）。
- **替换方向**：示例改为本地内置，或接自建素材服务。

### 2.8 MCP 市场

- **当前实现**：`src/main/ipcHandlers/mcp/handlers.ts` 中 `api-overmind.youdao.com/.../mcp-marketplace`。
- **替换方向**：移除在线市场；保留用户自配 MCP 服务器。

### 2.9 IM 渠道机器人（部分）

- **当前实现**：小蜜蜂（NetEase Bee）、POPO、云信（NIM）、龙虾邮箱（ClawEmail）等 IM 渠道，
  依赖有道/网易侧服务。
- **替换方向**：移除这四个渠道；保留其他第三方 IM 渠道（微信/飞书/钉钉/QQ 等）或按需自建。

### 2.10 关于页 / 帮助页的有道链接与开源项

- **当前实现**：
  - 关于页服务协议 `c.youdao.com/.../lobsterai_service.html`（`Settings.tsx`）。
  - 帮助页使用手册 `lobsterai.youdao.com/#/docs/...`、社区 `lobsterai.youdao.com/#/about`、
    联系邮箱 `lobsterai.project@rd.netease.com`。
  - 开源入口 `github.com/netease-youdao/LobsterAI`（`constants/openSource.ts`）及
    `AboutOpenSourceRows` / `AboutOpenSourceStarPrompt`。
  - 反馈隐私链接 `c.youdao.com/.../privacy.html`（`shared/feedback/constants.ts`）。
- **替换方向**：移除开源项（本项目为定制化）、有道文档/社区/联系邮箱、反馈在线入口；
  协议文案改为本地展示或自建页面。

### 2.11 HTML 分享 / 在线分享部署

- **当前实现**：`getHtmlSharePublicBaseUrl`（基于 `lobsterai-server.youdao.com`）。
- **替换方向**：移除在线分享；本地分享/导出保留。

## 3. 方案设计

### 3.1 后端端点收敛

- 将 `src/main/libs/endpoints.ts` 中依赖有道的端点函数改为「返回空 / 抛出明确错误 / 由调用方
  在功能被移除后不再调用」，核心是**不再发起对 `*.youdao.com` 的网络请求**。
- 移除或停用 `mainLogReporter` 等遥测上报入口。

### 3.2 功能 UI 移除

- 登录、积分/套餐/每日积分礼、专家库在线目录、套件/技能在线市场、更新检查、MCP 市场、
  在线分享、相关 IM 渠道的入口与界面移除。
- 关于/帮助页的有道链接与开源项移除。

### 3.3 品牌残留清理

- 用户可见的 `LobsterAI` / `网易有道` / `NetEase Youdao` 文案清除（本次已大部分完成）。
- 内部标识符（`X-LobsterAI-*` 头、`<!-- LobsterAI managed -->` 数据迁移标记、日志消息、
  登录回调 HTML 标题、系统提示词）按需统一为 `GardyWork`，其中**数据迁移标记改动需谨慎**
  （影响旧数据目录识别）。

## 4. 实施步骤

1. 停用遥测/埋点上报（`mainLogReporter`、analytics 端点）。
2. 停用更新检查（`appUpdateCoordinator`、更新相关 IPC）。
3. 移除登录/积分/套餐/每日积分礼 UI 与后端调用。
4. 移除专家库/套件/技能/MCP 在线市场（改为本地内置或空态）。
5. 移除在线图片/PPT 示例、HTML 在线分享。
6. 移除小蜜蜂/POPO/云信/龙虾邮箱 IM 渠道。
7. 清理关于/帮助页有道链接与开源项。
8. 全量复核 `*.youdao.com` / `netease` / `LobsterAI` 残留，确保无网络请求与可见文案。

## 5. 涉及文件（主要）

- `src/main/libs/endpoints.ts`、`src/main/libs/mainLogReporter.ts`、`src/main/libs/appUpdateCoordinator.ts`
- `src/renderer/services/auth.ts`、`src/main/libs/authSessionManager.ts`、`authLocalCallbackServer.ts`
- `src/renderer/components/SubscriptionTrialCampaign.tsx`、`DailyCheckInActivity.tsx`、`StartupCreditCampaign`
- `src/renderer/components/experts/ExpertPlazaView.tsx`、`components/kits/KitsManager.tsx`
- `src/main/ipcHandlers/mcp/handlers.ts`
- `src/renderer/components/Settings.tsx`、`WelcomeDialog.tsx`、`constants/openSource.ts`、`shared/feedback/constants.ts`
- IM 渠道相关：`src/main/im/`、`src/shared/platform/constants.ts`
- 品牌/遥测：`src/shared/analytics/constants.ts`、`src/common/coworkErrorClassify.ts`

## 6. 验证计划

- 离线（断网）启动客户端，确认：核心会话/本地模型可用、无报错弹窗、无对 `*.youdao.com` 的
  网络请求（可用抓包/日志确认）。
- `npx tsc`、`npm run compile:electron`、`npm test` 通过。
- 逐项确认被移除功能的入口不再出现在 UI。

## 7. 后续替换方向（供未来开发参考）

| 已移除功能 | 未来替换方向 |
|-----------|-------------|
| 登录/账号 | 自建账号体系（如需） |
| 积分/套餐/计费 | 自建计费或第三方支付 |
| 专家库在线目录 | 本地内置专家目录 / 自建目录服务 |
| 套件/技能在线市场 | 本地内置 / 自建市场 |
| 应用更新 | 自建更新源 / 应用商店分发 |
| 遥测/埋点 | 自建或合规第三方 |
| 图片/PPT 示例 | 本地内置素材 |
| MCP 市场 | 自建市场 / 仅用户自配 |
| IM 渠道（小蜜蜂/POPO/云信/龙虾邮箱） | 按需自建或接其他第三方 |
| 在线分享 | 本地导出分享 / 自建分享服务 |
