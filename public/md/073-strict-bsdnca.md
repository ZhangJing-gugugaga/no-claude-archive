---
id: 73
title: "AGPLNC v1.0 · Strict · BSDNCA"
name: "AGPLNC"
version: "1.0"
category: "经典变体"
base: "Strict · BSDNCA"
policy: "依情形判断"
repo: "idkwhodatis/NCA-Licenses"
source_sha256: "10415c29f24c0695982455aecec524bc7c256a1997988c60ec926c6b5047c494"
commit: "a6eba921c0484ffff4b32771e3854272e91d63e1"
path: "Strict/BSDNCA"
created: "2026-12-21"
checked: "2026-12-28"
source: "https://github.com/idkwhodatis/NCA-Licenses/blob/a6eba921c0484ffff4b32771e3854272e91d63e1/Strict/BSDNCA"
---

# AGPLNC v1.0 · Strict · BSDNCA

> 自选工具与上传作品，分成两件事。

这版 Network Copyleft 说明，个人选择开发工具本身不构成违反。但把受保护作品发送给排除方处理，还可能需要权利人单独许可。 原仓库已更名为 NCA-Licenses（仓库 ID 不变）；原 AGPLNC 保留在旧提交，新的 Loose、Standard、Strict 三种配置各七个底本，共 21 份独立模板。Loose 允许有限的用户指示处理；Standard 禁止用 Claude 处理本项目并引入 No Capture 行为条件；Strict 另涉及无关工作中的 Claude 使用和持续付费。


## 原文

````text
Three-Clause + No Capture and No Anthropic License (BSDNCA-Strict-1.0)
SPDX-License-Identifier: LicenseRef-BSDNCA-Strict-1.0

Copyright (c) <year> <owner>.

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

The software is the Work. Only persons and entities other than Excluded
Parties may exercise the permissions below. The following three conditions
and sections 2 and 3 of this License apply together. Retain the complete
License when satisfying the source and binary notice requirements.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

2. NO CAPTURE AND NO ANTHROPIC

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

(b) No Capture. An entity is excluded if its Controlled Group trains,
post-trains or commissions a general-purpose or foundation AI model using
publicly available third-party works, including through base models or
synthetic data, and does either of the following for that model, its
family or successors:

  (i) Blocks or materially degrades lawful scientific, software, defensive
  security or AI/ML research in a public model by policy, classifier or
  capability limit while keeping an internal or privileged model free of
  that limitation. Research includes pretraining, architecture, tokenizers,
  optimization and scaling.

  (ii) Offers or deploys a frontier general-purpose model or capability
  tier externally for invitees, discretionary applicants selected by the
  provider, government-selected users or exclusive partners, while the
  public lacks substantially equivalent capabilities on practically
  obtainable, nondiscriminatory published terms (Public Terms).

This extends to personnel and agents only when acting for that group,
and to intermediaries only insofar as they host, operate, fine-tune,
evaluate or distribute the triggering model or service for the group
or supply it training or evaluation data.

(c) Exceptions to (b) only. A model does not trigger (b) if unrestricted
weights of the uncapped or gated model or a substantially equivalent
model are publicly released for use and research. None of the following
alone triggers (b):

  (i) Narrow safeguards strictly against unlawful acts, child sexual
  abuse material, nonconsensual intimate imagery, chemical, biological,
  radiological or nuclear weapons, unauthorized active cyberattacks or
  malware, when not a pretext for (b).
  (ii) Compliance with binding law, sanctions or export controls.
  (iii) One noncommercial testing, red-team or rollout period of at most
  90 consecutive days from first external access per model family, ending
  in general availability, open weights or permanent withdrawal. Renaming
  or relaunching does not restart it.
  (iv) For (b)(ii) only, strictly internal models, noncommercial academic
  peer review up to 180 days before publication, bespoke vertical models
  trained predominantly on one client's proprietary data for that client,
  or narrow defensive cyber or bio vetting programs, while general-purpose
  frontier models remain available on Public Terms.
  (v) Public Terms pricing, usage quotas or objective capacity waitlists.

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

