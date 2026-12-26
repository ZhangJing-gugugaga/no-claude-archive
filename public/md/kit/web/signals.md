---
title: "Cloudflare 内容信号"
kind: "网站实施指引"
repo: "CyberJoy1995/no-claude"
commit: "f46eacc60c04e59c88b2ae4c379830a04ae182f2"
path: "kit/web/signals.md"
checked: "2026-12-26"
source: "https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/signals.md"
---

# Cloudflare 内容信号

网站实施指引 · [No Claude Kit](/md/components/no-claude-kit.md)

## 原文

````text
# Cloudflare 内容信号 / Content Signals

No Claude · signals · 0.1 · 2026-12-21 · 讨论稿 / Draft

**网站实施指引 / Web guidance**　适用于使用 Content-Signal 的站点。

## 使用说明 / Before use

先确认 CDN 管理的 robots.txt 是否已有全局限制。仅将下方扩展作为附加信号，检查线上最终内容。

仅在有管理权限的网站评估配置。测试后再启用，保留原配置以便回滚。

Test only on origins you administer. Keep existing rules for rollback.

不得覆盖第三方权利、既有授权或强制性法律规定。商业采用前请由适用法域的法律顾问复核。

Check existing grants, third-party rights and mandatory law with qualified local counsel before adoption. This draft has not been legally reviewed.

## 中文文本

本组向 ClaudeBot 表达拒绝训练。不要改成通配符或额外设置 ai-input=no，以免扩大范围。无证据表明所有客户端解析这一扩展。

## English text

Express a training preference in the named group only. Do not assume support or add universal inference restrictions.

## 配置示例 / Example

```text
User-agent: ClaudeBot
Disallow: /
Content-Signal: ai-train=no
```

## 参考资料 / References

- <https://contentsignals.org/>
- <https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler>
````

[上游原文 · GitHub](https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/signals.md)

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
