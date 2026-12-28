---
id: 73
title: "AGPLNC v1.0 · Strict · APCNCA"
name: "AGPLNC"
version: "1.0"
category: "经典变体"
base: "Strict · APCNCA"
policy: "依情形判断"
repo: "idkwhodatis/NCA-Licenses"
source_sha256: "dbc94e17eba1bb8971f7e3c9e68be74a55e2af97e3cc8d3b3353604ea2ac6cd0"
commit: "a6eba921c0484ffff4b32771e3854272e91d63e1"
path: "Strict/APCNCA"
created: "2026-12-21"
checked: "2026-12-28"
source: "https://github.com/idkwhodatis/NCA-Licenses/blob/a6eba921c0484ffff4b32771e3854272e91d63e1/Strict/APCNCA"
---

# AGPLNC v1.0 · Strict · APCNCA

> 自选工具与上传作品，分成两件事。

这版 Network Copyleft 说明，个人选择开发工具本身不构成违反。但把受保护作品发送给排除方处理，还可能需要权利人单独许可。 原仓库已更名为 NCA-Licenses（仓库 ID 不变）；原 AGPLNC 保留在旧提交，新的 Loose、Standard、Strict 三种配置各七个底本，共 21 份独立模板。Loose 允许有限的用户指示处理；Standard 禁止用 Claude 处理本项目并引入 No Capture 行为条件；Strict 另涉及无关工作中的 Claude 使用和持续付费。


## 原文

````text
Advanced Permissive & Contribution + No Capture and No Anthropic License (APCNCA-Strict-1.0)
SPDX-License-Identifier: LicenseRef-APCNCA-Strict-1.0

Copyright [yyyy] [name of copyright owner]

LICENSE STATUS AND INDEPENDENCE

This is a custom source-available license. Its restrictions on eligible
recipients and permitted uses are incompatible with the Open Source
Definition. It is not approved by the Open Source Initiative (OSI).

References to other licenses identify their sources, explain differences
or specify terms incorporated here. They do not imply affiliation with,
sponsorship by or endorsement by any upstream author, license steward,
organization or trademark holder. All third-party trademarks belong to
their respective owners.

This license differs from the Apache License, Version 2.0, by adding
the No Capture and No Anthropic restrictions in Part I. This is not
the Apache License, Version 2.0, and it is not affiliated with or
endorsed by the Apache Software Foundation.

PART I. CONDITIONS ON ALL GRANTS

1. SCOPE AND PRIORITY

Part II grants copyright and patent permissions only to recipients who
are not Excluded Parties. All grants, including sublicenses, are subject
to Part I sections 2 and 3 throughout their term. Part I controls any
conflict. In particular, the irrevocability of the Part II grants does
not prevent exclusion or termination under Part I. Reinstatement under
Part I does not revive patent rights terminated under Part II section 3.

References within Part II to numbered sections are local to Part II.
The Work defined there includes the material described in Part I
section 2(a). Additional terms for modifications or Derivative Works
cannot displace Part I with respect to any Covered Artifact. Copies
provided under Part II section 4 must include both parts of this License.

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

PART II. COPYRIGHT, PATENTS AND REDISTRIBUTION

1. Definitions.

"License" shall mean Parts I and II of APCNCA-Strict-1.0.

"Licensor" shall mean the copyright owner or entity authorized by the copyright owner that is granting the License.

"Legal Entity" shall mean the union of the acting entity and all other entities that control, are controlled by, or are under common control with that entity. For the purposes of this definition, "control" means majority voting power or power to direct management or policy, matching Part I section 2(a).

"You" (or "Your") shall mean an individual or Legal Entity exercising permissions granted by this License.

"Source" form shall mean the preferred form for making modifications, including but not limited to software source code, documentation source, and configuration files.

"Object" form shall mean any form resulting from mechanical transformation or translation of a Source form, including but not limited to compiled object code, generated documentation, and conversions to other media types.

"Work" shall mean the work of authorship, whether in Source or Object form, made available under the License, as indicated by a copyright notice that is included in or attached to the work.

"Derivative Works" shall mean any work, whether in Source or Object form, that is based on (or derived from) the Work and for which the editorial revisions, annotations, elaborations, or other modifications represent, as a whole, an original work of authorship. For the purposes of this License, Derivative Works shall not include works that remain separable from, or merely link (or bind by name) to the interfaces of, the Work and Derivative Works thereof.

"Contribution" shall mean any work of authorship, including the original version of the Work and any modifications or additions to that Work or Derivative Works thereof, that is intentionally submitted to Licensor for inclusion in the Work by the copyright owner or by an individual or Legal Entity authorized to submit on behalf of the copyright owner. For the purposes of this definition, "submitted" means any form of electronic, verbal, or written communication sent to the Licensor or its representatives, including but not limited to communication on electronic mailing lists, source code control systems, and issue tracking systems that are managed by, or on behalf of, the Licensor for the purpose of discussing and improving the Work, but excluding communication that is conspicuously marked or otherwise designated in writing by the copyright owner as "Not a Contribution."