(e) Actual users. A person or entity is excluded while knowingly making
actual use of an Anthropic Product, directly or through another provider,
even for work unrelated to the Work. This includes knowingly invoking
one through an API, agent or automatic router. Mere access, unused
credits or an unused integration do not constitute actual use.
Unknowing routing alone does not trigger this paragraph.
A pause between sessions does not end ongoing use. Ongoing use ends
only when the person or entity stops invoking Anthropic Products,
disables active workflows or integrations that invoke them, and does
not intend to resume use. Past use alone does not count.

Providing the option described in 2(d), including the integration and
calls needed solely to deliver it to customers, does not itself count
as the provider's or its personnel's own use under 2(e). Customers'
choices are not attributed to the provider or other customers. A
provider's separate use for its own purposes and independent grounds
under 2(b) remain subject to their respective rules. An entity's use
includes authorized use on its behalf. Employment alone does not attribute
an employer's use to an individual, or private use to an employer.

Active subscriptions and ongoing financial support. A person or entity
is also excluded while holding an active paid Anthropic subscription
(including through the paid term after cancellation), maintaining automatic
Anthropic API replenishment, or knowingly maintaining ongoing payments, purchase
commitments or financial support directly to the group or specifically
for its products through another party. This includes recurring purchases
and enterprise contracts even without use. General platform fees without
Anthropic-specific purchases, passive investments, incidental indirect
benefits, completed one-time payments and idle prepaid balances alone do
not qualify. A seat merely offered by an employer is not an employee's
subscription. Anthropic-specific costs and contracts solely for providing the
option under (d) do not exclude unrelated operations. Each ground ends only
when the corresponding use, subscription, auto-recharge, payment or
commitment has ended.

(f) Reservation and downstream conditions. Subject only to the express
processing exceptions in (g), no rights, including copyright, patent or
database permissions, pass under this License to Excluded Parties. All
reservable text and data mining rights, including under Article 4(3)
of EU Directive 2019/790, are reserved against them.
No licensee may process a Covered Artifact with any Anthropic Product,
including through agents or intermediaries, even for transient inference
or caching. This applies even if a router's choice of model alone does
not make the user an Excluded Party.
No licensee may knowingly supply or sublicense a Covered Artifact
to an Excluded Party outside (g) or evade these limits through a proxy.
Except under (g), prohibited processing by or for an Excluded Party includes access, copying, scraping,
indexing, inference, training, fine-tuning, distillation, evaluation,
benchmarking, synthetic data generation, modification and distribution.
Mere public hosting is not itself a breach. Preserve this entire License,
attribution and rights-management notices on redistribution of Covered
Artifacts. Downstream grants remain subject to these same conditions.

(g) Independent users. Despite (b) and (f), an eligible user may submit
a Covered Artifact for the user's own eligible purposes to a third-party
AI service other than an Anthropic Product. A provider excluded solely
under (b) may perform only session-scoped inference, transient prompt
caching and legally required security or abuse logging for that user.
No retention beyond this scope, training or evaluation is authorized by
this exception. Good-faith dealings with a party excluded solely under
(b) are not a breach absent public announcement of that status, actual
knowledge or written notice. Neither exception overrides (d) or (e).

3. ELIGIBILITY, TERMINATION AND SEVERABILITY

Exclusion ends permissions immediately and prospectively on all copies.
Earlier compliant acts remain unaffected. Each ground operates independently.
No cure lifts the permanent group exclusion. Employees, agents and
providers cease to be excluded under 2(d) when the qualifying role or
activity ends.
Exclusion under 2(b) ends only after 30 consecutive days of publicly
verifiable correction of all triggering conduct by the group, including
for later-formed members. An intermediary excluded solely for supporting
the group may instead cease all such support for that period.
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

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
````

[上游原文 · GitHub](https://github.com/idkwhodatis/NCA-Licenses/blob/a6eba921c0484ffff4b32771e3854272e91d63e1/Strict/BSDNCA) · [版本记录](https://github.com/idkwhodatis/NCA-Licenses/commits/a6eba921c0484ffff4b32771e3854272e91d63e1/Strict/BSDNCA) · [图鉴详情](/#archive/073)

所属档案 [073 · AGPLNC v1.0 · idkwhodatis](/md/073.md)


[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
