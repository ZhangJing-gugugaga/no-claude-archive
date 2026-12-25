---
title: "仅拒绝训练抓取"
kind: "网站实施指引"
repo: "CyberJoy1995/no-claude"
commit: "f46eacc60c04e59c88b2ae4c379830a04ae182f2"
path: "kit/web/training.md"
checked: "2026-12-25"
source: "https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/training.md"
---

# 仅拒绝训练抓取

网站实施指引 · [No Claude Kit](/md/components/no-claude-kit.md)

## 原文

````text
# 仅拒绝训练抓取 / Training crawler only

No Claude · training · 0.1 · 2026-12-21 · 讨论稿 / Draft

**网站实施指引 / Web guidance**　希望继续出现在 Claude 搜索中的站点。

## 使用说明 / Before use

单独采用此档。先检查 ClaudeBot 已有规则及 CDN 自动注入项，再读回根目录文件。

仅在有管理权限的网站评估配置。测试后再启用，保留原配置以便回滚。

Test only on origins you administer. Keep existing rules for rollback.

不得覆盖第三方权利、既有授权或强制性法律规定。商业采用前请由适用法域的法律顾问复核。

Check existing grants, third-party rights and mandatory law with qualified local counsel before adoption. This draft has not been legally reviewed.

## 中文文本

本站不接受 ClaudeBot 为模型开发采集内容。搜索和用户请求沿用原规则。此配置不阻止从其他来源获取资料。

## English text

Decline ClaudeBot collection for model development. Leave search and user traffic unchanged. Other sources are outside this signal.

## 配置示例 / Example

```text
User-agent: ClaudeBot
Disallow: /
```

## 参考资料 / References

- <https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler>
- <https://www.rfc-editor.org/rfc/rfc9309.html>
````

[上游原文 · GitHub](https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/training.md)

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
