---
id: 73
title: "AGPLNC v1.0 · Strict · MPLNCA"
name: "AGPLNC"
version: "1.0"
category: "经典变体"
base: "Strict · MPLNCA"
policy: "依情形判断"
repo: "idkwhodatis/NCA-Licenses"
source_sha256: "eb544ff0967db9e3b2be2659a282a5d6a58a56213804e75046efadbc6d3335df"
commit: "a6eba921c0484ffff4b32771e3854272e91d63e1"
path: "Strict/MPLNCA"
created: "2026-12-21"
checked: "2027-01-02"
source: "https://github.com/idkwhodatis/NCA-Licenses/blob/a6eba921c0484ffff4b32771e3854272e91d63e1/Strict/MPLNCA"
---

# AGPLNC v1.0 · Strict · MPLNCA

> 自选工具与上传作品，分成两件事。

这版 Network Copyleft 说明，个人选择开发工具本身不构成违反。但把受保护作品发送给排除方处理，还可能需要权利人单独许可。 原仓库已更名为 NCA-Licenses（仓库 ID 不变）；原 AGPLNC 保留在旧提交，新的 Loose、Standard、Strict 三种配置各七个底本，共 21 份独立模板。Loose 允许有限的用户指示处理；Standard 禁止用 Claude 处理本项目并引入 No Capture 行为条件；Strict 另涉及无关工作中的 Claude 使用和持续付费。


## 原文

````text
File Copyleft + No Capture and No Anthropic License (MPLNCA-Strict-1.0)
SPDX-License-Identifier: LicenseRef-MPLNCA-Strict-1.0

Copyright (c) <year> <copyright holder>

LICENSE STATUS AND INDEPENDENCE

This is a custom source-available license. Its restrictions on eligible
recipients and permitted uses are incompatible with the Open Source
Definition. It is not approved by the Open Source Initiative (OSI).

References to other licenses identify their sources, explain differences
or specify terms incorporated here. They do not imply affiliation with,
sponsorship by or endorsement by any upstream author, license steward,
organization or trademark holder. All third-party trademarks belong to
their respective owners.

PART I. CONDITIONS ON ALL GRANTS

1. SCOPE AND PRIORITY

The Work is the Covered Software described in Part II, including the
associated materials specified in Part I section 2(a). Part II grants
rights only to recipients who are not Excluded Parties. Part I controls
any conflict. References to numbered sections within Part II are local
to Part II. This License includes both parts and Exhibit A.

The choice of terms for an Executable Form or Larger Work does not
displace Part I for Covered Artifacts. Independent material in separate
files does not become Covered Software merely by inclusion in a Larger
Work. This License authorizes no upgrade or alternative license for the
Covered Software in Source Code Form.

Part I section 3 governs exclusion and breach of Part I. Part II section
5 governs termination for violations of Part II and patent litigation.
Reinstatement under one part does not undo termination under the other.
No survival provision grants rights to an Excluded Party.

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

PART II. FILE COPYLEFT TERMS

1. Definitions
--------------

1.1. "Contributor"
    means each individual or legal entity that creates, contributes to
    the creation of, or owns Covered Software.

1.2. "Contributor Version"
    means the combination of the Contributions of others (if any) used
    by a Contributor and that particular Contributor's Contribution.

1.3. "Contribution"
    means Covered Software of a particular Contributor.

1.4. "Covered Software"
    means Source Code Form to which the initial Contributor has attached
    the notice in Exhibit A, the Executable Form of such Source Code
    Form, and Modifications of such Source Code Form, in each case
    including portions thereof.

1.5. [Reserved]

1.6. "Executable Form"
    means any form of the work other than Source Code Form.

1.7. "Larger Work"
    means a work that combines Covered Software with other material, in 
    a separate file or files, that is not Covered Software.

1.8. "License"
    means this document.

1.9. "Licensable"
    means having the right to grant, to the maximum extent possible,
    whether at the time of the initial grant or subsequently, any and
    all of the rights conveyed by this License.

1.10. "Modifications"
    means any of the following:

    (a) any file in Source Code Form that results from an addition to,
        deletion from, or modification of the contents of Covered
        Software; or

    (b) any new file in Source Code Form that contains any Covered
        Software.

1.11. "Patent Claims" of a Contributor
    means any patent claim(s), including without limitation, method,
    process, and apparatus claims, in any patent Licensable by such
    Contributor that would be infringed, but for the grant of the
    License, by the making, using, selling, offering for sale, having
    made, import, or transfer of either its Contributions or its
    Contributor Version.

