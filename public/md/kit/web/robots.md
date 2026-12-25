---
title: "定向拒绝训练与搜索抓取"
kind: "网站实施指引"
repo: "CyberJoy1995/no-claude"
commit: "f46eacc60c04e59c88b2ae4c379830a04ae182f2"
path: "kit/web/robots.md"
checked: "2026-12-25"
source: "https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/robots.md"
---

# 定向拒绝训练与搜索抓取

网站实施指引 · [No Claude Kit](/md/components/no-claude-kit.md)

## 原文

````text
# 定向拒绝训练与搜索抓取 / Robots Exclusion Protocol

No Claude · robots · 0.1 · 2026-12-21 · 讨论稿 / Draft

**网站实施指引 / Web guidance**　自管网站推荐起点。只限制两种后台代理。

## 使用说明 / Before use

逐个协议、主机与端口检查根路径 /robots.txt。合并而非覆盖。检查重复代理组及更具体的 Allow 规则。发布后确认匿名 GET 为 200、纯文本、UTF-8，保留站点地图和其他代理规则。GitHub 仓库内的同名文件不能管辖 github.com。

仅在有管理权限的网站评估配置。测试后再启用，保留原配置以便回滚。

Test only on origins you administer. Keep existing rules for rollback.

不得覆盖第三方权利、既有授权或强制性法律规定。商业采用前请由适用法域的法律顾问复核。

Check existing grants, third-party rights and mandatory law with qualified local counsel before adoption. This draft has not been legally reviewed.

## 中文文本

本站拒绝 ClaudeBot 用于训练采集和 Claude-SearchBot 用于搜索索引的访问。保留 Claude-User、Claude-Agent 原有用户请求路径。搜索可见性可能降低。该偏好不验证身份，不撤回历史副本，也不控制其他渠道取得的内容。

## English text

Merge at each origin. Decline training collection and search indexing by the named bots. Preserve existing user-initiated access. Search visibility may fall. This is a preference, not authentication, deletion or control over other sources.

## 配置示例 / Example

```text
User-agent: ClaudeBot
Disallow: /

User-agent: Claude-SearchBot
Disallow: /
```

## 参考资料 / References

- <https://www.rfc-editor.org/rfc/rfc9309.html>
- <https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler>
````

[上游原文 · GitHub](https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/robots.md)

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
