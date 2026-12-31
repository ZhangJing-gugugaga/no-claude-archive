# 工具与社区项目

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)

收录的是组件说明、源码位置和关联协议。资料依据上游文档与代码整理，未安装运行这些工具。本站不提供第三方软件安装包。

## 工具与组件

- [vetolic](/md/components/vetolic.md) · 依赖扫描 · 直接读取项目和已安装依赖里的许可文件，查找点名 AI 公司或限制模型训练的条款。
- [mitnc-guard](/md/components/mitnc-guard.md) · 运行时组件 · 为 MCP 服务、模型网关和 HTTP 请求提供策略检查。仓库还包含 Python 的 ASGI 和 LiteLLM 适配器。
- [MITNC Pulse](/md/components/mitnc-pulse.md) · 采用快照 · 按提交查看项目何时采用、更改或移除 MITNC。可通过 RSS 订阅，也能读取 JSON。
- [mitnc-audit](/md/components/mitnc-audit.md) · 供应链审计 · 读取锁文件或软件物料清单（SBOM），对照 MITNC 与 Apache 2.0-NC 的记录。附 GitHub Action。
- [MITNC.fyi](/md/components/mitnc-fyi.md) · 采用追踪 · 从中文看板和历史快照追踪迁移记录。仓库提供命令行工具，可在本地核对许可文件。
- [MIT2MITNC](/md/components/mit2mitnc.md) · 迁移工具 · 用命令行或网页准备 MIT 到 MITNC 的变更，默认通过拉取请求审阅。迁移前需确认授权范围。
- [MITNC License Check](/md/components/mitnc-license-check.md) · 文本比对 · 用 Python 对照 MITNC 1.0 模板。比对时忽略第一行匹配的版权声明，并统一空白字符。
- [No Claude Kit](/md/components/no-claude-kit.md) · 条款草案 · 按场景查阅中英双语草案，涵盖提示词、智能体技能、API、模型输出和商业合同附件。
- [No Anthropic Checker](/md/components/no-anthropic-checker.md) · 仓库检查 · 针对 Haohao-end 的许可系列，核对 LICENSE 文本指纹、README 链接和 LicenseRef 标识是否一致。
- [Claude PR Detector](/md/components/claude-pr-detector.md) · PR 复核提示 · 华中科技大学开源社团的 GitHub Actions 检查器，区分 PR/提交中的 Claude 明确署名、普通关键词引用和独立风格分。项目自身采用 MITNC-1.1，不是新协议。

## 社区项目与创作

- [MITNC Radar](/md/components/mitnc-radar.md) · 项目追踪 · 按根目录授权、子目录文件和徽章查看 MITNC 的采用记录。
- [NoAnts](/md/components/noants.md) · 条款对比 · 把多份 No Claude 文本放进一张表，逐项比较工具使用和例外。
- [MITNC World 3D](/md/components/mitnc-world-3d.md) · 社区创作 · 曾把 GitHub 上的采用活动搬进中世纪战场。2026-12-26 复核，上游仓库及固定源码当前返回 404；保留历史记录。
- [No Claude Patch](/md/components/no-claude-patch.md) · 配套工具 · 了解仓库提示、工具权限和许可证各自能起什么作用。
- [Awesome MITNC](/md/components/awesome-mitnc.md) · 项目名单 · 按项目浏览 MITNC 的采用实例和维护者整理的资料。
- [NCRL 1.0](/md/components/ncrl.md) · 相关 No Capture · No Capture Reciprocal Library License 作者参考 MITNC-1.1 与 Open Claude，将模型互惠义务与主体、用途条件结合；正文不点名公司，不计入直接 No Claude 协议或采用。
- [No-Anthropic License Benchmark](/md/components/no-anthropic-license-bench.md) · 作者实验 · JMHenri 发布的多 Agent 实验，测试副本与 #120 的 1.0 正文 blob 逐字节相同，并非 1.1。
- [PerryLink NC License Family](/md/components/perrylink-nc-family.md) · 系列与采用索引 · 作者汇总已归档的七份 PerryLink 许可证，并列出独立项目采用证据。根 LICENSE 和 #013 相同，不增主档。
- [MNCL-1.0（分卷待核验）](/md/components/mncl-pending.md) · 大体量协议线索 · MIT-No-Claude 仓库根 LICENSE 声明 10 个第 8 条分卷均为正式条款。固定 Git 树中十卷共 806,737,383 字节；非已核验全本，暂不分配主档编号。
