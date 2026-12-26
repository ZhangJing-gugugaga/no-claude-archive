---
id: 106
title: "NOCLAUDE License Collection · LiLiQ-R-1.1"
name: "NOCLAUDE License Collection"
version: ""
category: "独立原创"
base: "LiLiQ-R-1.1"
policy: "依情形判断"
repo: "totalwindupflightsystems/license-collection"
source_sha256: "d7e2fd72e02d9681f128cc358b5e4773fb113a4e4e4091e3a25934e29399047e"
commit: "8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b"
path: "variants/LiLiQ-R-1.1.no-claude.txt"
created: "2026-12-25"
checked: "2026-12-26"
source: "https://github.com/totalwindupflightsystems/license-collection/blob/8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b/variants/LiLiQ-R-1.1.no-claude.txt"
---

# NOCLAUDE License Collection · LiLiQ-R-1.1

> 一套 141 份改名草案，明确只排除许可人自己的授权。

totalwindupflightsystems 按其清单为 141 个不同 SPDX 底本生成改名草案，同时提供 TDM 保留侧车草案。实测 141 份 .json 侧车都因前置 # 注释不能直接按标准 JSON 解析，剔除注释后才可读取保留字段；本站不修改原件。第 2 条限于许可人自身授权，不能撤销别的贡献者授予的权利；互惠型条款以重新起草的许可证示例标记。作者将整套标为待审查 DRAFT，不是 OSI 批准的原协议，也不是正式法律评审结论。主档选 MIT 示例，其余 140 份按同系列模板收录。


## 原文

````text
###############################################################################
# MODIFIED LICENSE - DRAFT - LicenseRef-NOCLAUDE-LiLiQ-R-1.1
# Base text: LiLiQ-R-1.1 (Licence Libre du Québec – Réciprocité version 1.1), reproduced VERBATIM from the SPDX
#   License List (spdx/license-list-data, text/LiLiQ-R-1.1.txt, commit 8ef412df51e71cd92dafdf837676973375627222).
# This document is a NEW, RENAMED license. It is NOT the LiLiQ-R-1.1 license,
#   carries no LiLiQ-R-1.1 or SPDX identifier, and has no relationship to, or
#   endorsement by, the stewards of LiLiQ-R-1.1.
# Modification: the NO-CLAUDE EXCLUSION below (and a machine-readable
#   TDM-RESERVATION sidecar) are the only changes.
# STATUS: DRAFT - pending owner review; not legal advice; NOT an OSI-approved
#   open-source license (party-based exclusion fails OSD criteria 5 and 6).
###############################################################################

Licence Libre du Québec – Réciprocité (LiLiQ-R)

Version 1.1

1. Préambule
Cette licence s'applique à tout logiciel distribué dont le titulaire du droit d'auteur précise qu'il est sujet aux termes de la Licence Libre du Québec – Réciprocité (LiLiQ-R) (ci-après appelée la « licence »).

2. Définitions
Dans la présente licence, à moins que le contexte n'indique un sens différent, on entend par:

     « concédant » : le titulaire du droit d'auteur sur le logiciel, ou toute personne dûment autorisée par ce dernier à accorder la présente licence;
     « contributeur » : le titulaire du droit d'auteur ou toute personne autorisée par ce dernier à soumettre au concédant une contribution. Un contributeur dont sa contribution est incorporée au logiciel est considéré comme un concédant en regard de sa contribution;
     « contribution » : tout logiciel original, ou partie de logiciel original soumis et destiné à être incorporé dans le logiciel;
     « distribution » : le fait de délivrer une copie du logiciel;
     « licencié » : toute personne qui possède une copie du logiciel et qui exerce les droits concédés par la licence;
     « logiciel » : une œuvre protégée par le droit d'auteur, telle qu'un programme d'ordinateur et sa documentation, pour laquelle le titulaire du droit d'auteur a précisé qu'elle est sujette aux termes de la présente licence;
     « logiciel dérivé » : tout logiciel original réalisé par un licencié, autre que le logiciel ou un logiciel modifié, qui produit ou reproduit la totalité ou une partie importante du logiciel;
     « logiciel modifié » : toute modification par un licencié de l'un des fichiers source du logiciel ou encore tout nouveau fichier source qui incorpore le logiciel ou une partie importante de ce dernier.