1.12. [Reserved]

1.13. "Source Code Form"
    means the form of the work preferred for making modifications.

1.14. "You" (or "Your")
    means an individual or a legal entity exercising rights under this
    License. For legal entities, "You" includes any entity that
    controls, is controlled by, or is under common control with You. For
    purposes of this definition, "control" means majority voting power
    or power to direct management or policy, matching Part I section 2(a).

2. License Grants and Conditions
--------------------------------

2.1. Grants

Each Contributor hereby grants You a world-wide, royalty-free,
non-exclusive license:

(a) under intellectual property rights (other than patent or trademark)
    Licensable by such Contributor to use, reproduce, make available,
    modify, display, perform, distribute, and otherwise exploit its
    Contributions, either on an unmodified basis, with Modifications, or
    as part of a Larger Work; and

(b) under Patent Claims of such Contributor to make, use, sell, offer
    for sale, have made, import, and otherwise transfer either its
    Contributions or its Contributor Version.

2.2. Effective Date

The licenses granted in Section 2.1 with respect to any Contribution
become effective for each Contribution on the date the Contributor first
distributes such Contribution.

2.3. Limitations on Grant Scope

The licenses granted in this Section 2 are the only rights granted under
this License. No additional rights or licenses will be implied from the
distribution or licensing of Covered Software under this License.
Notwithstanding Section 2.1(b) above, no patent license is granted by a
Contributor:

(a) for any code that a Contributor has removed from Covered Software;
    or

(b) for infringements caused by: (i) Your and any other third party's
    modifications of Covered Software, or (ii) the combination of its
    Contributions with other software (except as part of its Contributor
    Version); or

(c) under Patent Claims infringed by Covered Software in the absence of
    its Contributions.

This License does not grant any rights in the trademarks, service marks,
or logos of any Contributor (except as may be necessary to comply with
the notice requirements in Section 3.4).

2.4. [Reserved]

2.5. Representation

Each Contributor represents that the Contributor believes its
Contributions are its original creation(s) or it has sufficient rights
to grant the rights to its Contributions conveyed by this License.

2.6. Fair Use

This License is not intended to limit any rights You have under
applicable copyright doctrines of fair use, fair dealing, or other
equivalents.

2.7. Conditions

Sections 3.1, 3.2, 3.3, and 3.4 are conditions of the licenses granted
in Section 2.1.

3. Responsibilities
-------------------

3.1. Distribution of Source Form

All distribution of Covered Software in Source Code Form, including any
Modifications that You create or to which You contribute, must be under
the terms of this License. You must inform recipients that the Source
Code Form of the Covered Software is governed by the terms of this
License, and how they can obtain a copy of this License. You may not
attempt to alter or restrict the recipients' rights in the Source Code
Form.

3.2. Distribution of Executable Form

If You distribute Covered Software in Executable Form then:

(a) such Covered Software must also be made available in Source Code
    Form, as described in Section 3.1, and You must inform recipients of
    the Executable Form how they can obtain a copy of such Source Code
    Form by reasonable means in a timely manner, at a charge no more
    than the cost of distribution to the recipient; and

(b) You may distribute such Executable Form under the terms of this
    License, or sublicense it under different terms, provided that the
    license for the Executable Form does not attempt to limit or alter
    the recipients' rights in the Source Code Form under this License.

3.3. Distribution of a Larger Work

You may create and distribute a Larger Work under terms of Your choice,
provided that You also comply with the requirements of this License for
the Covered Software.

3.4. Notices

You may not remove or alter the substance of any license notices
(including copyright notices, patent notices, disclaimers of warranty,
or limitations of liability) contained within the Source Code Form of
the Covered Software, except that You may alter any license notices to
the extent required to remedy known factual inaccuracies.

3.5. Application of Additional Terms

You may choose to offer, and to charge a fee for, warranty, support,
indemnity or liability obligations to one or more recipients of Covered
Software. However, You may do so only on Your own behalf, and not on
behalf of any Contributor. You must make it absolutely clear that any
such warranty, support, indemnity, or liability obligation is offered by
You alone, and You hereby agree to indemnify every Contributor for any
liability incurred by such Contributor as a result of warranty, support,
indemnity or liability terms You offer. You may include additional
disclaimers of warranty and limitations of liability specific to any
jurisdiction.

4. Inability to Comply Due to Statute or Regulation
---------------------------------------------------

