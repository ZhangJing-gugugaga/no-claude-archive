---
id: 106
title: "NOCLAUDE License Collection · NGPL"
name: "NOCLAUDE License Collection"
version: ""
category: "独立原创"
base: "NGPL"
policy: "依情形判断"
repo: "totalwindupflightsystems/license-collection"
source_sha256: "cc8d014be6fc458802706a3ddba305096ae5d37265ca3f3ab5c398722506ee02"
commit: "8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b"
path: "variants/NGPL.no-claude.txt"
created: "2026-12-25"
checked: "2026-12-26"
source: "https://github.com/totalwindupflightsystems/license-collection/blob/8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b/variants/NGPL.no-claude.txt"
---

# NOCLAUDE License Collection · NGPL

> 一套 141 份改名草案，明确只排除许可人自己的授权。

totalwindupflightsystems 按其清单为 141 个不同 SPDX 底本生成改名草案，同时提供 TDM 保留侧车草案。实测 141 份 .json 侧车都因前置 # 注释不能直接按标准 JSON 解析，剔除注释后才可读取保留字段；本站不修改原件。第 2 条限于许可人自身授权，不能撤销别的贡献者授予的权利；互惠型条款以重新起草的许可证示例标记。作者将整套标为待审查 DRAFT，不是 OSI 批准的原协议，也不是正式法律评审结论。主档选 MIT 示例，其余 140 份按同系列模板收录。


## 原文

````text
###############################################################################
# MODIFIED LICENSE - DRAFT - LicenseRef-NOCLAUDE-NGPL
# Base text: NGPL (Nethack General Public License), reproduced VERBATIM from the SPDX
#   License List (spdx/license-list-data, text/NGPL.txt, commit 8ef412df51e71cd92dafdf837676973375627222).
# This document is a NEW, RENAMED license. It is NOT the NGPL license,
#   carries no NGPL or SPDX identifier, and has no relationship to, or
#   endorsement by, the stewards of NGPL.
# Modification: the NO-CLAUDE EXCLUSION below (and a machine-readable
#   TDM-RESERVATION sidecar) are the only changes.
# STATUS: DRAFT - pending owner review; not legal advice; NOT an OSI-approved
#   open-source license (party-based exclusion fails OSD criteria 5 and 6).
###############################################################################

NETHACK GENERAL PUBLIC LICENSE
(Copyright 1989 M. Stephenson)
(Based on the BISON general public license, copyright 1988 Richard M. Stallman)
Everyone is permitted to copy and distribute verbatim copies of this license, but changing it is not allowed. You can also use this wording to make the terms for other programs.
The license agreements of most software companies keep you at the mercy of those companies. By contrast, our general public license is intended to give everyone the right to share NetHack. To make sure that you get the rights we want you to have, we need to make restrictions that forbid anyone to deny you these rights or to ask you to surrender the rights. Hence this license agreement.
Specifically, we want to make sure that you have the right to give away copies of NetHack, that you receive source code or else can get it if you want it, that you can change NetHack or use pieces of it in new free programs, and that you know you can do these things.
To make sure that everyone has such rights, we have to forbid you to deprive anyone else of these rights. For example, if you distribute copies of NetHack, you must give the recipients all the rights that you have. You must make sure that they, too, receive or can get the source code. And you must tell them their rights.
Also, for our own protection, we must make certain that everyone finds out that there is no warranty for NetHack. If NetHack is modified by someone else and passed on, we want its recipients to know that what they have is not what we distributed.
Therefore we (Mike Stephenson and other holders of NetHack copyrights) make the following terms which say what you must do to be allowed to distribute or change NetHack.
COPYING POLICIES
   1. You may copy and distribute verbatim copies of NetHack source code as you receive it, in any medium, provided that you keep intact the notices on all files that refer to copyrights, to this License Agreement, and to the absence of any warranty; and give any other recipients of the NetHack program a copy of this License Agreement along with the program.
   2. You may modify your copy or copies of NetHack or any portion of it, and copy and distribute such modifications under the terms of Paragraph 1 above (including distributing this License Agreement), provided that you also do the following:
      a) cause the modified files to carry prominent notices stating that you changed the files and the date of any change; and
      b) cause the whole of any work that you distribute or publish, that in whole or in part contains or is a derivative of NetHack or any part thereof, to be licensed at no charge to all third parties on terms identical to those contained in this License Agreement (except that you may choose to grant more extensive warranty protection to some or all third parties, at your option)
      c) You may charge a distribution fee for the physical act of transferring a copy, and you may at your option offer warranty protection in exchange for a fee.
   3. You may copy and distribute NetHack (or a portion or derivative of it, under Paragraph 2) in object code or executable form under the terms of Paragraphs 1 and 2 above provided that you also do one of the following:
      a) accompany it with the complete machine-readable source code, which must be distributed under the terms of Paragraphs 1 and 2 above; or,
      b) accompany it with full information as to how to obtain the complete machine-readable source code from an appropriate archive site. (This alternative is allowed only for noncommercial distribution.)
   For these purposes, complete source code means either the full source distribution as originally released over Usenet or updated copies of the files in this distribution used to create the object code or executable.
   4. You may not copy, sublicense, distribute or transfer NetHack except as expressly provided under this License Agreement. Any attempt otherwise to copy, sublicense, distribute or transfer NetHack is void and your rights to use the program under this License agreement shall be automatically terminated. However, parties who have received computer software programs from you with this License Agreement will not have their licenses terminated so long as such parties remain in full compliance.
Stated plainly: You are permitted to modify NetHack, or otherwise use parts of NetHack, provided that you comply with the conditions specified above; in particular, your modified NetHack or program containing parts of NetHack must remain freely available as provided in this License Agreement. In other words, go ahead and share NetHack, but don't try to stop anyone else from sharing it farther.

=======================================================================
NO-CLAUDE EXCLUSION - LICENSE-REF-NOCLAUDE-NGPL (DRAFT)
=======================================================================

This document is a NEW, RENAMED license derived for the LICENSOR'S OWN
work. It is NOT the NGPL license. The base NGPL text above is
reproduced verbatim for reference and provenance; the operative terms are
this section, which re-scopes the licensor's own grant.

Provenance: base text from spdx/license-list-data, text/NGPL.txt,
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

[上游原文 · GitHub](https://github.com/totalwindupflightsystems/license-collection/blob/8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b/variants/NGPL.no-claude.txt) · [版本记录](https://github.com/totalwindupflightsystems/license-collection/commits/8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b/variants/NGPL.no-claude.txt) · [图鉴详情](/#archive/106)

所属档案 [106 · NOCLAUDE License Collection · totalwindupflightsystems](/md/106.md)


[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
