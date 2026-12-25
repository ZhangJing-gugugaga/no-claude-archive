---
title: "搜索引擎元标签与响应头"
kind: "网站实施指引"
repo: "CyberJoy1995/no-claude"
commit: "f46eacc60c04e59c88b2ae4c379830a04ae182f2"
path: "kit/web/meta.md"
checked: "2026-12-25"
source: "https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/meta.md"
---

# 搜索引擎元标签与响应头

网站实施指引 · [No Claude Kit](/md/components/no-claude-kit.md)

## 原文

````text
# 搜索引擎元标签与响应头 / Robots meta and X-Robots-Tag

No Claude · meta · 0.1 · 2026-12-21 · 讨论稿 / Draft

**网站实施指引 / Web guidance**　适用于网页、PDF 和图片的发布审核。

## 使用说明 / Before use

检查页面源代码和响应头。仅为限制 Anthropic 时，不要全站设置 noindex、nosnippet 或 nofollow。

仅在有管理权限的网站评估配置。测试后再启用，保留原配置以便回滚。

Test only on origins you administer. Keep existing rules for rollback.

不得覆盖第三方权利、既有授权或强制性法律规定。商业采用前请由适用法域的法律顾问复核。

Check existing grants, third-party rights and mandatory law with qualified local counsel before adoption. This draft has not been legally reviewed.

## 中文文本

本站保留普通搜索引擎的索引策略。针对 Anthropic 的偏好在站点根目录点名声明。网页元标签不能保证控制 Claude 训练，对禁止抓取的页面爬虫可能也无法读取标签。

## English text

Leave general indexing intact. Use the named robots rules for Anthropic. Indexing controls alone do not guarantee training exclusion. A disallowed page may not be fetched to read its metadata.

## 配置示例 / Example

```text
User-agent: ClaudeBot
Disallow: /

User-agent: Claude-SearchBot
Disallow: /
```

## 参考资料 / References

- <https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag>
- <https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler>
````

[上游原文 · GitHub](https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/meta.md)

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