If it is impossible for You to comply with any of the terms of this
License with respect to some or all of the Covered Software due to
statute, judicial order, or regulation then You must: (a) comply with
the terms of this License to the maximum extent possible; and (b)
describe the limitations and the code they affect. Such description must
be placed in a text file included with all distributions of the Covered
Software under this License. Except to the extent prohibited by statute
or regulation, such description must be sufficiently detailed for a
recipient of ordinary skill to be able to understand it.

5. Termination
--------------

5.1. The rights granted under this License will terminate automatically
if You fail to comply with Part II. However, if You become
compliant, then the rights granted under this License from a particular
Contributor are reinstated (a) provisionally, unless and until such
Contributor explicitly and finally terminates Your grants, and (b) on an
ongoing basis, if such Contributor fails to notify You of the
non-compliance by some reasonable means prior to 60 days after You have
come back into compliance. Moreover, Your grants from a particular
Contributor are reinstated on an ongoing basis if such Contributor
notifies You of the non-compliance by some reasonable means, this is the
first time You have received notice of non-compliance with this License
from such Contributor, and You become compliant prior to 30 days after
Your receipt of the notice.

5.2. If You initiate litigation against any entity by asserting a patent
infringement claim (excluding declaratory judgment actions,
counter-claims, and cross-claims) alleging that a Contributor Version
directly or indirectly infringes any patent, then the rights granted to
You by any and all Contributors for the Covered Software under Section
2.1 of this License shall terminate.

5.3. In the event of termination under Sections 5.1 or 5.2 above, all
end user license agreements (excluding distributors and resellers) which
have been validly granted by You or Your distributors under this License
prior to termination shall survive termination.

************************************************************************
*                                                                      *
*  6. Disclaimer of Warranty                                           *
*  -------------------------                                           *
*                                                                      *
*  Covered Software is provided under this License on an "as is"       *
*  basis, without warranty of any kind, either expressed, implied, or  *
*  statutory, including, without limitation, warranties that the       *
*  Covered Software is free of defects, merchantable, fit for a        *
*  particular purpose or non-infringing. The entire risk as to the     *
*  quality and performance of the Covered Software is with You.        *
*  Should any Covered Software prove defective in any respect, You     *
*  (not any Contributor) assume the cost of any necessary servicing,   *
*  repair, or correction. This disclaimer of warranty constitutes an   *
*  essential part of this License. No use of any Covered Software is   *
*  authorized under this License except under this disclaimer.         *
*                                                                      *
************************************************************************

************************************************************************
*                                                                      *
*  7. Limitation of Liability                                          *
*  --------------------------                                          *
*                                                                      *
*  Under no circumstances and under no legal theory, whether tort      *
*  (including negligence), contract, or otherwise, shall any           *
*  Contributor, or anyone who distributes Covered Software as          *
*  permitted above, be liable to You for any direct, indirect,         *
*  special, incidental, or consequential damages of any character      *
*  including, without limitation, damages for lost profits, loss of    *
*  goodwill, work stoppage, computer failure or malfunction, or any    *
*  and all other commercial damages or losses, even if such party      *
*  shall have been informed of the possibility of such damages. This   *
*  limitation of liability shall not apply to liability for death or   *
*  personal injury resulting from such party's negligence to the       *
*  extent applicable law prohibits such limitation. Some               *
*  jurisdictions do not allow the exclusion or limitation of           *
*  incidental or consequential damages, so this exclusion and          *
*  limitation may not apply to You.                                    *
*                                                                      *
************************************************************************

8. [Reserved]

9. [Reserved]

Exhibit A - Source Code Form License Notice
-------------------------------------------

  This Source Code Form is governed by the File Copyleft + No Capture and No Anthropic License (MPLNCA-Strict-1.0). See the accompanying LICENSE
  file for the complete terms.

This notice may be placed in the source file or in a LICENSE file in a
relevant directory where a recipient would be likely to find it.
````

[上游原文 · GitHub](https://github.com/idkwhodatis/NCA-Licenses/blob/a6eba921c0484ffff4b32771e3854272e91d63e1/Strict/MPLNCA) · [版本记录](https://github.com/idkwhodatis/NCA-Licenses/commits/a6eba921c0484ffff4b32771e3854272e91d63e1/Strict/MPLNCA) · [图鉴详情](/#archive/073)

所属档案 [073 · AGPLNC v1.0 · idkwhodatis](/md/073.md)


[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