3. Licence de droit d'auteur
Sous réserve des termes de la licence, le concédant accorde au licencié une licence non exclusive et libre de redevances lui permettant d’exercer les droits suivants sur le logiciel :

     1 Produire ou reproduire la totalité ou une partie importante;
     2 Exécuter ou représenter la totalité ou une partie importante en public;
     3 Publier la totalité ou une partie importante.

Cette licence est accordée sans limite territoriale et sans limite de temps.

L'exercice complet de ces droits est sujet à la distribution par le concédant du code source du logiciel, lequel doit être sous une forme permettant d'y apporter des modifications. Le concédant peut aussi distribuer le logiciel accompagné d'une offre de distribuer le code source du logiciel, sans frais supplémentaires, autres que ceux raisonnables afin de permettre la livraison du code source. Cette offre doit être valide pendant une durée raisonnable.

4. Distribution
Le licencié peut distribuer des copies du logiciel, d'un logiciel modifié ou dérivé, sous réserve de respecter les conditions suivantes :

     1 Le logiciel doit être accompagné d'un exemplaire de cette licence;
     2 Si le logiciel a été modifié, le licencié doit en faire la mention, de préférence dans chacun des fichiers modifiés dont la nature permet une telle mention;
     3 Les étiquettes ou mentions faisant état des droits d'auteur, des marques de commerce, des garanties ou de la paternité concernant le logiciel ne doivent pas être modifiées ou supprimées, à moins que ces étiquettes ou mentions ne soient inapplicables à un logiciel modifié ou dérivé donné.

4.1. Réciprocité
Chaque fois que le licencié distribue le logiciel, le concédant offre au récipiendaire une concession sur le logiciel selon les termes de la présente licence. Le licencié doit offrir une concession selon les termes de la présente licence pour tout logiciel modifié qu'il distribue.

Chaque fois que le licencié distribue le logiciel ou un logiciel modifié, ce dernier doit assumer l'obligation d'en distribuer le code source, de la manière prévue au troisième alinéa de l'article 3.

4.2. Compatibilité
Dans la mesure où le licencié souhaite distribuer un logiciel modifié combiné à un logiciel assujetti à une licence compatible, mais dont il ne serait pas possible d'en respecter les termes, le concédant offre, en plus de la présente concession, une concession selon les termes de cette licence compatible.

Un licencié qui est titulaire exclusif du droit d'auteur sur le logiciel assujetti à une licence compatible ne peut pas se prévaloir de cette offre. Il en est de même pour toute autre personne dûment autorisée à sous-licencier par le titulaire exclusif du droit d'auteur sur le logiciel assujetti à une licence compatible.

Est considérée comme une licence compatible toute licence libre approuvée ou certifiée par la Free Software Foundation ou l'Open Source Initiative, dont le niveau de réciprocité est comparable ou supérieur à celui de la présente licence, sans toutefois être moindre, notamment :

     1 Common Development and Distribution License (CDDL-1.0)
     2 Common Public License Version 1.0 (CPL-1.0)
     3 Contrat de licence de logiciel libre CeCILL, version 2.1 (CECILL-2.1)
     4 Contrat de licence de logiciel libre CeCILL-C (CECILL-C)
     5 Eclipse Public License - v 1.0 (EPL-1.0)
     6 European Union Public License, version 1.1 (EUPL v. 1.1)
     7 Licence Libre du Québec – Réciprocité forte version 1.1 (LiLiQ-R+ 1.1)
     8 GNU General Public License Version 2 (GNU GPLv2)
     9 GNU General Public License Version 3 (GNU GPLv3)
     10 GNU Lesser General Public License Version 2.1 (GNU LGPLv2.1)
     11 GNU Lesser General Public License Version 3 (GNU LGPLv3)
     12 Mozilla Public License Version 2.0 (MPL-2.0)

