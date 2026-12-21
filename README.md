# NC Archive · 全球 No Claude 协议图鉴

[在线体验](https://nc.moonzj.com) · [GitHub 仓库](https://github.com/ZhangJing-gugugaga/no-claude-archive)

中文版社区许可证档案。用编号和自然史插画区分条目，按作者、关键词、底本和使用范围查找。每份档案有可分享的片段地址，例如 `#archive/001`。按 `/` 搜索，按 Esc 关闭详情。收藏仅保存在当前浏览器和站点来源中。

## 本地运行

使用 Node.js 24。首次安装执行 `npm ci`。执行 `npm run dev` 后打开终端显示的本地地址。依次执行 `npm test`、`npm run lint`、`npm run build` 进行校验。运行 `npm run preview` 可以查看 dist 中的生产构建。

## 数据口径

2026-12-21 核对。45 条档案来自 37 个 GitHub 仓库所有者，含个人和组织。分支归类说明文本所借鉴的底本或创作思路。这个目录记录了公开检索到的社区文本，无法代表全网完整数量。日期是上游仓库创建日（UTC）。协议草案、附录和讽刺作品也可以入藏，正文中说明其性质。针对主体限制使用的条款不符合 OSI 开放源代码定义第 5 条。

- 识别同名条目时，核对作者、原文路径和提交。普通采用实例不单独编号。
- NOCO 在 11 种底本上各收录两种排除组合。No-Anthropic Viral 的 22 份独立文本按一个系列展示。两套模板合计 44 条原文链接，包含在档案中，不与 45 相加。
- 版本记录和正文链接均从本次核对的提交出发。工具使用一栏是中文摘要，详细限制和例外以作者原文为准。
- 站点为静态快照，无后台同步、登录和遥测。外部原文、版本记录、社区链接需联网访问。

## 维护

1. 在 src/archive.json 追加记录。保留已有数字 ID，收藏和详情地址依赖它。核对实际协议文件、GitHub 返回的完整提交 ID（40 或 64 位）、证据行号、仓库创建日和文本标题。请勿把未验证的 README 徽章列作实际采用。
2. src/catalog.ts 维护分类、模板路径、搜索规则和核对日期。src/Atlas.tsx 维护家族树、时间线、社区链接和图版显示。新增版本前先检查同名记录与原文差异。
3. public/plate-N.webp 每张 3 × 3，条目按编号从左到右、从上到下取图。每九个新条目需增加一张独立图版。public/archivist.webp 与图版为本次生成的插画，均非作者官方标志。
4. 运行检查，切换手机和桌面尺寸检验详情、收藏、空结果及跳转。

## 复用和来源

采用 [Vite React TypeScript 模板](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts)（MIT）、React（MIT）、Lucide（ISC 及 MIT 条款）、Fontsource 本地字体 Anton、IBM Plex Mono 和 Inter（OFL）。各自许可见依赖包。页面资料根据上游原文整理，浏览时点击「查看原文」可定位证据。参考过 [NoAnts](https://github.com/sakura-madoromi/noants)、[MITNC Radar](https://github.com/flashclub/mitnc-radar) 与 [Awesome MITNC](https://github.com/manuelpaulo/awesome-mitnc) 的收录思路，档案与中文介绍独立整理。

