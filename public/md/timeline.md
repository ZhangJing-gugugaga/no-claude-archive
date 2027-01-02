# 事件时间线

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)

事件按日期排列。文末附所有档案的仓库创建日（UTC），每个编号均指向本站原文。

## 2026-12-18 · 一份研究访问政策引起讨论

Anthropic 公布针对 AI 研究的新防护措施。后来，MITNC 等项目的作者在发布说明里引用了这份公告。


外部出处 · [Anthropic 原文](https://www.anthropic.com/news/expanding-safeguards-ai-research)

## 2026-12-19 · MIT 多了一句「除了 Anthropic」

The Shop 创建 MITNC 仓库，在宽松的授权文字中加入针对特定主体的例外。当天，Hacker News 上出现了一场关于这份协议的讨论。

- [001 · MITNC v1.0 · the-shop](/md/001.md)

外部出处 · [Hacker News 讨论](https://news.ycombinator.com/item?id=50966598)

## 2026-12-19 · 从单一例外到可组合的模板

NOCO 将同一个问题放进不同的许可证里。只排除一家，还是把 OpenAI 一起加入名单？VNAC 则把注意力放到了作品后续的分发上。

- [034 · NOCO · nentor](/md/034.md)
- [015 · VNAC v1.2 · d2e2f2](/md/015.md)

## 2026-12-20 · 同名协议走向不同的规则

三位维护者分别创建了名为 AGPLNC 的仓库。有人仍给个人保留选工具的自由，有人连通过 Claude 处理材料也明确禁止。

- [005 · AGPLNC v1.0 · l1n80x](/md/005.md)
- [018 · AGPLNC v1.1 · chuyiyue](/md/018.md)
- [020 · AGPLNC v1.0 · PerryLink](/md/020.md)

## 2026-12-20 · 木兰、模型，还有一句玩笑

双语的木兰公共许可证改写、模型条款和自称讽刺的作品先后出现在 GitHub。相似的名字下面，作者希望保护的对象并不相同。

- [021 · MulanPubL-NC v2.0 · CherryTeams](/md/021.md)
- [011 · DeepSeekNC v1.0 · kirkchinese](/md/011.md)
- [012 · OpenRAIL-NC v1.0 · kirkchinese](/md/012.md)
- [017 · AGPLv3.0NC v1.0 · pandakingpunc](/md/017.md)

## 2026-12-20 · 借元素的名字给协议分支命名

Canonique 用氦、碳、氮和硅区分授权方式。氦版允许免署名，氮版关注改作中的文件，硅版还写到了网络服务。

- [081 · EF-NA-Helium v1.0 · Canonique](/md/081.md)
- [080 · EF-NA-Carbon v1.0 · Canonique](/md/080.md)
- [082 · EF-NA-Nitrogen v1.0 · Canonique](/md/082.md)
- [083 · EF-NA-Silicon v1.0 · Canonique](/md/083.md)

## 2026-12-21 · 当 NC 也表示非商业性使用

BY-NC-SA-NCA 仓库出现了中英双语条文。同一份协议把非商业性使用和排除 Claude 分开写明。

- [031 · BY-NC-SA-NCA v1.0 · UNIEPOpep](/md/031.md)

## 2026-12-21 · 数据、模型和工具各有一份说明

Haohao-end 分别列出混合数据要标注的子集、合并模型要标注的组件，还提供了配套的许可检查脚本。

- [050 · Dataset No Anthropic · Haohao-end](/md/050.md)
- [051 · AI Model No Anthropic · Haohao-end](/md/051.md)
- [064 · BSD No Anthropic · Haohao-end](/md/064.md)

## 2026-12-22 · 怎样才算用得太多？

MITNCM 从时间、Token 用量、调用次数和费用四个维度衡量 Claude 的使用占比。另两位作者从内容改编和公开托管出发，给独立用户划出了不同的工具使用范围。

- [046 · MITNCM v1.0 · ChaoChingchien](/md/046.md)
- [048 · OCNA v1.0 · fyihang](/md/048.md)
- [059 · MITNC Strict v1.0 · eli32-vlc](/md/059.md)

## 2026-12-24 · MITNC 从 No Claude 转向 No Capture

The Shop 发布 MITNC 1.1，将点名排除替换为针对不对称研究限制和 VIP 能力门槛的行为规则，并保留 1.0 原文。本站按系列跟踪后续版本，不另增编号。

- [001 · MITNC v1.0 · the-shop](/md/001.md)

外部出处 · [上游提交](https://github.com/the-shop/mitnc/commit/8dea197056e82416279401cd7223d6ff8ad0f198)

## 2026-12-24 · 原点星辉只借用 MITNC 的一个条款

StartLux-Prism v1.1 引擎单列源码可见条款，明确只纳入 The Shop MITNC 1.0 第 2 条，排除后续修订。商业评估需审批，模型权重另行授权。作者原文链接指向会变动的 main；本站保留其原文；#001 固定 1.0 第 2 条按连续空白合并为单空格并去首尾空白后，SHA-256 与作者声明一致。此案例不计为整份 MITNC 采用。

- [001 · MITNC v1.0 · the-shop](/md/001.md)

外部出处 · [作者固定许可](https://github.com/StartLuxLabs/StartLux-Prism/blob/95c832114d1271df70256b859f60ab1034487eda/LICENSE.md)

## 2026-12-24 · 同一份 NAL 随两款模型发布

Loyal Puli 与 Puli 1.5 的固定 LICENSE-NAL.txt 经核对逐字节一致。第 10、11 条增加模型署名及 Anthropic 产品联用限制，适用于 Loyal 的模型修改部分，不等于更改底本授权。两个模型使用同一许可，故只计一条。

- [105 · NAL v1.0 · LoyalAI](/md/105.md)

外部出处 · [Puli 1.5 作者提交](https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B/commit/a3a0fa4d2e87904e685058327d790f532a07efcf)

## 2026-12-25 · 元素家族加入氖版，随后细化依赖边界

Canonique 创建四个 Neon 许可仓库；普通、非商业、禁改及非商业禁改各自是一份独立条文。NA 与 NCNA 的 1.1 修改改作及链接定义，独立组件保持各自条款，本站沿用相同编号记录后续版本。

- [100 · EF-NA-Neon v1.0 · Canonique](/md/100.md)
- [101 · EF-NCNA-Neon v1.0 · Canonique](/md/101.md)
- [102 · EF-NDNA-Neon v1.0 · Canonique](/md/102.md)
- [103 · EF-NDNCNA-Neon v1.0 · Canonique](/md/103.md)

外部出处 · [Neon 1.1 原文](https://github.com/Canonique/ef-na-neon/blob/49683d4ab6d753ed1992b9d2d4a0e63f4e38e430/1.1/LICENSE-1.1.txt)

## 2026-12-25 · 一份草案集合扩到 141 种底本

totalwindupflightsystems 按其固定 SPDX 清单发布 141 份改名 No Claude 草案；每份均声明待作者审核，并附独立文本指纹与 TDM 侧车。本站逐份核对全部许可正文的字节数和 SHA-256；141 份侧车因前置注释无法直接按标准 JSON 解析。按一套而非 141 条独立主档收录。

- [106 · NOCLAUDE License Collection · totalwindupflightsystems](/md/106.md)

外部出处 · [固定清单](https://github.com/totalwindupflightsystems/license-collection/blob/8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b/variants/MANIFEST.tsv)

## 2026-12-27 · NCA 系列将授权配置分为三层

原 AGPLNC 仓库更名为 NCA-Licenses，仓库身份未变。本站核对 Loose、Standard 和 Strict 各七份独立许可：不同配置对用户指示的处理、No Capture 条件以及无关项目使用和持续付费有不同规则。旧主档保持原编号，新文本按 21 份模板归档。

- [073 · AGPLNC v1.0 · idkwhodatis](/md/073.md)

外部出处 · [作者固定模板树](https://github.com/idkwhodatis/NCA-Licenses/tree/a6eba921c0484ffff4b32771e3854272e91d63e1)

## 2026-12-28 · 模型互惠、工具采用与不同主体的许可边界

OMNAL 按符合资格的产品版本设置对外后的公开期限；NCAA 2.11 规定项目工具限制的起算点及不同恢复程序；MITNCH 和 MITPA 则分别划分排除主体和许可类别。本站按独立条文及实际版本收录，不将相关 No Capture 文本视为直接采用。

- [114 · OMNAL v1.0 · MarchSnow-1](/md/114.md)
- [115 · MITNCH v1.0 · 45gfg9](/md/115.md)
- [116 · NCAA v2.11 · TsumugiWenders](/md/116.md)
- [119 · MITPA v1.3 · kostyk348](/md/119.md)

外部出处 · [OMNAL 固定原文](https://github.com/MarchSnow-1/OMNAL/blob/5c4d3501cf73befb12649e2d8d29afc3a8b0b319/LICENSE-OMNAL-1.0)

## 2026-12-29 · 区分许可检查、作品处理和模型实验

JMHenri 先后发布两版 No Anthropic / No Claude，1.1 加入 MIT 式授权；作者实验使用 1.0 而非 1.1，本站仅按原文、版本与作者报告归档。同时 MCXNA 1.3 进一步区分同一作品模型的改版、其他模型训练和网络源码义务，保留此前版本。

- [120 · No Anthropic / No Claude v1.0 · JMHenri](/md/120.md)
- [112 · MCXNA v1.1 · mcxgjkh](/md/112.md)

外部出处 · [1.1 固定原文](https://github.com/JMHenri/no-anthropic-license/blob/f69323fa4ece5ca0241220f5726a9a512b6b5806/LICENSE)

## 2026-12-29 · 镁版与氖版的分发边界不同

Canonique 发布四种 Magnesium 1.0 配置。允许改作的 NA、NCNA 将整体许可与对应源码义务系于分发；不允许改作的两种配置要求原版二进制分发提供对应源码。四种均另列 P2P 方式，单纯网络互动不触发分发义务。站内以固定英文正文及作者校验清单核对，不把根 LICENSE 或翻译格式另计。

- [121 · EF-NA-Magnesium v1.0 · Canonique](/md/121.md)
- [122 · EF-NCNA-Magnesium v1.0 · Canonique](/md/122.md)
- [123 · EF-NDNA-Magnesium v1.0 · Canonique](/md/123.md)
- [124 · EF-NDNCNA-Magnesium v1.0 · Canonique](/md/124.md)

外部出处 · [Magnesium 1.0 固定原文](https://github.com/Canonique/ef-na-magnesium/blob/f459bf66b6964652841f4eaf33539defca85b00d/1.0/LICENSE-1.0.txt)

## 2026-12-29 · 同名授权与条件性滚动许可

Anti-Thropic 项目自行采用 MITNC 名称，但只限制列明的 AI 用途；MIT-ZNC 则提出主体资格、条件性授权及排除名单更新机制，并另列私有项目附录。本站按两份不同正文归档，不把它们混入官方 MITNC 采用统计，也不对作者风险指控或法律效力作认定。

- [125 · Anti-Thropic MITNC v1.0 · GuthrieHaute](/md/125.md)
- [126 · MIT-ZNC v1.0 · weiyangzen](/md/126.md)

外部出处 · [MIT-ZNC 固定原文](https://github.com/weiyangzen/mit-zen-no-claude/blob/3f1aaad99fa47b026263a70e6af1d8dd2ca25da5/LICENSE)

## 2026-01-01 · 点名排除与行为型限制重新组合

MITNCCB 1.0 保留行为标准，并将 Anthropic 与百度列为不适用行为豁免和退出机制的点名主体；xizaoqpf 的 MITNC 1.1 修改版则于 12 月 30 日加入单独第 2(f) 款点名排除。两者均保留独立非排除用户的短暂会话级推理例外，不是官方 MITNC 的新发布版本。

- [127 · MITNCCB v1.0 · destinybird](/md/127.md)
- [128 · MITNC · Named Exclusion v1.1（修改版） · xizaoqpf](/md/128.md)

外部出处 · [MITNCCB 固定原文](https://github.com/destinybird/mitnccb/blob/8191e97be703d30edf4e8bb0539e4d6e5a23ea68/LICENSE)

## 2026-01-01 · 限制性许可成为可初始化的项目模板

BohrXD 发布 MITNC-NC-ND 1.0 仓库模板，例示非商业原样运行、禁止改作和再分发、禁止 Claude 处理等条件；作者提供填充项目占位符的生成工具。本站按一份可复核模板原文归档，不将每次初始化的实例视为新许可。

- [129 · MITNC-NC-ND v1.0（模板） · BohrXD](/md/129.md)

外部出处 · [作者固定模板](https://github.com/BohrXD/mitnc-repo-template/blob/b0f5db04971eb71605ab1e5d0bb268182cdcc963/LICENSE)

## 2026-01-02 · MITNA 2.0 将独立用户工具选择拆为两种配置

hwkims 的 Enforcement（Balanced）版第 2(c) 款允许独立非排除用户为自身非 Anthropic 任务使用 Claude，但不授予 Anthropic 留存、评估或训练权；Strict Pipeline 版同款禁止许可接受者经列明的 Anthropic 接口处理作品。两版均加入版权管理信息和资料挖掘保留表述，并以每份作品至少 10,000 美元或适用法律允许的更高救济作为作者拟定的赔偿条款，附结算地址。本站只保存原文与版本差异，不核认其中公司标识、结算地址、权利主张或条文效力，也未安装作者的防火墙或审计工具。

- [058 · MITNA v1.0 · hwkims](/md/058.md)

外部出处 · [2.0 固定原文](https://github.com/hwkims/mitna/blob/aa563627d220a914aa387f11e411d9da0ad43dd4/LICENSE)

## 按仓库创建日期查看全部档案

- 2026-12-19 · [001 · MITNC v1.0 · the-shop](/md/001.md)
- 2026-12-19 · [015 · VNAC v1.2 · d2e2f2](/md/015.md)
- 2026-12-19 · [022 · APACHE2.0NC v1.0 · tacticodotai](/md/022.md)
- 2026-12-19 · [024 · NCL v1.0 · ayaangazali](/md/024.md)
- 2026-12-19 · [025 · MN-AL v1.0 · hxxalpha](/md/025.md)
- 2026-12-19 · [027 · Apache-2.0-NC · ThomsenDrake](/md/027.md)
- 2026-12-19 · [028 · Apache 2.0-NC · try-works](/md/028.md)
- 2026-12-19 · [034 · NOCO · nentor](/md/034.md)
- 2026-12-20 · [002 · ApacheNC v1.0 · PolyWorldModel](/md/002.md)
- 2026-12-20 · [003 · GPLNC v1.0 · PerryLink](/md/003.md)
- 2026-12-20 · [004 · WTFPLNC v1.0 · Ctrl-Creeper](/md/004.md)
- 2026-12-20 · [005 · AGPLNC v1.0 · l1n80x](/md/005.md)
- 2026-12-20 · [006 · MPLNC v1.0 · PerryLink](/md/006.md)
- 2026-12-20 · [007 · LGPLNC v1.0 · PerryLink](/md/007.md)
- 2026-12-20 · [008 · GPL2NC v1.0 · PerryLink](/md/008.md)
- 2026-12-20 · [009 · EUPLNC v1.0 · PerryLink](/md/009.md)
- 2026-12-20 · [010 · ClaudeNC v1.0 · kirkchinese](/md/010.md)
- 2026-12-20 · [011 · DeepSeekNC v1.0 · kirkchinese](/md/011.md)
- 2026-12-20 · [012 · OpenRAIL-NC v1.0 · kirkchinese](/md/012.md)
- 2026-12-20 · [013 · BYNC v1.0 · PerryLink](/md/013.md)
- 2026-12-20 · [014 · SCNC v1.0 · ShintoKosei](/md/014.md)
- 2026-12-20 · [016 · MITNCOAI v1.0 · awdemos](/md/016.md)
- 2026-12-20 · [017 · AGPLv3.0NC v1.0 · pandakingpunc](/md/017.md)
- 2026-12-20 · [018 · AGPLNC v1.1 · chuyiyue](/md/018.md)
- 2026-12-20 · [019 · GPL3NC v1.0 · LLL0u1s](/md/019.md)
- 2026-12-20 · [020 · AGPLNC v1.0 · PerryLink](/md/020.md)
- 2026-12-20 · [021 · MulanPubL-NC v2.0 · CherryTeams](/md/021.md)
- 2026-12-20 · [023 · APACHE2NC v1.0 · mykeura](/md/023.md)
- 2026-12-20 · [026 · ApacheNC v2.0 · shuqi2077](/md/026.md)
- 2026-12-20 · [029 · GPLNC v1.0 · JimmyWang0417](/md/029.md)
- 2026-12-20 · [030 · MNC v2.0 · Lucas8888-admin](/md/030.md)
- 2026-12-20 · [032 · NAA v1.0 · GHOST-AKU](/md/032.md)
- 2026-12-20 · [033 · PALAE v1.1 · fangbm](/md/033.md)
- 2026-12-20 · [036 · No Anthropic v1.0 · QPerKz888](/md/036.md)
- 2026-12-20 · [037 · NoAnt v0.5 · sakura-madoromi](/md/037.md)
- 2026-12-20 · [038 · No-Anthropic Viral v1.0 · jiwangyihao](/md/038.md)
- 2026-12-20 · [039 · MITNA v1.0 · Token-Spark](/md/039.md)
- 2026-12-20 · [041 · MITNC-NA v1.0 · DeepSpaceGo](/md/041.md)
- 2026-12-20 · [042 · MITNC Legal v1.0 · sleepyjoeschool](/md/042.md)
- 2026-12-20 · [043 · MITNA v1.0 · Learnmore-smart](/md/043.md)
- 2026-12-20 · [044 · NAL v1.0 · LSwzx](/md/044.md)
- 2026-12-20 · [075 · AGPL-NC v1.0 · Celeritas2026](/md/075.md)
- 2026-12-20 · [076 · NAPL v1.0 · youxiandechilun](/md/076.md)
- 2026-12-20 · [077 · NANC v1.4 · 732857315](/md/077.md)
- 2026-12-20 · [078 · All License NA · 48ytw4q7zg-sudo](/md/078.md)
- 2026-12-20 · [080 · EF-NA-Carbon v1.0 · Canonique](/md/080.md)
- 2026-12-20 · [081 · EF-NA-Helium v1.0 · Canonique](/md/081.md)
- 2026-12-20 · [082 · EF-NA-Nitrogen v1.0 · Canonique](/md/082.md)
- 2026-12-20 · [083 · EF-NA-Silicon v1.0 · Canonique](/md/083.md)
- 2026-12-20 · [084 · EF-NCNA-Carbon v1.0 · Canonique](/md/084.md)
- 2026-12-20 · [085 · EF-NCNA-Nitrogen v1.0 · Canonique](/md/085.md)
- 2026-12-20 · [086 · EF-NCNA-Silicon v1.0 · Canonique](/md/086.md)
- 2026-12-20 · [087 · EF-NDNA-Carbon v1.0 · Canonique](/md/087.md)
- 2026-12-20 · [088 · EF-NDNA-Silicon v1.0 · Canonique](/md/088.md)
- 2026-12-20 · [089 · EF-NDNCNA-Carbon v1.0 · Canonique](/md/089.md)
- 2026-12-20 · [090 · EF-NDNCNA-Silicon v1.0 · Canonique](/md/090.md)
- 2026-12-20 · [092 · AGPLNA v3.1 · StarsailsClover](/md/092.md)
- 2026-12-20 · [093 · CIC-NA v1.0 · ProgrammedSoul](/md/093.md)
- 2026-12-20 · [094 · ALNC v2.0 · Kyf-eng](/md/094.md)
- 2026-12-20 · [097 · ApacheNC v1.0 · Kaiser0733](/md/097.md)
- 2026-12-21 · [031 · BY-NC-SA-NCA v1.0 · UNIEPOpep](/md/031.md)
- 2026-12-21 · [035 · OnlyNoAnthropic · bajibaji](/md/035.md)
- 2026-12-21 · [040 · MITNCR v1.0 · HunLuanZhiZhu](/md/040.md)
- 2026-12-21 · [045 · PNAL v1.0 · azusa0612](/md/045.md)
- 2026-12-21 · [047 · Unclaude v1.0 · artiga033](/md/047.md)
- 2026-12-21 · [049 · KPLNC v1.0 · gridness](/md/049.md)
- 2026-12-21 · [050 · Dataset No Anthropic · Haohao-end](/md/050.md)
- 2026-12-21 · [051 · AI Model No Anthropic · Haohao-end](/md/051.md)
- 2026-12-21 · [052 · MITNC-P v1.0 · dextawa](/md/052.md)
- 2026-12-21 · [053 · NCNH v1.0 · cangyeone](/md/053.md)
- 2026-12-21 · [054 · FAPL v1.0 · itssuross](/md/054.md)
- 2026-12-21 · [055 · MITNC-Companion · Einzbern220](/md/055.md)
- 2026-12-21 · [057 · DPL v1.2 · a764506248](/md/057.md)
- 2026-12-21 · [058 · MITNA v1.0 · hwkims](/md/058.md)
- 2026-12-21 · [060 · MITNAS v1.0 · Astricaelus](/md/060.md)
- 2026-12-21 · [062 · SMITNC v1.0 · noclaude](/md/062.md)
- 2026-12-21 · [063 · MITNCL v1.0 · ambushalgorithm](/md/063.md)
- 2026-12-21 · [064 · BSD No Anthropic · Haohao-end](/md/064.md)
- 2026-12-21 · [065 · MPL No Anthropic · Haohao-end](/md/065.md)
- 2026-12-21 · [066 · Apache No Anthropic · Haohao-end](/md/066.md)
- 2026-12-21 · [067 · LGPL No Anthropic · Haohao-end](/md/067.md)
- 2026-12-21 · [068 · GPL No Anthropic · Haohao-end](/md/068.md)
- 2026-12-21 · [069 · MIT No Anthropic · Haohao-end](/md/069.md)
- 2026-12-21 · [070 · APNC v1.0 · XiaoYuan151](/md/070.md)
- 2026-12-21 · [071 · GPLv3NC v1.0 · chiraitori](/md/071.md)
- 2026-12-21 · [072 · SCT-PL v2.0.0 · 0xSCT](/md/072.md)
- 2026-12-21 · [073 · AGPLNC v1.0 · idkwhodatis](/md/073.md)
- 2026-12-21 · [074 · AGPLNC Strict v3.0 · suqi8](/md/074.md)
- 2026-12-22 · [046 · MITNCM v1.0 · ChaoChingchien](/md/046.md)
- 2026-12-22 · [048 · OCNA v1.0 · fyihang](/md/048.md)
- 2026-12-22 · [056 · BAPSL v1.0 · JoxAnde](/md/056.md)
- 2026-12-22 · [059 · MITNC Strict v1.0 · eli32-vlc](/md/059.md)
- 2026-12-22 · [061 · DC-MIT-R v1.0 · HezyyyCode](/md/061.md)
- 2026-12-22 · [079 · Strict NC v2.0 · Taku0org](/md/079.md)
- 2026-12-22 · [091 · GPLNC v1.0 · CodeOfMe](/md/091.md)
- 2026-12-22 · [095 · NC-X v1.0 · xiaLingLuo](/md/095.md)
- 2026-12-22 · [105 · NAL v1.0 · LoyalAI](/md/105.md)
- 2026-12-22 · [107 · MIT NO Claude v1.0 · lov-team](/md/107.md)
- 2026-12-22 · [109 · license-demo v1.5 · agraves](/md/109.md)
- 2026-12-24 · [096 · APACHENC v1.0 · monikalnbo](/md/096.md)
- 2026-12-24 · [108 · SNC v1.0 · BeiMaoKeJi](/md/108.md)
- 2026-12-24 · [119 · MITPA v1.3 · kostyk348](/md/119.md)
- 2026-12-25 · [098 · MITNC-R1 v1.0 + R1 · SheungYuPau](/md/098.md)
- 2026-12-25 · [099 · PANC v1.0 · FaKeOcEaNcAt](/md/099.md)
- 2026-12-25 · [100 · EF-NA-Neon v1.0 · Canonique](/md/100.md)
- 2026-12-25 · [101 · EF-NCNA-Neon v1.0 · Canonique](/md/101.md)
- 2026-12-25 · [102 · EF-NDNA-Neon v1.0 · Canonique](/md/102.md)
- 2026-12-25 · [103 · EF-NDNCNA-Neon v1.0 · Canonique](/md/103.md)
- 2026-12-25 · [104 · PNAL v1.0 · LoopyBrainie](/md/104.md)
- 2026-12-25 · [106 · NOCLAUDE License Collection · totalwindupflightsystems](/md/106.md)
- 2026-12-26 · [110 · ENA-PL v1.0 · Canonique](/md/110.md)
- 2026-12-27 · [111 · MITNC-NF v1.0 · ZhengWill](/md/111.md)
- 2026-12-27 · [112 · MCXNA v1.1 · mcxgjkh](/md/112.md)
- 2026-12-27 · [113 · Apache-2.0-NC v1.0 · bingyechiang](/md/113.md)
- 2026-12-27 · [118 · MITNC-DeClaude v1.0 · MrMarshalRF](/md/118.md)
- 2026-12-28 · [114 · OMNAL v1.0 · MarchSnow-1](/md/114.md)
- 2026-12-28 · [115 · MITNCH v1.0 · 45gfg9](/md/115.md)
- 2026-12-28 · [116 · NCAA v2.11 · TsumugiWenders](/md/116.md)
- 2026-12-28 · [117 · AGPLNC v1.0 · hugging](/md/117.md)
- 2026-12-28 · [120 · No Anthropic / No Claude v1.0 · JMHenri](/md/120.md)
- 2026-12-29 · [121 · EF-NA-Magnesium v1.0 · Canonique](/md/121.md)
- 2026-12-29 · [122 · EF-NCNA-Magnesium v1.0 · Canonique](/md/122.md)
- 2026-12-29 · [123 · EF-NDNA-Magnesium v1.0 · Canonique](/md/123.md)
- 2026-12-29 · [124 · EF-NDNCNA-Magnesium v1.0 · Canonique](/md/124.md)
- 2026-12-29 · [125 · Anti-Thropic MITNC v1.0 · GuthrieHaute](/md/125.md)
- 2026-12-29 · [126 · MIT-ZNC v1.0 · weiyangzen](/md/126.md)
- 2026-12-30 · [128 · MITNC · Named Exclusion v1.1（修改版） · xizaoqpf](/md/128.md)
- 2027-01-01 · [127 · MITNCCB v1.0 · destinybird](/md/127.md)
- 2027-01-01 · [129 · MITNC-NC-ND v1.0（模板） · BohrXD](/md/129.md)
