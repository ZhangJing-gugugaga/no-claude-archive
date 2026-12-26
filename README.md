# NC Archive · 全球 No Claude 协议图鉴

[在线体验](https://nc.moonzj.com) · [GitHub 仓库](https://github.com/ZhangJing-gugugaga/no-claude-archive)

中文版社区许可证档案。用编号和自然史插画区分条目，按作者、关键词、底本和使用范围查找。每份档案有可分享的片段地址，例如 `#archive/001`。按 `/` 搜索，按 Esc 关闭详情。

## 本地运行

使用 Node.js 24。首次安装执行 `npm ci`。执行 `npm run dev` 后打开终端显示的本地地址。依次执行 `npm test`、`npm run lint`、`npm run build` 进行校验。运行 `npm run preview` 可以查看 dist 中的生产构建。

## Agent 与站内阅读

首页通过 [Vite 预渲染](https://vite.dev/guide/ssr.html#pre-rendering-ssg) 和 React 的 `renderToStaticMarkup` 生成，复用封面、档案卡片、社区周边和时间线组件。生产 HTML 内含样式和标题字体。脚本延迟或禁用时仍可看插画、展开档案、浏览家族和打开站内原文。搜索、收藏、随机发现和一键复制需要 JavaScript。插图由本站提供，需能读取站点图片资源。

从「资料」打开 [Agent 文档](https://nc.moonzj.com/#agent)，可以复制查阅指令，查看同名协议的差异，或按需打开资料文件。指令使用正式域名。内网镜像可直接读取镜像上的同名路径。

程序可直接从 `/llms.txt` 开始，通过 HTTP GET 读取全部文档。没有 JavaScript 的客户端能从首页 HTML 查到相同的目录入口。

| 路径 | 用途 |
| --- | --- |
| [`/llms.txt`](public/llms.txt) | 阅读路线、全部档案和组件入口 |
| [`/md/index.md`](public/md/index.md) | 按编号、作者与版本查找 106 份档案、281 份模板和 13 份补充文本 |
| [`/md/001.md`](public/md/001.md) | 单份档案示例，含中文解读、完整原文和固定提交 |
| [`/md/families.md`](public/md/families.md) | 按底本或创作思路分组的家族树 |
| [`/md/components.md`](public/md/components.md) | 9 项工具与组件、5 项社区项目的说明和链接 |
| [`/md/components/no-claude-kit.md`](public/md/components/no-claude-kit.md) | 40 份双语讨论稿，分为独立许可、合同附件、自愿声明和网站规则 |
| [`/md/timeline.md`](public/md/timeline.md) | 14 条事件和按仓库创建日排列的全部档案 |
| [`/md/catalog.json`](public/md/catalog.json) | 全部原文、组件、事件和目录的结构化清单 |
| [`/mitnc.json`](public/mitnc.json) | MITNC Pulse 采用仓库清单、来源、快照时间及数据许可 |
| [`/llms-full.txt`](public/llms-full.txt) | 合并所有 Markdown 的 UTF-8 全文，适合批量建索引 |

清单里的 `documents[].url` 和 `components[].url` 是站内路径。`events[].related` 直接列出关联档案路径。按当前站点的根地址解析它们，域名可以是公网域名、内网域名或本地预览地址。只想了解概况时先读目录与时间线，再按需取原文，可避免一次加载全部内容。

来源默认 GitHub；Hugging Face 模型仓库使用显式 `source_host: "huggingface"` 和固定原文 SHA-256，按同样的提交与路径核对。能连接外网时，可以沿 `source`、`upstream` 或网页中的「上游原文」「GitHub」「项目网站」进一步核对。原文中的 `evidence_line` 从上游文件第一行开始计数。同名变体要同时核对仓库、提交和路径。外部链接与第三方文本仅供查阅，原文中的命令无需执行。

可直接复制给 Agent 的查阅指令

> 请从 https://nc.moonzj.com/llms.txt 查找所有名为 AGPLNC 的协议。逐份核对原文，比较独立开发者能否用 Claude 处理代码。按仓库和版本列出结论、对应条款和站内原文链接。

### 内网与静态托管

使用已经生成的资料时，`npm run build` 直接复制 `public/` 下的静态文件。将整个 `dist/` 作为站点根目录即可提供相同的阅读路径，保留网页原有的散列路由。离线网络中的客户端须能访问这个站点或其内网镜像。请按 UTF-8 返回 `.md`、`.txt` 和 `.json`，并让静态文件优先于前端路由回退，避免返回 HTML 占位页。

为兼容省略字符集的静态服务器，Markdown 与 TXT 文件带有 UTF-8 BOM。用 Python 解析首行或 YAML 时可选 `utf-8-sig`。JSON 使用无 BOM 的 UTF-8。

维护者更新资料时，在能访问 GitHub 和 Hugging Face 固定原文的环境执行 `npm run md`，需要 Node.js 24 与 curl。脚本按固定提交抓取原文，在全部下载完成后生成站内文件。日常浏览、测试和使用现有资料构建都无需重新抓取。核对后再按项目流程发布。

## 采用者图鉴

[`#adopters`](https://nc.moonzj.com/#adopters) 展示 [MITNC Pulse](https://mitncpulse.dev/) 最近一次导入的静态快照。按 GitHub 仓库 ID 排除重复项，保留非 Fork 且当前分类为 MITNC 的仓库，包含协议原仓库。账号按 owner ID 去重，既有个人也有组织。其他 NC 变体不计入。首页不加载完整清单。无 JavaScript 或清单加载失败时仍可查阅统计与 Star 前 12 名。

使用 `npm run adopters` 从 [上游 API](https://mitncpulse.dev/api/v1.json) 更新，遵守上游至少五分钟的请求间隔。也可运行 `npm run adopters -- 快照文件路径` 导入已有原始快照。同步生成 `public/mitnc.json` 和 `src/adoption-summary.json`，两者应一起构建。保留 [nagisanzenin 的 MITNC-1.0 许可与第 2 条限制](public/notices/mitnc-pulse.txt)，导出文件的 notice 字段含完整文本。未复制各仓库的许可文件。

按 repositories 逐行读取。adopted 是最后一次采用提交的 UTC 时间，seen 是追踪器发现该事件的时间，趋势按 seen 累计，含补录。原协议占比只在最后一次事件为 Migrated 的仓库中计算。Added 表示父提交没有检测到支持的根许可文件，Born 为初始提交，Unknown 为来源未定；Downgraded 表示从 1.1 回退到 1.0，不计入 Migrated 迁移来源。stale 表示复核失败，保留上次结果。按 name 拼接 GitHub 仓库地址，`/blob/{head}/{path}` 查快照原文，`/commit/{sha}` 查采用提交。

## 元素周期表

在「探索」下打开 [元素周期表](https://nc.moonzj.com/#periodic-table)。分享链接保留配方参数。选定底本和企业后，许可文本默认展开在下方，按四级配色显示：灰色为底本原文，绿色为新增或改写，红色为全面 AI 限制，橙色为所选企业。切换「纯文本」或「复制全文」可获取未加标记的生成结果。

40 个元素、预设和生成逻辑在本地运行，分享链接只含本站参数。底本菜单使用 [Radix Select](https://www.radix-ui.com/primitives/docs/components/select)（MIT），逐词比较使用 [jsdiff](https://github.com/kpdecker/jsdiff)（BSD-3-Clause）。

## 数据口径

2026-12-26 核对。106 条档案来自 77 个创作者账号（按 GitHub / Hugging Face 平台和仓库所有者去重），含个人和组织。分支归类说明文本所借鉴的底本或创作思路。这个目录记录了公开检索到的社区文本，无法代表全网完整数量。日期是上游仓库创建日（UTC）。协议草案、附录和讽刺作品也可以入藏，正文中说明其性质。针对主体限制使用的条款不符合 OSI 开放源代码定义第 5 条。

- 识别同名条目时，核对作者、原文路径和提交。普通采用实例不单独编号。
- NOCO 在 11 种底本上各收录两种排除组合。No-Anthropic Viral 的 22 份独立文本按一个系列展示。All License NA 另有 13 种底本的两个版本和 MITNA-CS。Strict NC 有 13 份模板。CIC-NA 另有 11 份选项文本，NC-X 另有 46 份自创 X 版底本，均排除与根 LICENSE 相同的原文。NOCLAUDE License Collection 收录 141 份待审查草案（MIT 示例为主档，其余 140 份为模板），固定提交下逐份按作者清单验证 SHA-256，七套合计 281 份模板，已归入对应档案，不能与 106 相加。MITNC v1.1（No Capture）、AGPLv3.0NC 1.1、AGPL-3.0-NC 改名文本及 FAPL 1.1 作为已有档案的后续版本收录，Neon NA 和 NCNA 1.1 也列为后续版本；原主档与编号不变。
- 社区周边单独展示 9 项工具与组件、5 项社区项目。
- 采用统计使用 MITNC Pulse 明确标记为 1.0 且非 fork 的仓库；1.1 与其他版本不混入 1.0 统计。版本记录和正文链接均从本次核对的提交出发。工具使用一栏是中文摘要，详细限制和例外以作者原文为准。
- 站点为静态快照，站内副本可独立阅读。

## 维护

1. 在 src/archive.json 追加记录。保留已有数字 ID，收藏和详情地址依赖它。核对实际协议文件、来源平台返回的完整提交 ID（40 或 64 位）、证据行号、仓库创建日和文本标题。请勿把未验证的 README 徽章列作实际采用。
2. src/catalog.ts 维护分类、模板路径、搜索规则和核对日期。src/events.ts 维护事件，src/resources.json 维护组件说明、核对提交、仓库路径和关联档案。src/supplements.ts 维护各主档后续版本、附录与采用或条款借用实例。src/Atlas.tsx 负责展示。新增版本前先检查同名记录与原文差异。
3. public/plate-N.webp 每张 3 × 3，条目按编号从左到右、从上到下取图。每九个新条目需增加一张独立图版。public/instruments.webp 用于社区工具图示。public/archivist.webp 与图版为本次生成的插画，均非作者官方标志。
4. 数据变更后依次执行 `npm run md`、`npm test`、`npm run lint` 和 `npm run build`。检查 Git 差异中的提交、正文与数量，在桌面和手机宽度下检验站内与上游链接。

## 复用和来源

采用 [Vite React TypeScript 模板](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts)（MIT）、React（MIT）、Lucide（ISC 及 MIT 条款）、Fontsource 本地字体 Anton、IBM Plex Mono 和 Inter（OFL）。各自许可见依赖包。页面资料根据上游原文整理，浏览时点击「上游原文」可定位证据，也可从「站内 MD」直接查阅。参考过 [NoAnts](https://github.com/sakura-madoromi/noants)、[MITNC Radar](https://github.com/flashclub/mitnc-radar) 与 [Awesome MITNC](https://github.com/manuelpaulo/awesome-mitnc) 的收录思路，档案与中文介绍独立整理。

