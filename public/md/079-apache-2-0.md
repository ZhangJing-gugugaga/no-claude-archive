---
id: 79
title: "Strict NC v2.0 · Apache-2.0"
name: "Strict NC"
version: "2.0"
category: "经典变体"
base: "Apache-2.0"
policy: "限制工具"
repo: "Taku0org/no-claude-licenses"
commit: "08d4f615d46be77b1b98b66bf00181274f3ed890"
path: "Apache-2.0NC/LICENSE"
created: "2026-12-22"
checked: "2026-12-23"
source: "https://github.com/Taku0org/no-claude-licenses/blob/08d4f615d46be77b1b98b66bf00181274f3ed890/Apache-2.0NC/LICENSE"
---

# Strict NC v2.0 · Apache-2.0

> 从 ISC 到 Unlicense，13 份严格版。

Taku0org 在各底本的改写文本中加入限制，点名代理、聚合平台和 API 包装器。第 4 条区分了公开托管与转交处理。主档案展示 MIT 版，其他底本可逐一查阅。


## 原文

````text
Apache-2.0 + STRICT NO CLAUDE License (Apache-2.0NC-2.0-STRICT)
SPDX-License-Identifier: LicenseRef-Apache-2.0NC-2.0-STRICT

Copyright (c) 2026 [Copyright Holder]

Subject to the terms and conditions of this License and the NC-2.0 STRICT
ADDENDUM below, each Contributor hereby grants to You (EXCEPT any Excluded Party
defined below) a perpetual, worldwide, non-exclusive, no-charge, royalty-free,
irrevocable copyright and patent license to reproduce, prepare Derivative Works
of, publicly display, publicly perform, sublicense, and distribute the Work and
such Derivative Works in Source or Object form, provided that:

1. Recipients receive a copy of this License and the NC-2.0 STRICT ADDENDUM.
2. Modified files carry prominent notices stating that You changed the files.
3. All copyright, patent, trademark, and attribution notices are retained.
4. Any NOTICE file contents are preserved in readable form.
5. Patent Retaliation: Instituting patent litigation against any entity alleging
   the Work constitutes infringement immediately terminates all patent licenses.

================================================================================
STRICT NO CLAUDE EXCLUSION, ANTI-CIRCUMVENTION & RESERVATION OF RIGHTS
(NC-2.0 STRICT ADDENDUM)
================================================================================

This Addendum is an absolute condition precedent and limitation on the scope of
the license grant, and an express reservation of all rights under copyright,
patent, trade secret, database rights, and contract law against all Excluded
Parties. It operates as an express machine-readable and contractual opt-out
from all text and data mining (TDM), including under Article 4(3) of EU
Directive 2019/790, the UK Copyright Designs and Patents Act, US fair use
objections to systematic commercial extraction, and all equivalent laws
worldwide. NO license, permission, implied license, estoppel, or right of any
kind is granted to any Excluded Party.

1. ABSOLUTE NOTICE, VIRAL FLOW-DOWN & NON-STRIPPABILITY.
   (a) The copyright notice, underlying license terms, and this entire NC-2.0
       STRICT ADDENDUM must remain prominently attached to all copies, forks,
       mirrors, archives, packages, binaries, containers, documentation,
       datasets, benchmarks, prompts, logs, and substantial portions of the Work.
   (b) Viral Taint / Flow-Down: Any derivative work, modification, adaptation,
       compilation, dataset, synthetic corpus, embedding, vector index,
       benchmark, fine-tuned checkpoint, LoRA/adapter, or trained model weights
       derived in whole or in part from the Work MUST remain permanently bound
       by this NC-2.0 STRICT ADDENDUM.
   (c) Stripping, obfuscating, summarizing away, or attempting to relicense the
       Work without this Addendum is strictly prohibited and automatically
       voids all rights ab initio (from the beginning). Any purported license or
       sublicense to an Excluded Party is null and void.

2. BROAD DEFINITION OF "EXCLUDED PARTY".
   "Excluded Party" means:
   (a) Anthropic, PBC, its predecessors, successors, assigns, subsidiaries,
       parent companies, holding companies, and any entity that directly or
       indirectly controls, is controlled by, or is under common control with
       Anthropic, PBC ("Affiliate", where "control" means ownership of 25% or
       more of voting interests, board representation, or direct/indirect power
       to direct management, policies, or research);
   (b) any officer, director, shareholder (holding >5% equity), employee,
       researcher, fellow, contractor, consultant, vendor, partner, reseller,
       cloud-hoster, or agent when acting for, on behalf of, for the benefit of,
       or at the direction of Anthropic, PBC or its Affiliates;
   (c) any crawler, scraper, spider, indexer, training pipeline, data broker,
       evaluation harness, agent, model, API, product, service, IDE integration,
       or automated system owned, operated, funded, leased, fine-tuned, or
       controlled by Anthropic, PBC or its Affiliates (including without
       limitation Claude, Claude Code, ClaudeBot, Claude-Web, Claude-User,
       Claude-SearchBot, anthropic-ai, and any past, current, internal,
       experimental, or successor model or tool); and
   (d) any third-party proxy, intermediary, aggregator, or API wrapper acting as
       a pass-through to supply, ingest, cache, or transmit the Work to any
       entity listed in (a)–(c).

