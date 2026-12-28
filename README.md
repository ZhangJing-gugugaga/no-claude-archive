<div align="center">

  <img src="public/favicon.svg" alt="NC Archive 标识" width="72" height="72" />

  # NC Archive

  **全球 No Claude 协议图鉴**

  *An independent, illustrated archive of No Claude and No Anthropic licenses.*

  [![Website](https://img.shields.io/badge/Website-nc.moonzj.com-334155?style=flat-square)](https://nc.moonzj.com/)
  [![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-B91C1C?style=flat-square)](LICENSE)
  [![Deployment](https://github.com/ZhangJing-gugugaga/no-claude-archive/actions/workflows/nc-archive-deploy.yml/badge.svg?branch=main)](https://github.com/ZhangJing-gugugaga/no-claude-archive/actions/workflows/nc-archive-deploy.yml)
  [![Node.js](https://img.shields.io/badge/Node.js-24-339933?style=flat-square)](https://nodejs.org/)

  [**在线图鉴**](https://nc.moonzj.com/) · [协议原文目录](https://nc.moonzj.com/md/index.md) · [Agent 文档](https://nc.moonzj.com/llms.txt) · [开发与维护](docs/MAINTENANCE.md)

  <img src="public/archivist.webp" alt="背着档案柜的寄居蟹档案管理员" width="440" />

</div>

## 项目简介

NC Archive 是一份独立维护的、以中文为主的许可证档案，记录社区公开发布的 No Claude / No Anthropic 协议及其衍生文本。项目使用编号、自然史图版与家族分类组织档案，并为每个条目保留作者、版本、上游路径、固定提交及对应原文。

我们关注的是**原始条款、版本演变与可复核的证据**，而非仅凭仓库名称、徽章或转述判断许可。站内收录并不表示对其法律效力的认定，也不代表原作者、Anthropic 或任何第三方机构的官方立场。

## 档案概览

截至 **2026-12-28** 核验快照：

| 主档 | 套装模板 | 补充文本 | 原文文档 |
| :---: | :---: | :---: | :---: |
| **119** | **302** | **16** | **477** |

模板与补充文本归属于相应主档，不重复计算为独立协议。最新数据及核对日期以[站内目录](https://nc.moonzj.com/md/index.md)为准。

## 核心功能

| 模块 | 说明 |
| --- | --- |
| [协议图鉴](https://nc.moonzj.com/#archive) | 浏览、搜索和收藏独立编号的档案，核对中文摘要与上游原文。 |
| [家族树](https://nc.moonzj.com/#tree) | 按 MIT、Apache、GPL 等底本与创作思路梳理协议之间的关联。 |
| [采用者图鉴](https://nc.moonzj.com/#adopters) | 基于 MITNC Pulse 的公开快照，展示 MITNC-1.0 非 Fork 仓库采用情况。 |
| [元素周期表](https://nc.moonzj.com/#periodic-table) | 交互式组合许可底本与排除对象，查看逐词变更及生成文本。 |
| [社区周边](https://nc.moonzj.com/#community) · [时间线](https://nc.moonzj.com/#timeline) | 汇总相关工具、社区项目、历史事件与版本演变。 |
| [Agent 文档](https://nc.moonzj.com/#agent) | 提供可直接抓取的 Markdown、JSON 和全文文本，不依赖网页交互。 |

插画用于识别档案，非协议作者的官方标志。元素周期表中的组合文本仅供研究和讨论，不是法律建议。

## 快速开始

要求：**Node.js 24**，使用 npm 安装锁定依赖。

```bash
git clone https://github.com/ZhangJing-gugugaga/no-claude-archive.git
cd no-claude-archive
npm ci
npm run dev
```

执行项目校验与生产构建：

```bash
npm test
npm run lint
npm run build
npm run preview
```

构建产物位于 `dist/`，可部署到静态服务器。更新原始数据时先执行 `npm run md`，需要访问 GitHub 与 Hugging Face 的固定来源。完整说明见[维护指南](docs/MAINTENANCE.md)。

## 供程序与 Agent 使用

本站通过静态 HTML 预渲染和独立数据文件提供无 JavaScript 的可读入口。所有公开资源可使用 HTTP GET 获取：

| 路径 | 内容 |
| --- | --- |
| [`/llms.txt`](https://nc.moonzj.com/llms.txt) | 建议阅读路径及档案索引 |
| [`/md/index.md`](https://nc.moonzj.com/md/index.md) | 中文完整目录 |
| [`/md/001.md`](https://nc.moonzj.com/md/001.md) | MITNC-1.0 档案示例，含证据与原文 |
| [`/md/catalog.json`](https://nc.moonzj.com/md/catalog.json) | 机器可读档案、来源与关联数据 |
| [`/mitnc.json`](https://nc.moonzj.com/mitnc.json) | MITNC Pulse 采用快照及数据许可声明 |
| [`/llms-full.txt`](https://nc.moonzj.com/llms-full.txt) | 合并全文，适合批量索引 |

建议先读取目录，再按需请求档案，引用时同时记录作者、协议版本、提交 SHA 与原始文件路径。

## 目录结构

```text
src/                    应用源码与档案数据
  archive.json          主档与套装模板
  resources.json        社区工具及资料
  events.ts             历史事件与时间线
  supplements.ts        补充文本及后续版本
public/                 插画、原文副本、机器可读资料
  md/                   按档案生成的 Markdown 与 JSON
  notices/              第三方许可与归属声明
scripts/                固定来源抓取、文档生成与采用快照
tests/                  数据和生成规则的回归检查
docs/                   开发与维护指南
```

## 收录原则与贡献

欢迎通过 [Issues](https://github.com/ZhangJing-gugugaga/no-claude-archive/issues) 提供新协议线索、勘误或失效来源。

- 提供原作者仓库、具体协议文件、固定提交与相关条款；仅出现 README 徽章不等于原创协议或实际采用。
- 独立创作与同作者的后续版本分别处理；镜像、未改动的 Fork 和普通采用实例不另设主档。
- 保留既有编号，区分原作者文本、中文整理及第三方声明；新增条目按项目流程生成资料和插图。
- 记录公开检索的静态快照及核验时间，不将其宣称为全网完整数量。

## 技术与来源

使用 Vite、React、TypeScript、Lucide、Radix UI、jsdiff 和本地 Fontsource 字体。采用统计由 [MITNC Pulse](https://mitncpulse.dev/) 提供上游数据；[NoAnts](https://github.com/sakura-madoromi/noants)、[MITNC Radar](https://github.com/flashclub/mitnc-radar) 和 [Awesome MITNC](https://github.com/manuelpaulo/awesome-mitnc) 为相关社区参考。第三方代码及数据的归属与许可见[维护指南](docs/MAINTENANCE.md)及 [public/notices/](public/notices/)。

## 许可

本项目著作权人有权授权的原创源码、文档及整理内容采用 [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE)，SPDX 标识为 `LicenseRef-MITNC-1.0`。许可证文本源自 [the-shop 的固定 v1.0 版本](https://github.com/the-shop/mitnc/blob/c60939f0d38bcd3368c16680de33d2cf96adb87a/LICENSE)，只替换了版权署名。

MITNC-1.0 是源代码可用许可证（source-available），**并非 OSI 认可的开源许可证**。完整授权、排除对象、限制及例外以根目录 [LICENSE](LICENSE) 为准。

第三方协议原文、上游数据、第三方代码、字体和依赖包均保留其自身的版权及许可，不因本站收录而被重新授权。

---

<div align="center">

NC Archive · Maintained by [ZhangJing-gugugaga](https://github.com/ZhangJing-gugugaga)

</div>
