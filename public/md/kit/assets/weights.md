---
title: "模型权重与适配器"
kind: "独立许可"
repo: "CyberJoy1995/no-claude"
commit: "f46eacc60c04e59c88b2ae4c379830a04ae182f2"
path: "kit/assets/weights.md"
checked: "2026-12-23"
source: "https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/assets/weights.md"
---

# 模型权重与适配器

独立许可 · [No Claude Kit](/md/components/no-claude-kit.md)

## 原文

````text
# 模型权重与适配器 / Model weights and adapters

No Claude · weights · 0.1 · 2026-12-21 · 讨论稿 / Draft

**独立许可 / Restricted license**　仅适用于有权独立授权的新作品或新版本。含主体限制，采用后属于受限许可，勿标成 MIT 或 OSI 开源。

## 使用说明 / Before use

列出模型卡、校验值及基础模型许可。输出抽取约束需要另行纳入服务合同。

Use only for material you can license independently. This is a restricted license, outside the OSI definition.

选择一种签署语言或约定优先文本，补全方括号内的字段。

Complete bracketed fields and agree on a controlling language.

不得覆盖第三方权利、既有授权或强制性法律规定。商业采用前请由适用法域的法律顾问复核。

Check existing grants, third-party rights and mandatory law with qualified local counsel before adoption. This draft has not been legally reviewed.

## 中文文本

权利人及版权标注 [holder]　适用标的、范围及版本 [scope]　生效日期 [date]　通知地址 [contact]


**1　工具选择。** 独立使用者可以为本人或客户的合法目的自由使用 Claude、Claude Code、API 和其他工具，包括主动提交内容、检索、编程、研究和调试。本条款不要求其审查服务商设置、监督或担保服务商合规，亦不因服务商单方行为追究其责任。其他保密、隐私和第三方义务仍适用。

**2　主体与范围。** 受限主体包括 Anthropic, PBC 及其承继人，直接或间接控制该公司、受其控制或与其受共同控制的实体，以及仅在代表上述主体或依其指示行动时的人员、代理人和承包商。控制指拥有过半表决权或实际决定经营政策的权力。普通用户、独立客户、投资者或云服务商不因该身份而被纳入。涵盖列明且有权授权的权重、适配器和检查点。基础模型和训练数据另行核查。受限主体不得为自己通过输出抽取模型能力。

**3　授权边界。** 在第 1 至 6 条范围内，权利人对受其控制的著作权及数据库权，在全球范围内向独立使用者免费授予非独占的使用、复制、研究、修改、合并、发布、分发、销售和再许可权。分发作品或其实质部分时须随附版权声明和本条款。再许可不得扩大本授权范围。独立创作、无受保护内容的输出不因使用本作品而受本许可约束。未明示授予专利权或商标权。

**4　保留用途。** 除第 5 条所列情形，权利人不向受限主体授予标的的使用权，明确保留针对其文本与数据挖掘的权利。受本条款约束的受限主体不得为自身或集团目的直接或通过他人收集、抓取、建立索引、镜像、存储、出售、转授或使用标的，包括预训练、后训练、微调、强化学习、蒸馏、生成合成数据、构建向量库、评测、安全研究、改进产品或内部研发。不得通过委托他人或变更载体规避上述范围。

**5　用户请求例外。** 仅为履行独立用户明确发起的请求，受限主体可按必要最小范围临时接收、检索、处理和返回标的。不得将其并入共享语料、跨用户缓存或独立研发。完成或终止请求后立即清除临时副本。法律强制保存的内容须隔离、限于法定目的并在期限届满时删除。此例外不构成对服务实际留存行为的保证。

**6　效力与救济。** 超出授权范围的使用不获许可。受约束的违约方应立即停止违规处理、隔离并删除其控制下违规留存的副本，在收到书面通知后 30 日内书面说明处置及法定保留依据。权利人可依法请求停止侵害或赔偿。守约下游的权利不受他方违约影响。本条款不影响既有独立许可、第三方材料、公共领域、法定例外或不可排除的权利。部分无效不影响其他可分割条款。 在法律允许范围内标的按现状提供，不作明示或默示担保，权利人不承担因使用标的产生的损失。

## English text

Rights holder and copyright notice [holder] · Material, scope and version [scope] · Effective date [date] · Notices [contact]


**1. Choice of tools.** Independent users may freely use Claude, Claude Code, APIs and other tools for lawful work for themselves or clients, including submission, retrieval, programming, research and debugging. They need not check provider settings, monitor or guarantee compliance and bear no responsibility under these terms for a provider's unilateral acts. Separate confidentiality, privacy and third-party duties still apply.

**2. Parties and scope.** Restricted parties are Anthropic, PBC, its successors, entities controlling, controlled by or under common control with it, and persons, agents and contractors only when acting for or at the direction of those parties. Control means a majority of voting rights or actual power to determine business policy. Mere use, customer status, investment or cloud hosting does not qualify. Listed licensable weights, adapters and checkpoints only. Check base models and data separately. Restricted parties may not extract capabilities through outputs for themselves.

**3. Grant.** Subject to sections 1–6, the rights holder grants independent users a worldwide, royalty-free, nonexclusive license under copyright and database rights it controls to use, copy, study, modify, combine, publish, distribute, sell and sublicense the material. Distribute this text and the copyright notice with copies or substantial portions. Sublicenses cannot expand the grant. Independently created outputs containing no protected material are outside it. No express patent or trademark license is granted.

**4. Reserved uses.** Except under section 5, the holder grants restricted parties no right to use the material and expressly reserves text and data mining rights against them. Restricted parties bound by these terms must not directly or indirectly collect, crawl, index, mirror, store, sell, sublicense or use it for their own or group purposes, including pretraining, post-training, fine-tuning, reinforcement learning, distillation, synthetic data, vector stores, evaluation, safety research, product improvement and internal research. Delegation or format changes cannot circumvent this scope.

**5. User requests.** Restricted parties may temporarily receive, retrieve, process and return only what is necessary for a specific request initiated by an independent user. No shared corpus, cross-user caching or separate research is permitted. Erase transient copies immediately on completion or cancellation. Segregate legally required records, use them only for the required purpose and delete them when the mandatory period ends. This exception makes no guarantee about actual provider practices.

**6. Effect and remedies.** Out-of-scope uses are unlicensed. A bound party in breach must immediately stop the improper processing, isolate and erase improperly retained copies under its control and, within 30 days of written notice, report its actions and any legal retention basis in writing. The holder may seek injunctive relief or damages as permitted by law. Breaches do not affect compliant downstream users. Independent prior grants, third-party materials, the public domain, statutory exceptions and non-waivable rights remain unaffected. Invalid parts are severable. To the extent permitted by law, the material is provided as is without express or implied warranty or liability for loss arising from its use.

## 参考资料 / References

- <https://huggingface.co/docs/hub/model-cards>
- <https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32019L0790>
- <https://opensource.org/osd>
````

[上游原文 · GitHub](https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/assets/weights.md)

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