3. PROHIBITED & EXCLUDED USES (ZERO TOLERANCE).
   All rights are strictly reserved against any Excluded Party with respect to:
   - accessing, fetching, viewing, copying, downloading, mirroring, or caching;
   - crawling, scraping, parsing, tokenizing, embedding, or indexing;
   - ingesting, storing, archiving, or retaining (even transiently or in context
     windows beyond immediate non-retained user refusal);
   - pretraining, post-training, continued training, fine-tuning, RLHF, RLAIF,
     DPO, distillation, model merging, or weight extraction;
   - evaluating, benchmarking, red-teaming, safety testing, alignment research,
     or algorithmic / compute-multiplier research;
   - generating synthetic data, completions, translations, summaries, or
     derivative code from the Work;
   - distributing, sublicensing, modifying, incorporating into commercial
     products, or using for any internal or external research whatsoever.

4. STRICT ANTI-CIRCUMVENTION & NO PASS-THROUGH.
   (a) No licensee may sublicense, transfer, sell, lend, donate, publish to a
       third-party training corpus, or knowingly or recklessly provide the Work
       (or any derivative, dataset, embedding, or weights) to an Excluded Party.
   (b) Clean-Room / Air-Gap Prohibition: No licensee may attempt to circumvent
       this Addendum by paraphrasing, translating, summarizing, or regenerating
       the Work using an Excluded Party's tools or services to create an
       unrestricted clone, nor may any licensee submit the Work into any
       Anthropic API, prompt, or cloud endpoint with telemetry, logging,
       caching, or training enabled.
   (c) Independent Third-Party Use: Merely hosting the Work on a public
       repository does not breach this section. Independent third-party
       licensees may use the Work strictly for their own non-Anthropic purposes,
       provided no license or right of any kind is conferred upon Anthropic, PBC
       or its Affiliates to retain, log, train on, evaluate on, distill from, or
       otherwise use the Work.

5. AUTOMATIC TERMINATION, NO CURE FOR INTENTIONAL BREACH & REMEDIES.
   (a) Immediate Termination: Any violation of this Addendum by an Excluded Party
       or intentional/reckless violation by any licensee IMMEDIATELY and
       PERMANENTLY terminates all rights and licenses under this Agreement
       without notice and without any right to cure.
   (b) Unintentional Breach (Non-Excluded Only): A non-Excluded licensee who
       commits a genuinely unintentional breach must permanently cease the
       breaching conduct and destroy all offending copies within 15 calendar
       days of written notice; failure to do so results in permanent
       termination.
   (c) Equitable Relief & Damages: Because monetary damages are inadequate to
       remedy unauthorized AI ingestion, scraping, or model training, the
       copyright holder is entitled to seek immediate injunctive relief,
       specific performance, disgorgement of profits, model-weight deletion /
       machine unlearning orders, and recovery of all reasonable legal fees and
       enforcement costs to the maximum extent permitted by law.

6. SEVERABILITY & MAXIMUM ENFORCEMENT.
   If any clause or sub-clause of this Addendum is held unenforceable or invalid
   by a court of competent jurisdiction, that clause shall be modified to the
   minimum extent necessary to make it enforceable, and no license or right of
   any kind shall be deemed granted to any Excluded Party. All remaining
   provisions of this Addendum and the underlying license remain in full force
   and effect.

7. DISCLAIMER.
   THE WORK IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   FITNESS FOR A PARTICULAR PURPOSE, AND NONINFRINGEMENT. IN NO EVENT SHALL THE
   AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES, OR OTHER
   LIABILITY ARISING FROM OR IN CONNECTION WITH THE WORK.
````

[上游原文 · GitHub](https://github.com/Taku0org/no-claude-licenses/blob/08d4f615d46be77b1b98b66bf00181274f3ed890/Apache-2.0NC/LICENSE) · [版本记录](https://github.com/Taku0org/no-claude-licenses/commits/08d4f615d46be77b1b98b66bf00181274f3ed890/Apache-2.0NC/LICENSE) · [图鉴详情](/#archive/079)

所属档案 [079 · Strict NC v2.0 · Taku0org](/md/079.md)


[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
