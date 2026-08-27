<div align="center">

# yardstick

**SWE-bench measures Django. Your agent edits *your* repo.**

[![license](https://img.shields.io/badge/license-MIT-white?style=flat-square&labelColor=black)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&labelColor=black&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![node](https://img.shields.io/badge/node-%3E%3D20-3FB950?style=flat-square&labelColor=black)](https://nodejs.org)
[![tests](https://img.shields.io/badge/tests-8%2F8-3FB950?style=flat-square&labelColor=black)](tests)

[English](README.md) · [简体中文](README.zh-CN.md)

<img src="docs/shots/hero.svg" alt="yardstick — 37% resolved on bugs you already shipped" width="920" />

</div>

---

> [!IMPORTANT]
> Nothing leaves your machine. Tasks are mined from local git. Agent runs stay in a detached worktree. Results are written to `.yardstick/`. There is no account and no upload.

`yardstick` turns the bugs you already shipped into an eval suite.

It finds FAIL→PASS commits in your history, hides the historical patch, lets any coding agent try them, and prints a number you can argue with:

```
yardstick  3/8 resolved  (37%)
agent      claude -p {prompt}
tokens     in 1.9M  out 41k  ~$6.20
median     4m01

your agent resolves 37% of bugs you already shipped.
```

<img src="docs/shots/report.svg" alt="yardstick terminal report" width="920" />

No training. No GPU. Not a Skill pack. Local git + the test command you already have + the agent CLI you already use.

## Why this exists

Public leaderboards answer the wrong question.

| Benchmark | Measures | Misses |
| :--- | :--- | :--- |
| SWE-bench | Famous Python repos | Your stack, your tests, your module boundaries |
| Harness bake-offs | A handful of toy tasks | Whether *your* Claude / Codex / DSH setup works |
| **yardstick** | Bugs this repo already fixed | Nothing you cannot re-run tonight |

Same tasks, different `--cmd` → comparable harnesses on *your* code.

## Install

Node 20+ and git.

```bash
npm i -g yardstick-eval
# or
npx yardstick-eval --help
```

From source:

```bash
git clone https://github.com/LaplaceYoung/yardstick.git
cd yardstick
npm install
npm test
npm run build
```

## Quick start

```bash
cd your-repo
yardstick init
yardstick mine --verify
yardstick run --cmd 'claude -p {prompt}'
yardstick report
```

`{prompt}` is replaced with the issue text. Omit it and the prompt is appended.

```bash
yardstick run --cmd 'codex exec {prompt}'
yardstick run --cmd 'dsh -p {prompt}'
```

## How it works

<img src="docs/shots/pipeline.svg" alt="git history → FAIL→PASS mine → agent attempts → score" width="920" />

1. Read commits from the last N days
2. Keep commits that touch **both** a source file and a test file
3. Prefer messages that look like fixes
4. Optional `--verify`: tests fail on the parent, pass on the historical fix
5. Build a prompt from the commit message. The gold patch is never shown
6. Run your agent in a detached `git worktree`, then rerun the tests

Resolved means hidden tests went FAIL → PASS. That is the only passing grade.

## What it measures

| Field | Meaning |
| :--- | :--- |
| `resolved` | Hidden tests went FAIL → PASS after the agent ran |
| `tokens` | Parsed from agent stdout when the CLI prints usage |
| `time` | Wall clock per task |
| `$` | `inputUsdPerMillion` / `outputUsdPerMillion` in the config |

Artifacts stay in `.yardstick/`.

## Commands

| Command | Does |
| :--- | :--- |
| `yardstick init` | Detect the test command, write config |
| `yardstick mine [--verify] [--max n]` | Extract FAIL→PASS candidates from git |
| `yardstick run [--cmd ...]` | Score an agent on the mined tasks |
| `yardstick report` | Reprint the last run + HTML |

## License

MIT — see [LICENSE](LICENSE).