"Contributor" shall mean Licensor and any individual or Legal Entity on behalf of whom a Contribution has been received by Licensor and subsequently incorporated within the Work.

2. Grant of Copyright License. Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable copyright license to reproduce, prepare Derivative Works of, publicly display, publicly perform, sublicense, and distribute the Work and such Derivative Works in Source or Object form.

3. Grant of Patent License. Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable (except as stated in this section) patent license to make, have made, use, offer to sell, sell, import, and otherwise transfer the Work, where such license applies only to those patent claims licensable by such Contributor that are necessarily infringed by their Contribution(s) alone or by combination of their Contribution(s) with the Work to which such Contribution(s) was submitted. If You institute patent litigation against any entity (including a cross-claim or counterclaim in a lawsuit) alleging that the Work or a Contribution incorporated within the Work constitutes direct or contributory patent infringement, then any patent licenses granted to You under this License for that Work shall terminate as of the date such litigation is filed.

4. Redistribution. You may reproduce and distribute copies of the Work or Derivative Works thereof in any medium, with or without modifications, and in Source or Object form, provided that You meet the following conditions:

     (a) You must give any other recipients of the Work or Derivative Works a copy of this License; and

     (b) You must cause any modified files to carry prominent notices stating that You changed the files; and

     (c) You must retain, in the Source form of any Derivative Works that You distribute, all copyright, patent, trademark, and attribution notices from the Source form of the Work, excluding those notices that do not pertain to any part of the Derivative Works; and

     (d) If the Work includes a "NOTICE" text file as part of its distribution, then any Derivative Works that You distribute must include a readable copy of the attribution notices contained within such NOTICE file, excluding those notices that do not pertain to any part of the Derivative Works, in at least one of the following places: within a NOTICE text file distributed as part of the Derivative Works; within the Source form or documentation, if provided along with the Derivative Works; or, within a display generated by the Derivative Works, if and wherever such third-party notices normally appear. The contents of the NOTICE file are for informational purposes only and do not modify the License. You may add Your own attribution notices within Derivative Works that You distribute, alongside or as an addendum to the NOTICE text from the Work, provided that such additional attribution notices cannot be construed as modifying the License.

     You may add Your own copyright statement to Your modifications and may provide additional or different license terms and conditions for use, reproduction, or distribution of Your modifications, or for any such Derivative Works as a whole, provided Your use, reproduction, and distribution of the Work otherwise complies with the conditions stated in this License.

5. Submission of Contributions. Unless You explicitly state otherwise, any Contribution intentionally submitted for inclusion in the Work by You to the Licensor shall be under the terms and conditions of this License, without any additional terms or conditions. Notwithstanding the above, nothing herein shall supersede or modify the terms of any separate license agreement you may have executed with Licensor regarding such Contributions.

6. Trademarks. This License does not grant permission to use the trade names, trademarks, service marks, or product names of the Licensor, except as required for reasonable and customary use in describing the origin of the Work and reproducing the content of the NOTICE file.

7. Disclaimer of Warranty. Unless required by applicable law or agreed to in writing, Licensor provides the Work (and each Contributor provides its Contributions) on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied, including, without limitation, any warranties or conditions of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A PARTICULAR PURPOSE. You are solely responsible for determining the appropriateness of using or redistributing the Work and assume any risks associated with Your exercise of permissions under this License.

8. Limitation of Liability. In no event and under no legal theory, whether in tort (including negligence), contract, or otherwise, unless required by applicable law (such as deliberate and grossly negligent acts) or agreed to in writing, shall any Contributor be liable to You for damages, including any direct, indirect, special, incidental, or consequential damages of any character arising as a result of this License or out of the use or inability to use the Work (including but not limited to damages for loss of goodwill, work stoppage, computer failure or malfunction, or any and all other commercial damages or losses), even if such Contributor has been advised of the possibility of such damages.

9. Accepting Warranty or Additional Liability. While redistributing the Work or Derivative Works thereof, You may choose to offer, and charge a fee for, acceptance of support, warranty, indemnity, or other liability obligations and/or rights consistent with this License. However, in accepting such obligations, You may act only on Your own behalf and on Your sole responsibility, not on behalf of any other Contributor, and only if You agree to indemnify, defend, and hold each Contributor harmless for any liability incurred by, or claims asserted against, such Contributor by reason of your accepting any such warranty or additional liability.
````

[上游原文 · GitHub](https://github.com/idkwhodatis/NCA-Licenses/blob/a6eba921c0484ffff4b32771e3854272e91d63e1/Strict/APCNCA) · [版本记录](https://github.com/idkwhodatis/NCA-Licenses/commits/a6eba921c0484ffff4b32771e3854272e91d63e1/Strict/APCNCA) · [图鉴详情](/#archive/073)

所属档案 [073 · AGPLNC v1.0 · idkwhodatis](/md/073.md)


[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
