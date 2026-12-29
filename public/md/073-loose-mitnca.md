---
id: 73
title: "AGPLNC v1.0 · Loose · MITNCA"
name: "AGPLNC"
version: "1.0"
category: "经典变体"
base: "Loose · MITNCA"
policy: "依情形判断"
repo: "idkwhodatis/NCA-Licenses"
source_sha256: "0d28d4f398091088d7573c21a4a73dca59551e91f086df0bf20d791c890eb77c"
commit: "a6eba921c0484ffff4b32771e3854272e91d63e1"
path: "Loose/MITNCA"
created: "2026-12-21"
checked: "2026-12-29"
source: "https://github.com/idkwhodatis/NCA-Licenses/blob/a6eba921c0484ffff4b32771e3854272e91d63e1/Loose/MITNCA"
---

# AGPLNC v1.0 · Loose · MITNCA

> 自选工具与上传作品，分成两件事。

这版 Network Copyleft 说明，个人选择开发工具本身不构成违反。但把受保护作品发送给排除方处理，还可能需要权利人单独许可。 原仓库已更名为 NCA-Licenses（仓库 ID 不变）；原 AGPLNC 保留在旧提交，新的 Loose、Standard、Strict 三种配置各七个底本，共 21 份独立模板。Loose 允许有限的用户指示处理；Standard 禁止用 Claude 处理本项目并引入 No Capture 行为条件；Strict 另涉及无关工作中的 Claude 使用和持续付费。


## 原文

````text
MIT-style + No Anthropic License (MITNCA-Loose-1.0)
SPDX-License-Identifier: LicenseRef-MITNCA-Loose-1.0

Copyright (c) <year> <copyright holders>

LICENSE STATUS AND INDEPENDENCE

This is a custom source-available license. Its restrictions on eligible
recipients and permitted uses are incompatible with the Open Source
Definition. It is not approved by the Open Source Initiative (OSI).

References to other licenses identify their sources, explain differences
or specify terms incorporated here. They do not imply affiliation with,
sponsorship by or endorsement by any upstream author, license steward,
organization or trademark holder. All third-party trademarks belong to
their respective owners.

1. LICENSE GRANT

Only recipients who are not Excluded Parties are eligible. The Software
includes the Work. All permissions below are subject to sections 2 and 3,
which form part of this permission notice.

Permission is hereby granted, free of charge, to any eligible recipient obtaining a copy of this software and
associated documentation files (the "Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the
following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial
portions of the Software.

2. NO ANTHROPIC

(a) Scope. The Work includes the licensed material and its accompanying
documentation, code, data, configurations, benchmarks and weights.
A Covered Artifact is the Work, a substantial portion, or a modification
of it, including a dataset, synthetic corpus, benchmark or fine-tuned
weights to the extent they incorporate or adapt protected material from
the Work. Independent material and unrelated end-user applications are
not covered merely by association. No model output or weight is presumed
to be a derivative work.

An Excluded Party is anyone within (b), (d) or (e), subject to the limits
below. A Controlled Group includes the entity, its predecessors, successors,
assignors and assigns, entities controlling it, controlled by it or under
common control, and coordinating joint ventures and funded proxies. Control
means majority voting power or power to direct management or policy.

(b) and (c) Reserved. No conduct-based exclusion applies.

(d) Permanent exclusion. Anthropic, PBC and its Controlled Group are
permanently excluded. All current employees are excluded, even in
their personal capacity, until employment ends. Contractors and
agents are excluded while acting for the group.
An Anthropic Product means any past, present or future model, tool,
product or service developed or provided by that group, including Claude,
Claude Code, APIs, SDKs and agents, regardless of branding, host, gateway,
reseller or underlying model.

An independent third-party provider is excluded under this paragraph
only to the extent it enables, hosts, routes, operates or distributes
an Anthropic Product. This includes the Anthropic-specific work of
connecting, maintaining and supporting that option. Shared infrastructure
is covered only when and insofar as it serves that option. Neither the
provider's other business nor its other models, customer workloads or
personnel are excluded merely by association. An independent multi-model
service does not itself become an Anthropic Product by offering one.

(e) Independent users. An otherwise eligible user may choose any tool,
including Claude Code, subject to (g). Use of, or payment for, an
Anthropic Product alone does not disqualify a user. The exclusion of
the provider's Anthropic operations remains in force except for the
limited processing below.

(f) Reservation and downstream conditions. Subject only to the express
processing exceptions in (g), no rights, including copyright, patent or
database permissions, pass under this License to Excluded Parties. All
reservable text and data mining rights, including under Article 4(3)
of EU Directive 2019/790, are reserved against them.

No licensee may knowingly supply or sublicense a Covered Artifact
to an Excluded Party outside (g) or evade these limits through a proxy.
Except under (g), prohibited processing by or for an Excluded Party includes access, copying, scraping,
indexing, inference, training, fine-tuning, distillation, evaluation,
benchmarking, synthetic data generation, modification and distribution.
Mere public hosting is not itself a breach. Preserve this entire License,
attribution and rights-management notices on redistribution of Covered
Artifacts. Downstream grants remain subject to these same conditions.

(g) User-directed processing. Despite (d) and (f), an eligible user may
submit a Covered Artifact for the user's own purposes to an Anthropic
Product directly or through an intermediary. Only to carry out that
user's request, the service and intermediaries have limited permission
for necessary transmission, session-scoped inference, transient caching
and legally required security or abuse logging. No other retention or
reuse is authorized. This exception gives no permission to use the Work
to build, improve, operate or test the provider's own products or Claude
integrations beyond processing the request, or for training, evaluation,
benchmarking or distillation. It grants no independent employee access.

3. ELIGIBILITY, TERMINATION AND SEVERABILITY

Exclusion ends permissions immediately and prospectively on all copies.
Earlier compliant acts remain unaffected. Each ground operates independently.
No cure lifts the permanent group exclusion. Employees, agents and
providers cease to be excluded under 2(d) when the qualifying role or
activity ends.

Eligibility returns prospectively unless another exclusion or an
uncured termination applies.

A breach terminates permissions. For otherwise eligible recipients,
termination and reinstatement for breaches of other parts of this
License follow any specific termination terms stated or incorporated
elsewhere in this License; otherwise, curing the breach within 30 days
after written notice reinstates permissions. A compliant
downstream recipient does not lose rights solely for an upstream breach.
Invalid terms are severable to the extent permitted by law. Nothing here
restricts non-waivable rights or grants rights beyond the licensor's
authority.

4. WARRANTY AND LIABILITY

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO
EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
USE OR OTHER DEALINGS IN THE SOFTWARE.
````

[上游原文 · GitHub](https://github.com/idkwhodatis/NCA-Licenses/blob/a6eba921c0484ffff4b32771e3854272e91d63e1/Loose/MITNCA) · [版本记录](https://github.com/idkwhodatis/NCA-Licenses/commits/a6eba921c0484ffff4b32771e3854272e91d63e1/Loose/MITNCA) · [图鉴详情](/#archive/073)

所属档案 [073 · AGPLNC v1.0 · idkwhodatis](/md/073.md)


[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
