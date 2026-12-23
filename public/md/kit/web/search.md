---
title: "仅拒绝搜索索引"
kind: "网站实施指引"
repo: "CyberJoy1995/no-claude"
commit: "f46eacc60c04e59c88b2ae4c379830a04ae182f2"
path: "kit/web/search.md"
checked: "2026-12-23"
source: "https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/search.md"
---

# 仅拒绝搜索索引

网站实施指引 · [No Claude Kit](/md/components/no-claude-kit.md)

## 原文

````text
# 仅拒绝搜索索引 / Search indexing only

No Claude · search · 0.1 · 2026-12-21 · 讨论稿 / Draft

**网站实施指引 / Web guidance**　适用于单独控制搜索索引的域名。

## 使用说明 / Before use

在相应域名合并规则并检查访问日志。若同时反对训练须另加 ClaudeBot 规则。

仅在有管理权限的网站评估配置。测试后再启用，保留原配置以便回滚。

Test only on origins you administer. Keep existing rules for rollback.

不得覆盖第三方权利、既有授权或强制性法律规定。商业采用前请由适用法域的法律顾问复核。

Check existing grants, third-party rights and mandatory law with qualified local counsel before adoption. This draft has not been legally reviewed.

## 中文文本

本站拒绝 Claude-SearchBot 为优化搜索而索引本站。此段不限制 Claude-User 主动检索，也未单独拒绝训练。

## English text

Decline indexing by Claude-SearchBot. This rule alone does not block training or user retrieval.

## 配置示例 / Example

```text
User-agent: Claude-SearchBot
Disallow: /
```

## 参考资料 / References

- <https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler>
- <https://www.rfc-editor.org/rfc/rfc9309.html>
````

[上游原文 · GitHub](https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/search.md)

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
