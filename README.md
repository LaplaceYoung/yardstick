# yardstick

**SWE-bench measures Django. Your agent edits *your* repo.**

`yardstick` mines FAIL→PASS bugs from your own git history, hides the historical patch, lets any coding agent try them, and prints a number:

```
yardstick  3/8 resolved  (37%)
agent      claude -p {prompt}
tokens     in 1.9M  out 41k  ~$6.20
median     4m01

your agent resolves 37% of bugs you already shipped.
```

No training. No GPU. No Skill pack. Local git + your test command + the agent CLI you already use.

[中文文档](./README.zh-CN.md)

## Install

```bash
npm i -g yardstick-eval
# or
npx yardstick-eval --help
```

Node 20+. Git required.

## Use

```bash
cd your-repo
yardstick init
yardstick mine --verify
yardstick run --cmd 'claude -p {prompt}'
yardstick report
```

`--verify` checks each candidate: tests fail on the parent commit, pass on the historical fix. That pair is a real eval task.

`{prompt}` is replaced with the issue text. If you omit it, the prompt is appended.

```bash
yardstick run --cmd 'codex exec {prompt}'
yardstick run --cmd 'dsh -p {prompt}'
```

Results stay in `.yardstick/`:

- `tasks.json` — mined tasks
- `results.json` — machine-readable scores
- `report.html` — one-page table
- `logs/<id>.log` — agent + test output

Nothing is uploaded.

## What it measures

| Field | Meaning |
|---|---|
| resolved | hidden tests went FAIL → PASS after the agent ran |
| tokens | parsed from agent stdout when the CLI prints usage |
| time | wall clock per task |
| $ | `inputUsdPerMillion` / `outputUsdPerMillion` in the config |

Same tasks, different `--cmd` → comparable harnesses.

## Config

`yardstick init` writes `yardstick.config.json`:

```json
{
  "testCommand": "npm test --silent",
  "agentCommand": "claude -p {prompt}",
  "maxTasks": 8,
  "lookbackDays": 90,
  "timeoutSec": 600,
  "workDir": ".yardstick",
  "inputUsdPerMillion": 3,
  "outputUsdPerMillion": 15
}
```

Each task runs in a detached `git worktree`. Your working tree is not checked out from under you.

## How mining works

1. Read commits from the last N days
2. Keep commits that touch **both** a source file and a test file
3. Prefer messages that look like fixes
4. Optional: replay tests on parent vs fix SHA
5. Build a prompt from the commit message. The gold patch is never shown to the agent

This is not SWE-bench. It is a ruler grown from *this* repository.

## Develop

```bash
npm install
npm test
npm run build
node lib/cli.js --help
```

MIT
