# mitnc-audit

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)

工具与组件 · 供应链审计 · 核对日期 2026-12-25

读取锁文件或软件物料清单（SBOM），对照 MITNC 与 Apache 2.0-NC 的记录。附 GitHub Action。

## 怎么用

可从锁文件或软件物料清单定位依赖，再核对代码仓库里对应版本的许可。仓库同时跟踪 MITNC 与 Apache 2.0-NC。清单中的名字和包内实际许可可能不同，须核对分发版本。

## 关联档案

- [001 · MITNC v1.0 · the-shop](/md/001.md)
- [028 · Apache 2.0-NC · try-works](/md/028.md)

## 源码位置

仓库 alesha-pro/mitnc-radar

提交 a47fbf3cd2cce6521ed47cb3ffc868d0f61ed7f7

- [cli/src/scan.ts](https://github.com/alesha-pro/mitnc-radar/blob/a47fbf3cd2cce6521ed47cb3ffc868d0f61ed7f7/cli/src/scan.ts)
- [cli/src/parsers/sbom.ts](https://github.com/alesha-pro/mitnc-radar/blob/a47fbf3cd2cce6521ed47cb3ffc868d0f61ed7f7/cli/src/parsers/sbom.ts)
- [action.yml](https://github.com/alesha-pro/mitnc-radar/blob/a47fbf3cd2cce6521ed47cb3ffc868d0f61ed7f7/action.yml)

## 外部出处（可选）

[GitHub 核对版本](https://github.com/alesha-pro/mitnc-radar/tree/a47fbf3cd2cce6521ed47cb3ffc868d0f61ed7f7)

收录的是组件说明、源码位置和关联协议。资料依据上游文档与代码整理，未安装运行这些工具。本站不提供第三方软件安装包。
