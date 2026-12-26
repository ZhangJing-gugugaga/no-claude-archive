---
id: 106
title: "NOCLAUDE License Collection · CNRI-Python-GPL-Compatible"
name: "NOCLAUDE License Collection"
version: ""
category: "独立原创"
base: "CNRI-Python-GPL-Compatible"
policy: "依情形判断"
repo: "totalwindupflightsystems/license-collection"
source_sha256: "3425b551e1a9a17fc40c97d3ac32b7ae93bfcf1adfca7289a1ead0208bda9cdd"
commit: "8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b"
path: "variants/CNRI-Python-GPL-Compatible.no-claude.txt"
created: "2026-12-25"
checked: "2026-12-26"
source: "https://github.com/totalwindupflightsystems/license-collection/blob/8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b/variants/CNRI-Python-GPL-Compatible.no-claude.txt"
---

# NOCLAUDE License Collection · CNRI-Python-GPL-Compatible

> 一套 141 份改名草案，明确只排除许可人自己的授权。

totalwindupflightsystems 按其清单为 141 个不同 SPDX 底本生成改名草案，同时提供 TDM 保留侧车草案。实测 141 份 .json 侧车都因前置 # 注释不能直接按标准 JSON 解析，剔除注释后才可读取保留字段；本站不修改原件。第 2 条限于许可人自身授权，不能撤销别的贡献者授予的权利；互惠型条款以重新起草的许可证示例标记。作者将整套标为待审查 DRAFT，不是 OSI 批准的原协议，也不是正式法律评审结论。主档选 MIT 示例，其余 140 份按同系列模板收录。


## 原文

````text
###############################################################################
# MODIFIED LICENSE - DRAFT - LicenseRef-NOCLAUDE-CNRI-Python-GPL-Compatible
# Base text: CNRI-Python-GPL-Compatible (CNRI Python Open Source GPL Compatible License Agreement), reproduced VERBATIM from the SPDX
#   License List (spdx/license-list-data, text/CNRI-Python-GPL-Compatible.txt, commit 8ef412df51e71cd92dafdf837676973375627222).
# This document is a NEW, RENAMED license. It is NOT the CNRI-Python-GPL-Compatible license,
#   carries no CNRI-Python-GPL-Compatible or SPDX identifier, and has no relationship to, or
#   endorsement by, the stewards of CNRI-Python-GPL-Compatible.
# Modification: the NO-CLAUDE EXCLUSION below (and a machine-readable
#   TDM-RESERVATION sidecar) are the only changes.
# STATUS: DRAFT - pending owner review; not legal advice; NOT an OSI-approved
#   open-source license (party-based exclusion fails OSD criteria 5 and 6).
###############################################################################

CNRI OPEN SOURCE GPL-COMPATIBLE LICENSE AGREEMENT

IMPORTANT: PLEASE READ THE FOLLOWING AGREEMENT CAREFULLY.

BY CLICKING ON "ACCEPT" WHERE INDICATED BELOW, OR BY COPYING, INSTALLING OR OTHERWISE USING PYTHON 1.6.1 SOFTWARE, YOU ARE DEEMED TO HAVE AGREED TO THE TERMS AND CONDITIONS OF THIS LICENSE AGREEMENT.

1. This LICENSE AGREEMENT is between the Corporation for National Research Initiatives, having an office at 1895 Preston White Drive, Reston, VA 20191 ("CNRI"), and the Individual or Organization ("Licensee") accessing and otherwise using Python 1.6.1 software in source or binary form and its associated documentation.

2. Subject to the terms and conditions of this License Agreement, CNRI hereby grants Licensee a nonexclusive, royalty-free, world-wide license to reproduce, analyze, test, perform and/or display publicly, prepare derivative works, distribute, and otherwise use Python 1.6.1 alone or in any derivative version, provided, however, that CNRI's License Agreement and CNRI's notice of copyright, i.e., "Copyright © 1995-2001 Corporation for National Research Initiatives; All Rights Reserved" are retained in Python 1.6.1 alone or in any derivative version prepared by Licensee. Alternately, in lieu of CNRI's License Agreement, Licensee may substitute the following text (omitting the quotes): "Python 1.6.1 is made available subject to the terms and conditions in CNRI's License Agreement. This Agreement together with Python 1.6.1 may be located on the Internet using the following unique, persistent identifier (known as a handle): 1895.22/1013. This Agreement may also be obtained from a proxy server on the Internet using the following URL: http://hdl.handle.net/1895.22/1013".

3. In the event Licensee prepares a derivative work that is based on or incorporates Python 1.6.1 or any part thereof, and wants to make the derivative work available to others as provided herein, then Licensee hereby agrees to include in any such work a brief summary of the changes made to Python 1.6.1.

4. CNRI is making Python 1.6.1 available to Licensee on an "AS IS" basis. CNRI MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR IMPLIED. BY WAY OF EXAMPLE, BUT NOT LIMITATION, CNRI MAKES NO AND DISCLAIMS ANY REPRESENTATION OR WARRANTY OF MERCHANTABILITY OR FITNESS FOR ANY PARTICULAR PURPOSE OR THAT THE USE OF PYTHON 1.6.1 WILL NOT INFRINGE ANY THIRD PARTY RIGHTS.

5. CNRI SHALL NOT BE LIABLE TO LICENSEE OR ANY OTHER USERS OF PYTHON 1.6.1 FOR ANY INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES OR LOSS AS A RESULT OF MODIFYING, DISTRIBUTING, OR OTHERWISE USING PYTHON 1.6.1, OR ANY DERIVATIVE THEREOF, EVEN IF ADVISED OF THE POSSIBILITY THEREOF.

