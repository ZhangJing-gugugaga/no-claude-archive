# mitnc-guard

[Agent 入口](/llms.txt) · [协议目录](/md/index.md) · [家族树](/md/families.md) · [组件](/md/components.md) · [时间线](/md/timeline.md)

工具与组件 · 运行时组件 · 核对日期 2026-12-26

为 MCP 服务、模型网关和 HTTP 请求提供策略检查。仓库还包含 Python 的 ASGI 和 LiteLLM 适配器。

## 怎么用

检查对象包括 MCP 客户端、HTTP 请求和模型路由。审计模式记录匹配结果，拦截模式按策略限制请求。默认策略比 MITNC 第 2(c) 款更严，不能用拦截结果推断用户是否违约。

## 关联档案

- [001 · MITNC v1.0 · the-shop](/md/001.md)
- [059 · MITNC Strict v1.0 · eli32-vlc](/md/059.md)

## 源码位置

仓库 currentai-org/mitnc-guard

提交 92e111e2bf0c21d7b12aa2eda2b42a359fd47466

- [src/core/evaluate.ts](https://github.com/currentai-org/mitnc-guard/blob/92e111e2bf0c21d7b12aa2eda2b42a359fd47466/src/core/evaluate.ts)
- [python/mitnc_guard/asgi.py](https://github.com/currentai-org/mitnc-guard/blob/92e111e2bf0c21d7b12aa2eda2b42a359fd47466/python/mitnc_guard/asgi.py)
- [python/mitnc_guard/litellm.py](https://github.com/currentai-org/mitnc-guard/blob/92e111e2bf0c21d7b12aa2eda2b42a359fd47466/python/mitnc_guard/litellm.py)

## 外部出处（可选）

[GitHub 核对版本](https://github.com/currentai-org/mitnc-guard/tree/92e111e2bf0c21d7b12aa2eda2b42a359fd47466)

收录的是组件说明、源码位置和关联协议。资料依据上游文档与代码整理，未安装运行这些工具。本站不提供第三方软件安装包。
