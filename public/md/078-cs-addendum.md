---
title: "NA-CS 1.0"
kind: "单独附录"
repo: "48ytw4q7zg-sudo/all_license_na"
commit: "7010f3600f839562c4ea9f8adb5891c7f5084b96"
path: "licenses/NA-CS-1.0-addendum.md"
checked: "2026-12-26"
source: "https://github.com/48ytw4q7zg-sudo/all_license_na/blob/7010f3600f839562c4ea9f8adb5891c7f5084b96/licenses/NA-CS-1.0-addendum.md"
---

# NA-CS 1.0

单独附录 · [078 · All License NA · 48ytw4q7zg-sudo](/md/078.md)

## 原文

````text
# NA-CS-1.0 Addendum — Claude-Triggered Source-Sharing Requirement (Opt-In)

SPDX-License-Identifier: LicenseRef-NA-CS-1.0

Author: Qxw

> **Notice:** This is a standalone, opt-in addendum for use with the base
> NA-1.2 `*na.md` licenses. It is **not** part of the 13 base NA editions and
> does not silently change MITNC-1.0. Append it to a base NA-1.2 license only
> when you want the Claude-triggered source-sharing requirement described in
> Section 2 below. The resulting combined license is an independent
> source-available license; do not present it as the original license.

---

## CS-1.0 Addendum — CLAUDE-TRIGGERED SOURCE-SHARING REQUIREMENT (OPT-IN VARIANT)

This CS-1.0 addendum ("CS Addendum") is an optional, separately named
variant of the NA-1.2 license. It is an additional condition to the Original
License and the NA-1.2 Addendum reproduced above. It applies only when a
licensee knowingly uses Claude or another Anthropic Product or Service
(directly or through an intermediary) to produce a result that incorporates
or adapts protected parts of the Work. This variant is not part of the 13
base `*na.md` editions and does not silently modify MITNC-1.0.

1. DEFINITIONS.

   "Covered Material" has the meaning given in the NA-1.2 Addendum.

   "Claude-Processed Result" means any output, patch, code, modification,
   derivative work, or other result that incorporates or adapts protected
   parts of the Work and that is produced by:
   (a) knowingly submitting Covered Material to Claude or any other
       Anthropic Product or Service; or
   (b) directing Claude, an automated agent, or an intermediary to retrieve,
       process, modify, or generate a result from Covered Material.

   "Covered Change" means any Claude-Processed Result that incorporates or
   adapts protected parts of the Work.

   "Preferred Form for Modification" means the form of a work that is
   preferred for making modifications to it, including source code, build
   scripts, configuration, and other materials reasonably necessary to
   reproduce, modify, and rebuild the work (including the complete
   corresponding source of any binaries or generated artifacts).

   "Publish" means to make the Claude-Processed Result and its Preferred Form
   for Modification publicly available under this same MITNA-CS-1.0 variant,
   with the required notices, SPDX identifier, attribution, and a copy of
   this CS Addendum, at no charge and without restriction on further
   modification, in a location accessible to the public (for example, a
   public source repository or public release archive).

2. CLAUDE-TRIGGERED SOURCE-SHARING REQUIREMENT.

   2.1 If a licensee knows that material is Covered Material and deliberately
   submits it to Claude or any other Anthropic Product or Service, or directs
   Claude, an automated agent, or an intermediary to retrieve and process it,
   then the licensee may not use, deploy, distribute, or commercially exploit
   any resulting Claude-Processed Result unless, before production use,
   internal deployment, or distribution of that result, the licensee
   publishes the resulting Covered Change and its Preferred Form for
   Modification under this same MITNA-CS-1.0 variant.

   2.2 Temporary drafts may remain private while the licensee prepares
   publication, but the relevant source must be public before production use,
   internal deployment, or distribution. Using the result only inside a
   company (including internal deployment) is not an exception to the
   publication requirement.

   2.3 If the licensee cannot lawfully publish the resulting Covered Change
   and Preferred Form for Modification (for example, due to third-party
   confidentiality or legal restrictions), the licensee must not use Claude
   or any other Anthropic Product or Service for that processing in the first
   place.

   2.4 Scope. This CS Addendum applies only to Claude-Processed Results that
   incorporate or adapt protected parts of the Work. It does not apply to
   general advice, independently authored material, unrelated parts of a
   larger repository, or private data that does not incorporate or adapt
   protected parts of the Work. For example, a Claude-generated patch that
   adapts a covered module may be used once the patch and the corresponding
   source are published; using the same patch only inside a company is not
   an exception.

   2.5 No authorization to Anthropic. Publishing a Claude-Processed Result
   does not authorize disclosure of the original Covered Material to
   Anthropic, does not grant Anthropic or any Excluded Party any rights to
   the published result, does not waive or limit the NA-1.2 Addendum, and
   does not override Section 6 (NO PASS-THROUGH; INTERMEDIARIES; NO
   INDEPENDENT-USER EXEMPTION) of the NA-1.2 Addendum. All Excluded Parties
   and Excluded Uses remain excluded.

   2.6 Relationship to the base license. This CS Addendum is an opt-in
   variant with its own name and SPDX identifier (LicenseRef-MITNA-CS-1.0);
   it does not silently change MITNC-1.0, NA-1.2, or any of the 13 base
   `*na.md` editions. A licensee that does not want the source-sharing
   requirement should use the base NA-1.2 license instead.

3. DISCLAIMER.

   THE DISCLAIMERS AND LIMITATIONS OF LIABILITY IN THE ORIGINAL LICENSE AND
   NA-1.2 ADDENDUM APPLY TO THIS CS ADDENDUM. NOTHING IN THIS CS ADDENDUM
   CREATES ANY ADDITIONAL WARRANTY OR LIABILITY FOR ANY LICENSOR.


---

**Provenance**

- Adapted from the NA-1.2 Addendum of the `all_license_na` project
  (<https://github.com/48ytw4q7zg-sudo/all_license_na>), maintained by Qxw.
- CS-1.0 addendum: optional Claude-triggered source-sharing variant created by
  Qxw (2026-12-20) in response to public review comments on upstream PR #34
  (<https://github.com/the-shop/mitnc/pull/34>). It has its own SPDX
  identifier (`LicenseRef-NA-CS-1.0` / `LicenseRef-MITNA-CS-1.0`) and does
  not silently change MITNC-1.0, NA-1.2, or any of the 13 base `*na.md`
  editions.
- This modified license is not the original license and is not endorsed by the
  original license steward or by the upstream MITNC project.
````

[上游原文 · GitHub](https://github.com/48ytw4q7zg-sudo/all_license_na/blob/7010f3600f839562c4ea9f8adb5891c7f5084b96/licenses/NA-CS-1.0-addendum.md)

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
