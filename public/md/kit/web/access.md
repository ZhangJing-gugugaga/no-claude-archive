---
title: "网关访问控制"
kind: "网站实施指引"
repo: "CyberJoy1995/no-claude"
commit: "f46eacc60c04e59c88b2ae4c379830a04ae182f2"
path: "kit/web/access.md"
checked: "2026-12-23"
source: "https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/access.md"
---

# 网关访问控制

网站实施指引 · [No Claude Kit](/md/components/no-claude-kit.md)

## 原文

````text
# 网关访问控制 / Gateway access policy

No Claude · access · 0.1 · 2026-12-21 · 讨论稿 / Draft

**网站实施指引 / Web guidance**　需要主动拒绝已识别的后台爬虫时。

## 使用说明 / Before use

下方为伪代码。先以观察模式核对已验证的机器人身份标签和误报，再启用拒绝。验证正常浏览器、主动调用、其他爬虫及 robots.txt 未受影响。误拦时回滚本规则。

仅在有管理权限的网站评估配置。测试后再启用，保留原配置以便回滚。

Test only on origins you administer. Keep existing rules for rollback.

不得覆盖第三方权利、既有授权或强制性法律规定。商业采用前请由适用法域的法律顾问复核。

Check existing grants, third-party rights and mandatory law with qualified local counsel before adoption. This draft has not been legally reviewed.

## 中文文本

仅对经核验为 ClaudeBot 或 Claude-SearchBot 的后台请求返回 403。用户发起的 Claude-User 与 Claude-Agent 按既有权限处理。User-Agent 可伪造，禁止据此放宽访问。敏感资源仍须身份认证。

## English text

Reject verified background bots only. Preserve normal authorization for user requests. User-Agent alone is spoofable. Never grant access based on it.

## 配置示例 / Example

```text
IF path != "/robots.txt"
   AND verified_bot IN {"ClaudeBot", "Claude-SearchBot"}
THEN deny 403
ELSE continue_existing_controls
```

## 参考资料 / References

- <https://www.rfc-editor.org/rfc/rfc9309.html>
- <https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler>
- <https://support.claude.com/en/articles/18234133-how-do-anthropic-hosted-browsers-identify-themselves-when-they-browse-the-web-on-a-user-s-behalf>
````

[上游原文 · GitHub](https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/access.md)

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
