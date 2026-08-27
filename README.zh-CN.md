<div align="center">

# yardstick

**SWE-bench 测的是 Django。你的 Agent 每天改的是你自己的仓库。**

[![license](https://img.shields.io/badge/license-MIT-white?style=flat-square&labelColor=black)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&labelColor=black&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![node](https://img.shields.io/badge/node-%3E%3D20-3FB950?style=flat-square&labelColor=black)](https://nodejs.org)
[![tests](https://img.shields.io/badge/tests-8%2F8-3FB950?style=flat-square&labelColor=black)](tests)

[English](README.md) · [简体中文](README.zh-CN.md)

<img src="docs/shots/hero.svg" alt="yardstick" width="920" />

</div>

---

> [!IMPORTANT]
> 默认不上报任何代码。题目从本地 git 挖，Agent 在独立 worktree 里跑，结果只写进 `.yardstick/`。

`yardstick` 把你已经修过的 bug 编译成评测集，打出 resolved / tokens / time / $。

<img src="docs/shots/report.svg" alt="yardstick 终端报告" width="920" />

不训练，不买卡，不是 Skill。

## 三步跑起来

```bash
npm i -g yardstick-eval
cd your-repo
yardstick init
yardstick mine --verify
yardstick run --cmd 'claude -p {prompt}'
```

## 它怎么工作

<img src="docs/shots/pipeline.svg" alt="pipeline" width="920" />

1. 从 git 历史挖 FAIL→PASS
2. 藏起历史补丁
3. 用你自己的 Agent CLI 重做
4. 测试从红变绿才算 resolved

MIT
