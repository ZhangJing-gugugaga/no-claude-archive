---
title: "IETF AI 使用偏好草案"
kind: "网站实施指引"
repo: "CyberJoy1995/no-claude"
commit: "f46eacc60c04e59c88b2ae4c379830a04ae182f2"
path: "kit/web/aipref.md"
checked: "2026-12-23"
source: "https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/aipref.md"
---

# IETF AI 使用偏好草案

网站实施指引 · [No Claude Kit](/md/components/no-claude-kit.md)

## 原文

````text
# IETF AI 使用偏好草案 / AI Preferences draft

No Claude · aipref · 0.1 · 2026-12-21 · 讨论稿 / Draft

**网站实施指引 / Web guidance**　可选的机器可读补充。语法仍在演进。

## 使用说明 / Before use

使用下方 ClaudeBot 组替换同名组并复核路径。不要向所有访问者统一发送拒绝训练的响应头。

仅在有管理权限的网站评估配置。测试后再启用，保留原配置以便回滚。

Test only on origins you administer. Keep existing rules for rollback.

不得覆盖第三方权利、既有授权或强制性法律规定。商业采用前请由适用法域的法律顾问复核。

Check existing grants, third-party rights and mandatory law with qualified local counsel before adoption. This draft has not been legally reviewed.

## 中文文本

本站明确拒绝 ClaudeBot 抓取和训练。Anthropic 表示点名 ClaudeBot 的规则优先于通用偏好。不要推定对方实现了每个草案字段。

## English text

A named ClaudeBot rule takes precedence over the general preference according to Anthropic. Do not assume full draft support.

## 配置示例 / Example

```text
User-agent: ClaudeBot
Disallow: /
Content-Usage: train-ai=n
```

## 参考资料 / References

- <https://datatracker.ietf.org/doc/html/draft-ietf-aipref-attach>
- <https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler>
````

[上游原文 · GitHub](https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/aipref.md)

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
