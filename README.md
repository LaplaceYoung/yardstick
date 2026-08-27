<div align="center">

# yardstick

**SWE-bench measures Django. Your agent edits *your* repo.**

[![license](https://img.shields.io/badge/license-MIT-white?style=flat-square&labelColor=black)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&labelColor=black&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![node](https://img.shields.io/badge/node-%3E%3D20-3FB950?style=flat-square&labelColor=black)](https://nodejs.org)
[![tests](https://img.shields.io/badge/tests-8%2F8-3FB950?style=flat-square&labelColor=black)](tests)

[English](README.md) · [简体中文](README.zh-CN.md)

<img src="docs/shots/hero.jpg" alt="yardstick — 37% resolved on bugs you already shipped" width="920" />

</div>

---

> [!IMPORTANT]
> Nothing leaves your machine. Tasks are mined from local git. Agent runs stay in a detached worktree. Results are written to `.yardstick/`. There is no account and no upload.

`yardstick` turns the bugs you already shipped into an eval suite.

It finds FAIL→PASS commits in your history, hides the historical patch, lets any coding agent try them, and prints a number you can argue with.

<img src="docs/shots/report.jpg" alt="yardstick terminal report" width="920" />

No training. No GPU. Not a Skill pack. Local git + the test command you already have + the agent CLI you already use.

## Why this exists

Public leaderboards answer the wrong question. SWE-bench measures famous Python repos. yardstick measures bugs **this** repo already fixed.

Same tasks, different `--cmd` → comparable harnesses on *your* code.

## Install

Node 20+ and git.

```bash
npm i -g yardstick-eval
```

## Quick start

```bash
cd your-repo
yardstick init
yardstick mine --verify
yardstick run --cmd 'claude -p {prompt}'
yardstick report
```

```bash
yardstick run --cmd 'codex exec {prompt}'
yardstick run --cmd 'dsh -p {prompt}'
```

## How it works

<img src="docs/shots/pipeline.jpg" alt="git history → FAIL→PASS mine → agent attempts → score" width="920" />

1. Read commits from the last N days
2. Keep commits that touch both a source file and a test file
3. Optional `--verify`: tests fail on the parent, pass on the historical fix
4. Hide the gold patch. Run your agent in a detached git worktree
5. Resolved = hidden tests went FAIL → PASS

## License

MIT — see [LICENSE](LICENSE).
