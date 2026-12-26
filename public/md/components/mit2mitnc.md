# MIT2MITNC

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)

工具与组件 · 迁移工具 · 核对日期 2026-12-26

用命令行或网页准备 MIT 到 MITNC 的变更，默认通过拉取请求审阅。迁移前需确认授权范围。

## 怎么用

扫描器筛选候选仓库，转换器准备许可变更，迁移模块负责提交。默认走拉取请求。维护者应先确认自己有权重新许可所有相关代码，保留第三方声明，并单独核对旧版授权。

## 关联档案

- [001 · MITNC v1.0 · the-shop](/md/001.md)

## 源码位置

仓库 luoyeETH/mit2mitnc

提交 2435a91cf2c5c728321006e54ec9146ebc660ca3

- [src/github/scanner.js](https://github.com/luoyeETH/mit2mitnc/blob/2435a91cf2c5c728321006e54ec9146ebc660ca3/src/github/scanner.js)
- [src/license/transformer.js](https://github.com/luoyeETH/mit2mitnc/blob/2435a91cf2c5c728321006e54ec9146ebc660ca3/src/license/transformer.js)
- [src/github/migrator.js](https://github.com/luoyeETH/mit2mitnc/blob/2435a91cf2c5c728321006e54ec9146ebc660ca3/src/github/migrator.js)

## 外部出处（可选）

[GitHub 核对版本](https://github.com/luoyeETH/mit2mitnc/tree/2435a91cf2c5c728321006e54ec9146ebc660ca3)

收录的是组件说明、源码位置和关联协议。资料依据上游文档与代码整理，未安装运行这些工具。本站不提供第三方软件安装包。