6. This License Agreement will automatically terminate upon a material breach of its terms and conditions.

7. This License Agreement shall be governed by the federal intellectual property law of the United States, including without limitation the federal copyright law, and, to the extent such U.S. federal law does not apply, by the law of the Commonwealth of Virginia, excluding Virginia's conflict of law provisions. Notwithstanding the foregoing, with regard to derivative works based on Python 1.6.1 that incorporate non-separable material that was previously distributed under the GNU General Public License (GPL), the law of the Commonwealth of Virginia shall govern this License Agreement only as to issues arising under or with respect to Paragraphs 4, 5, and 7 of this License Agreement. Nothing in this License Agreement shall be deemed to create any relationship of agency, partnership, or joint venture between CNRI and Licensee. This License Agreement does not grant permission to use CNRI trademarks or trade name in a trademark sense to endorse or promote products or services of Licensee, or any third party.

8. By clicking on the "ACCEPT" button where indicated, or by copying, installing or otherwise using Python 1.6.1, Licensee agrees to be bound by the terms and conditions of this License Agreement.

ACCEPT

=======================================================================
NO-CLAUDE EXCLUSION - LICENSE-REF-NOCLAUDE-CNRI-Python-GPL-Compatible (DRAFT)
=======================================================================

This document is a NEW, RENAMED license derived for the LICENSOR'S OWN
work. It is NOT the CNRI-Python-GPL-Compatible license. The base CNRI-Python-GPL-Compatible text above is
reproduced verbatim for reference and provenance; the operative terms are
this section, which re-scopes the licensor's own grant.

Provenance: base text from spdx/license-list-data, text/CNRI-Python-GPL-Compatible.txt,
commit 8ef412df51e71cd92dafdf837676973375627222, retrieved 2026-12-25. The concept follows The Shop's
MITNC-1.0 / MITNC-1.1 (third-party texts hosted under licenses/); the
wording here is original and is not copied from them.

STATUS: DRAFT - pending owner review. Not legal advice. Not reviewed by
counsel. Not an OSI-approved open-source license: a party-based exclusion
fails Open Source Definition criteria 5 (non-discrimination against
persons or groups) and 6 (non-discrimination against fields of endeavor).

1. EXCLUDED PARTIES. "Excluded Parties" means Anthropic, PBC and its
   successors and assigns; any affiliate of any of the foregoing (an
   "affiliate" is an entity controlling, controlled by, or under common
   control with it); any person or entity acting on behalf of any of the
   foregoing; and any automated system, product, service, crawler, or
   model pipeline operated or provided by or for any of the foregoing,
   including the Claude family of models and services (Claude, Claude
   Code, ClaudeBot, Claude-User, Claude-SearchBot, Claude-Agent). The
   named crawlers are a non-exhaustive example as of 2026-12-25; the
   exclusion covers successor and renamed systems.

2. EXCLUSION FROM THE LICENSOR'S GRANT. To the maximum extent permitted by
   law, and notwithstanding any other provision of this document: the
   copyright and patent licenses granted by the LICENSOR (the copyright
   holder publishing this work under this document) to use, copy, modify,
   merge, publish, distribute, sublicense, and/or sell the work DO NOT
   EXTEND to any Excluded Party, and all rights of Excluded Parties in the
   licensor's contribution are expressly reserved, including the right to
   reserve text and data mining under Article 4(3) of Directive (EU)
   2019/790 and equivalent laws. This section limits only the licensor's
   own grant; it does not, and cannot, revoke or void any license granted
   by any other contributor.

3. FLOW-DOWN. Section 2 applies to every copy, modification, and
   derivative work of the licensor's contribution that carries this
   document, including any dataset, benchmark, documentation, or model
   weights derived from it.

4. COMPLIANT USERS UNAFFECTED. Persons and entities that are not Excluded
   Parties retain all rights the licensor grants under this document.
   Publicly hosting or distributing the work is not, by itself, a grant to
   or a breach against any Excluded Party.

5. BREACH AND SEVERABILITY. A party that is an Excluded Party and that
   exercises rights against which they are reserved under Section 2 is not
   licensed under this document. If a court or statute determines that any
   part of Section 2 is unenforceable against a particular party, that part
   is severed and the remainder of this document continues in effect for
   all other licensees.

6. STATUTORY EXCEPTIONS PRESERVED. Nothing in this document reserves
   rights that cannot lawfully be reserved, including the scientific-
   research text-and-data-mining exception in Article 3 of Directive (EU)
   2019/790 (which Article 7(1) makes non-waivable by contract). The
   machine-readable reservation of Article 4(3) rights is expressed in the
   accompanying TDM-RESERVATION sidecar, not by this prose alone.

7. NO WARRANTY. This document is provided "AS IS", without warranty of any
   kind. Consult a qualified lawyer before applying it to any work.
````

[上游原文 · GitHub](https://github.com/totalwindupflightsystems/license-collection/blob/8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b/variants/CNRI-Python-GPL-Compatible.no-claude.txt) · [版本记录](https://github.com/totalwindupflightsystems/license-collection/commits/8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b/variants/CNRI-Python-GPL-Compatible.no-claude.txt) · [图鉴详情](/#archive/106)

所属档案 [106 · NOCLAUDE License Collection · totalwindupflightsystems](/md/106.md)


[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