5. Contributions
Sous réserve d'une entente distincte, toute contribution soumise par un contributeur au concédant pour inclusion dans le logiciel sera soumise aux termes de cette licence.

6. Marques de commerce
La licence n'accorde aucune permission particulière qui permettrait d'utiliser les marques de commerce du concédant, autre que celle requise permettant d'identifier la provenance du logiciel.

7. Garanties
Sauf mention contraire, le concédant distribue le logiciel sans aucune garantie, aux risques et périls de l'acquéreur de la copie du logiciel, et ce, sans assurer que le logiciel puisse répondre à un besoin particulier ou puisse donner un résultat quelconque.

Sans lier le concédant d'une quelconque manière, rien n'empêche un licencié d'offrir ou d'exclure des garanties ou du support.

8. Responsabilité
Le licencié est responsable de tout préjudice résultant de l'exercice des droits accordés par la licence.

Le concédant ne saurait être tenu responsable du préjudice subi par le licencié ou par des tiers, pour quelque cause que ce soit en lien avec la licence et les droits qui y sont accordés.

9. Résiliation
La présente licence est résiliée de plein droit dès que les droits qui y sont accordés ne sont pas exercés conformément aux termes qui y sont stipulés.

Toutefois, si le défaut est corrigé dans un délai de 30 jours de sa prise de connaissance par la personne en défaut, et qu'il s'agit du premier défaut, la licence est accordée de nouveau.

Pour tout défaut subséquent, le consentement exprès du concédant est nécessaire afin que la licence soit accordée de nouveau.

10. Version de la licence
Le Centre de services partagés du Québec, ses ayants cause ou toute personne qu'il désigne, peuvent diffuser des versions révisées ou modifiées de cette licence. Chaque version recevra un numéro unique. Si un logiciel est déjà soumis aux termes d'une version spécifique, c'est seulement cette version qui liera les parties à la licence.

Le concédant peut aussi choisir de concéder la licence sous la version actuelle ou toute version ultérieure, auquel cas le licencié peut choisir sous quelle version la licence lui est accordée.

11. Divers
Dans la mesure où le concédant est un ministère, un organisme public ou une personne morale de droit public, créés en vertu d'une loi de l'Assemblée nationale du Québec, la licence est régie par le droit applicable au Québec et en cas de contestation, les tribunaux du Québec seront seuls compétents.

La présente licence peut être distribuée sans conditions particulières. Toutefois, une version modifiée doit être distribuée sous un nom différent. Toute référence au Centre de services partagés du Québec, et, le cas échéant, ses ayant droit, doit être retirée, autre que celle permettant d'identifier la provenance de la licence.

=======================================================================
NO-CLAUDE EXCLUSION - LICENSE-REF-NOCLAUDE-LiLiQ-R-1.1 (DRAFT)
=======================================================================

This document is a NEW, RENAMED license derived for the LICENSOR'S OWN
work. It is NOT the LiLiQ-R-1.1 license. The base LiLiQ-R-1.1 text above is
reproduced verbatim for reference and provenance; the operative terms are
this section, which re-scopes the licensor's own grant.

Provenance: base text from spdx/license-list-data, text/LiLiQ-R-1.1.txt,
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

[上游原文 · GitHub](https://github.com/totalwindupflightsystems/license-collection/blob/8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b/variants/LiLiQ-R-1.1.no-claude.txt) · [版本记录](https://github.com/totalwindupflightsystems/license-collection/commits/8d96423ba2d37687a6fe6e0ccf2e0c5783a89d5b/variants/LiLiQ-R-1.1.no-claude.txt) · [图鉴详情](/#archive/106)

所属档案 [106 · NOCLAUDE License Collection · totalwindupflightsystems](/md/106.md)


[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
