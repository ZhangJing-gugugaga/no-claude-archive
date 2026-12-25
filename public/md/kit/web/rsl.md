---
title: "RSL 许可发现"
kind: "网站实施指引"
repo: "CyberJoy1995/no-claude"
commit: "f46eacc60c04e59c88b2ae4c379830a04ae182f2"
path: "kit/web/rsl.md"
checked: "2026-12-25"
source: "https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/rsl.md"
---

# RSL 许可发现

网站实施指引 · [No Claude Kit](/md/components/no-claude-kit.md)

## 原文

````text
# RSL 许可发现 / Really Simple Licensing 1.0

No Claude · rsl · 0.1 · 2026-12-21 · 讨论稿 / Draft

**网站实施指引 / Web guidance**　适用于已发布自定义许可全文的站点。

## 使用说明 / Before use

替换示例域名及路径，把 XML 放在公开地址，校验 XML 和许可正文后再发布首行发现记录。下方为两个不同文件。

仅在有管理权限的网站评估配置。测试后再启用，保留原配置以便回滚。

Test only on origins you administer. Keep existing rules for rollback.

不得覆盖第三方权利、既有授权或强制性法律规定。商业采用前请由适用法域的法律顾问复核。

Check existing grants, third-party rights and mandatory law with qualified local counsel before adoption. This draft has not been legally reviewed.

## 中文文本

通过标准许可链接给出对 Anthropic 自用的限制。读取方仍需解释链接正文。不要用全局 ai-train 禁令替代主体限定。引用链接不能证明接受条款。

## English text

Publish a stable human-readable license at the standard URL. The link alone neither enforces a company-specific rule nor proves assent. Do not issue a global usage prohibition.

## 配置示例 / Example

```text
# robots.txt
License: https://example.org/license.xml

<!-- license.xml -->
<rsl xmlns="https://rslstandard.org/rsl">
  <content url="/">
    <license>
      <standard>https://example.org/terms/0.1</standard>
    </license>
  </content>
</rsl>
```

## 参考资料 / References

- <https://rslstandard.org/rsl/latest/>
- <https://rslstandard.org/guide/ai-preferences>
````

[上游原文 · GitHub](https://github.com/CyberJoy1995/no-claude/blob/f46eacc60c04e59c88b2ae4c379830a04ae182f2/kit/web/rsl.md)

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)
