# Claude PR Detector

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)

工具与组件 · PR 复核提示 · 核对日期 2027-01-01

华中科技大学开源社团的 GitHub Actions 检查器，区分 PR/提交中的 Claude 明确署名、普通关键词引用和独立风格分。项目自身采用 MITNC-1.1，不是新协议。

## 怎么用

README 说明结果仅供人工复核，标记 partial 或 unavailable 而非把缺失数据当未命中。作者留出测试对 80 个历史对照误报 15 个、87 个有 Claude 署名的 PR 漏报 37 个，仅衡量风格分相对作者样本标签；本站未复现实验，不据此判断实际来源、服务商留存或许可违规。

## 关联档案

- [001 · MITNC v1.0 · the-shop](/md/001.md)

## 源码位置

仓库 hust-open-atom-club/claude-pr-detector

提交 f890580907eb7e29c2797bfdc23ce5df76c08669

- [README.md](https://github.com/hust-open-atom-club/claude-pr-detector/blob/f890580907eb7e29c2797bfdc23ce5df76c08669/README.md)
- [calibration/README.md](https://github.com/hust-open-atom-club/claude-pr-detector/blob/f890580907eb7e29c2797bfdc23ce5df76c08669/calibration/README.md)
- [LICENSE](https://github.com/hust-open-atom-club/claude-pr-detector/blob/f890580907eb7e29c2797bfdc23ce5df76c08669/LICENSE)

## 外部出处（可选）

[GitHub 核对版本](https://github.com/hust-open-atom-club/claude-pr-detector/tree/f890580907eb7e29c2797bfdc23ce5df76c08669)

收录的是组件说明、源码位置和关联协议。资料依据上游文档与代码整理，未安装运行这些工具。本站不提供第三方软件安装包。
